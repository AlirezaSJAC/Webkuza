import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config.js";
import CharacterEntity from "./characterEntity.js";
import PlayerController from "./playerController.js";

// Combo lunge: how Kiryu closes the gap on follow-up attacks.
const LUNGE_SPEED = 500;
const LUNGE_DURATION = 0.18;
const LUNGE_STOP_DISTANCE = 38;
const LUNGE_MAX_DISTANCE = 120;

export default class Player extends CharacterEntity {
    constructor(game, characterData, moveLoader, x, y) {
        super(game, characterData, moveLoader, x, y, "player");
        this.controller = new PlayerController(this, characterData);

        // Horizontal limits, set by the LevelManager.
        this.minX = 0;
        this.maxX = CANVAS_WIDTH;

        this.lunge = null;
    }

    get lockedTarget() {
        return this.controller.lockedTarget;
    }

    set lockedTarget(target) {
        this.controller.lockedTarget = target;
    }

    update(dt, enemies) {
        super.update(dt);
        this.controller.update(dt, enemies);
        this.updateLunge(dt);
    }

    requestAttack(moveId, options = {}) {
        const started = super.requestAttack(moveId, options);

        // Cancelling a light attack into a heavy one is also a combo.
        if (started && options.cancelAttack) {
            this.onComboAttack();
        }

        return started;
    }

    onComboAttack() {
        const target = this.lockedTarget;

        if (!target || target.isDead) return;

        const distance = Math.hypot(target.x - this.x, target.y - this.y);

        if (distance <= LUNGE_MAX_DISTANCE) {
            this.lunge = { target, remaining: LUNGE_DURATION };
        }
    }

    updateLunge(dt) {
        if (!this.lunge) return;

        const { target, remaining } = this.lunge;

        // Getting hit, dodging or finishing the attack ends the lunge.
        if (this.stateName !== "attack" || target.isDead || remaining <= 0) {
            this.lunge = null;
            return;
        }

        const dx = target.x - this.x;
        const dy = target.y - this.y;
        const distance = Math.hypot(dx, dy);
        const step = Math.min(distance - LUNGE_STOP_DISTANCE, LUNGE_SPEED * dt);

        if (step > 0) {
            this.x += (dx / distance) * step;
            this.y += (dy / distance) * step;
            this.clampToCanvas();
        }

        this.lunge.remaining -= dt;
    }

    clampToCanvas() {
        const halfWidth = this.imageWidth / 2;
        const halfHeight = this.imageHeight / 2;

        this.x = Math.max(
            this.minX + halfWidth,
            Math.min(this.x, this.maxX - halfWidth),
        );
        this.y = Math.max(
            halfHeight,
            Math.min(this.y, CANVAS_HEIGHT - halfHeight),
        );
    }
}