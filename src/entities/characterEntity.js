import Animation from "@lib/Animation.js";

import { CANVAS_HEIGHT } from "@src/config.js";
import {
    DIRECTIONS,
    SPRITE_DIRECTIONS,
    getSpriteDirection,
    getDirectionFromVector,
} from "@src/enums/direction.js";

import {
    getFirstIdleFrame,
    getCharacterGraphic,
} from "./getCharacterGraphic.js";

import InterpretMoveState from "./states/interpretMoveState.js";
import IdleState from "./states/idleState.js";
import WalkState from "./states/walkState.js";
import AttackState from "./states/attackState.js";
import BlockState from "./states/blockState.js";
import DodgeState from "./states/dodgeState.js";
import HurtState from "./states/hurtState.js";
import GuardBreakState from "./states/guardBreakState.js";

const STATE_TYPES = {
    idle: IdleState,
    walk: WalkState,
    attack: AttackState,
    block: BlockState,
    dodge: DodgeState,
    hurt: HurtState,
    "guard-break": GuardBreakState,
};

/**
 * Shared character implementation. Player and enemy controllers both call
 * this class's request methods; neither controller implements combat itself.
 */
export default class CharacterEntity {
    static nextId = 1;

    constructor(game, characterData, moveLoader, x, y, team, options = {}) {
        this.id = CharacterEntity.nextId++;
        this.game = game;
        this.characterData = characterData;
        this.moveLoader = moveLoader;
        this.team = team;
        this.tintFilter = options.tintFilter ?? "none";

        this.x = x;
        this.y = y;
        this.worldWidth = 640;
        this.imageWidth = characterData.image.width;
        this.imageHeight = characterData.image.height;
        this.speed = characterData.speed;
        this.moveAnimationSpeed = options.moveAnimationSpeed ?? 1;

        this.maxHealth = characterData.health;
        this.health = characterData.health;
        this.hurtbox = characterData.hurtbox;

        this.drawOffset = { ...characterData.drawOffsets.normal };
        this.attackDrawOffset = { ...characterData.drawOffsets.attack };

        this.direction = "south";
        this.action = "idle";
        this.normalAnimations = {};
        this.currentAnimation = undefined;

        this.combatSettings = {
            hurtDuration: 0.18,
            guardBreakDuration: 1,
            dodgeDistance: 64,
            dodgeDuration: 0.18,
            ...characterData.combat,
        };
        this.combatSettings.dodgeSpeed =
            this.combatSettings.dodgeDistance /
            this.combatSettings.dodgeDuration;

        this.blockBreakCooldown = 0;
        this.isBlocking = false;

        this.deathDuration = 0.35;
        this.deathTimer = 0;
        this.isDead = false;

        this.moveState = new InterpretMoveState(
            this.game.images,
            this.moveLoader,
            this.characterData,
        );

        this.createNormalAnimations();
        this.setNormalAnimation(this.direction, "idle");

        this.stateName = "idle";
        this.currentState = new IdleState(this);
        this.currentState.enter();
    }

    createNormalAnimations() {
        for (const direction of SPRITE_DIRECTIONS) {
            for (const [animationId, animationData] of Object.entries(
                this.characterData.animations,
            )) {
                const frameNumbers =
                    animationData.framesByDirection[direction] ??
                    [getFirstIdleFrame(this.characterData, direction)];

                const frames = frameNumbers
                    .map((frame) => getCharacterGraphic(
                        this.game.images,
                        this.characterData,
                        animationId,
                        direction,
                        frame,
                    ))
                    .filter(Boolean);

                if (frames.length === 0) continue;

                this.normalAnimations[`${direction}-${animationId}`] =
                    new Animation(frames, animationData.frameDuration, 0);
            }
        }
    }

    setNormalAnimation(direction, action) {
        const spriteDirection = getSpriteDirection(direction).direction;
        const animation =
            this.normalAnimations[`${spriteDirection}-${action}`];

        if (animation && this.currentAnimation !== animation) {
            this.currentAnimation = animation;
            this.currentAnimation.refresh();
        }
    }

    getNormalGraphic() {
        if (!this.currentAnimation) return undefined;

        const spriteDirection = getSpriteDirection(this.direction).direction;
        const animationData = this.characterData.animations[this.action];

        if (!animationData) return undefined;

        const frames =
            animationData.framesByDirection[spriteDirection] ??
            [getFirstIdleFrame(this.characterData, spriteDirection)];

        const frame =
            frames[this.currentAnimation.currentFrame] ??
            getFirstIdleFrame(this.characterData, spriteDirection);

        return getCharacterGraphic(
            this.game.images,
            this.characterData,
            this.action,
            spriteDirection,
            frame,
        );
    }

    changeState(nextStateName, options = {}) {
        const StateType = STATE_TYPES[nextStateName];

        if (!StateType) {
            throw new Error(`Unknown character state: ${nextStateName}`);
        }

        if (this.stateName === nextStateName && nextStateName !== "attack") {
            // Refresh timed states only when explicitly requested.
            if (!options.refresh) return;
        }

        this.currentState?.exit();
        this.stateName = nextStateName;
        this.currentState = new StateType(this);
        this.currentState.enter(options);
    }

    get isStunned() {
        return this.stateName === "hurt" || this.stateName === "guard-break";
    }

    get isAttacking() {
        return this.stateName === "attack" && this.moveState.isActive;
    }

    canAct() {
        return !this.isDead &&
            !this.isStunned &&
            !["attack", "dodge", "guard-break"].includes(this.stateName);
    }

    requestWalk(velocity, duration = null) {
        if (!this.canAct()) return false;
        this.changeState("walk", { velocity, duration, refresh: true });
        return true;
    }

    stopWalking() {
        if (this.stateName === "walk") this.changeState("idle");
    }

    requestAttack(moveId, options = {}) {
        const mayCancelAttack =
            options.cancelAttack === true &&
            this.stateName === "attack" &&
            !this.isDead &&
            !this.isStunned;

        if (!this.canAct() && !mayCancelAttack) return false;

        this.isBlocking = false;
        this.changeState("attack", {
            moveId,
            startFrame: options.startFrame ?? 0,
        });
        return true;
    }

    queueAttackFollowup(moveId) {
        if (this.stateName !== "attack" || !this.currentState?.queueMove) {
            return false;
        }
        return this.currentState.queueMove(moveId);
    }

    requestCombo(moveIds) {
        if (!this.canAct() || !Array.isArray(moveIds) || moveIds.length === 0) {
            return false;
        }

        this.isBlocking = false;
        this.changeState("attack", { moves: moveIds });
        return true;
    }

    requestBlock(duration = null) {
        if (
            !this.canAct() ||
            this.blockBreakCooldown > 0
        ) {
            return false;
        }

        this.changeState("block", { duration, refresh: true });
        return true;
    }

    releaseBlock() {
        if (this.stateName === "block") {
            this.changeState("idle");
        }
    }

    requestDodge(direction, options = {}) {
        const mayCancelAttack =
            options.cancelAttack === true &&
            this.stateName === "attack" &&
            !this.isDead &&
            !this.isStunned;

        if (!this.canAct() && !mayCancelAttack) return false;

        this.changeState("dodge", { direction });
        return true;
    }

    requestIdle() {
        if (this.isDead || this.isStunned) return;
        if (this.stateName !== "idle") this.changeState("idle");
    }

    playSound(name) {
        // Some optional effects may not have an asset in the project's sound manifest.
        if (this.game.sounds.sounds?.[name]) {
            this.game.sounds.play(name);
        }
    }

    update(dt) {
        if (this.isDead) {
            this.deathTimer = Math.max(0, this.deathTimer - dt);
            return;
        }

        this.blockBreakCooldown = Math.max(0, this.blockBreakCooldown - dt);

        if (this.moveState.isActive) {
            this.moveState.update(dt, this.moveAnimationSpeed);
        }

        this.currentState?.update(dt);
        this.currentAnimation?.update(dt);
        this.clampToCanvas();
    }

    clampToCanvas() {
        const halfWidth = this.imageWidth / 2;
        const halfHeight = this.imageHeight / 2;

        this.x = Math.max(
            halfWidth,
            Math.min(this.x, this.worldWidth - halfWidth),
        );
        this.y = Math.max(
            halfHeight,
            Math.min(this.y, CANVAS_HEIGHT - halfHeight),
        );
    }

    renderShadow(context) {
        context.save();
        context.fillStyle = "rgba(0, 0, 0, 0.35)";
        context.beginPath();
        context.ellipse(
            this.x,
            this.y + this.imageHeight / 3.5,
            this.imageWidth * 0.22,
            this.imageHeight * 0.1,
            0,
            0,
            Math.PI * 2,
        );
        context.fill();
        context.restore();
    }

    getWorldHurtbox() {
        return {
            x: this.x + this.hurtbox.x,
            y: this.y + this.hurtbox.y,
            width: this.hurtbox.width,
            height: this.hurtbox.height,
        };
    }

    getActiveHitboxes() {
        return this.moveState.getActiveHitboxes().map((hitbox) => ({
            ...hitbox,
            x: this.x + hitbox.x,
            y: this.y + hitbox.y,
        }));
    }

    
    receiveHit(hit, attacker) {
        if (this.isDead) return;

        let incomingDirection = this.direction;

        if (attacker) {
            incomingDirection = getDirectionFromVector(
                attacker.x - this.x,
                attacker.y - this.y,
           );
        }

        const facingIndex = DIRECTIONS.indexOf(this.direction);
        const incomingIndex = DIRECTIONS.indexOf(incomingDirection);
        const difference = (incomingIndex - facingIndex + 8) % 8;

        const attackIsInFront =
            difference === 0 || difference === 1 || difference === 7;

        const canBlock =
            this.stateName === "block" &&
            this.blockBreakCooldown <= 0 &&
            attackIsInFront;

        // The attack was successfully blocked.
        if (canBlock) {
            this.direction = incomingDirection;

            // A guard-breaking attack breaks the guard but deals no health damage.
            if (hit.breakBlock) {
                const duration = this.combatSettings.guardBreakDuration;

                const velocity = {
                    x: hit.knockback.x / duration,
                    y: hit.knockback.y / duration,
                };

                this.moveState.cancel();

                this.changeState("guard-break", {
                    duration,
                    velocity,
                });

                this.playSound("block-break");
                return;
            }

            // Normal blocked attacks deal no damage.
            this.playSound("block");
            return;
        }

        // The attack was not blocked, so apply normal damage.
        this.health = Math.max(0, this.health - hit.damage);

        this.moveState.cancel();

        const duration = this.combatSettings.hurtDuration;

        const velocity = {
            x: hit.knockback.x / duration,
            y: hit.knockback.y / duration,
        };

        this.changeState("hurt", {
            duration,
            velocity,
        });

        this.playSound("hurt");

        if (this.health <= 0) {
            this.die();
        }
    }


    // Kept as a compatibility alias for existing callers.
    takeHit(hit, attacker) {
        this.receiveHit(hit, attacker);
    }

    die() {
        this.isDead = true;
        this.deathTimer = this.deathDuration;
        this.isBlocking = false;
        this.moveState.cancel();
    }

    render(context) {
        this.renderShadow(context);

        const spriteDirection = getSpriteDirection(this.direction);
        const isAttacking = this.stateName === "attack" && this.moveState.isActive;

        const graphic = isAttacking
            ? this.moveState.getCurrentGraphic()
            : this.getNormalGraphic();

        const offset = isAttacking
            ? this.attackDrawOffset
            : this.drawOffset;

        if (!graphic || !graphic.image.complete || graphic.image.naturalWidth === 0) {
            return;
        }

        context.save();

        if (this.isDead) {
            context.globalAlpha = this.deathTimer / this.deathDuration;
        }

        context.filter = this.tintFilter === "none"
            ? "brightness(1.8)"
            : `${this.tintFilter} brightness(1.8)`;

        if (this.stateName === "hurt" || this.stateName === "guard-break") {
            const stateDuration = this.stateName === "guard-break"
                ? this.combatSettings.guardBreakDuration
                : this.combatSettings.hurtDuration;
            const shake = Math.sin(
                (stateDuration - (this.currentState.remaining ?? 0)) * 90,
            ) * 4;
            context.translate(this.x + offset.x + shake, this.y + offset.y);
        } else {
            context.translate(this.x + offset.x, this.y + offset.y);
        }

        if (spriteDirection.flipX) context.scale(-1, 1);

        graphic.render(
            context,
            -this.imageWidth / 2,
            -this.imageHeight / 2,
            this.imageWidth,
            this.imageHeight,
        );

        context.restore();
    }
}