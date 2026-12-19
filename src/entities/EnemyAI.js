import {
    getDirectionFromVector,
    getDirectionVector,
} from "@src/enums/direction.js";

export const EnemyAIPhase = {
    WAITING: "waiting",
    APPROACHING: "approaching",
    ATTACKING: "attacking",
    REACTING: "reacting",
    RETREATING: "retreating",
};

/**
 * Enemy decision controller. It selects actions, but every action is executed
 * by CharacterEntity through the same API the player controller uses.
 */
export default class EnemyAI {
    constructor(characterData, turnManager = null) {
        this.characterData = characterData;
        this.settings = characterData.ai ?? {};
        this.turnManager = turnManager;

        this.phase = EnemyAIPhase.WAITING;
        this.isActive = false;
        this.attackStarted = false;
        this.closeResponseUsed = false;
        this.reactionState = null;
        this.reactionTimer = 0;
    }

    setActive(active) {
        this.isActive = active;
        this.phase = active
            ? EnemyAIPhase.APPROACHING
            : EnemyAIPhase.WAITING;

        this.attackStarted = false;
        this.closeResponseUsed = false;
        this.reactionState = null;
        this.reactionTimer = 0;
    }

    isAttempting() {
        return this.isActive && this.phase !== EnemyAIPhase.WAITING;
    }

    distanceBetween(first, second) {
        return Math.hypot(second.x - first.x, second.y - first.y);
    }

    chooseWeighted(options) {
        const totalWeight = options.reduce(
            (sum, option) => sum + option.weight,
            0,
        );

        if (totalWeight <= 0) {
            throw new Error("Enemy AI choice weights must add up to a positive value.");
        }

        let roll = Math.random() * totalWeight;

        for (const option of options) {
            roll -= option.weight;
            if (roll < 0) return option.action;
        }

        return options[options.length - 1].action;
    }

    moveToward(character, target, multiplier = 1) {
        const dx = target.x - character.x;
        const dy = target.y - character.y;
        const length = Math.hypot(dx, dy) || 1;

        character.direction = getDirectionFromVector(dx, dy);
        character.x += (dx / length) * character.speed * multiplier * this._dt;
        character.y += (dy / length) * character.speed * multiplier * this._dt;

        if (character.stateName !== "walk") {
            character.changeState("walk", {
                velocity: { x: 0, y: 0 },
                duration: null,
            });
        }

        character.clampToCanvas();
    }

    moveAway(character, target) {
        const dx = character.x - target.x;
        const dy = character.y - target.y;
        const length = Math.hypot(dx, dy) || 1;

        character.direction = getDirectionFromVector(-dx, -dy);
        character.x += (dx / length) * character.speed * this._dt;
        character.y += (dy / length) * character.speed * this._dt;

        if (character.stateName !== "walk") {
            character.changeState("walk", {
                velocity: { x: 0, y: 0 },
                duration: null,
            });
        }

        character.clampToCanvas();
    }

    beginAttack(character) {
        const action = this.chooseWeighted(
            this.settings.approachChoices ?? [
                { action: "light-combo", weight: 50 },
                { action: "heavy", weight: 50 },
            ],
        );

        if (action === "light-combo") {
            character.requestCombo(
                this.settings.lightCombo ?? ["light-punch", "light-punch-2"],
            );
        } else {
            character.requestAttack(this.settings.heavyMove ?? "heavy-punch");
        }

        this.phase = EnemyAIPhase.ATTACKING;
        this.attackStarted = true;
    }

    beginCloseResponse(character, target) {
        const action = this.chooseWeighted(
            this.settings.closeChoices ?? [
                { action: "block", weight: 20 },
                { action: "heavy", weight: 10 },
                { action: "light-combo", weight: 10 },
                { action: "dodge-left", weight: 10 },
                { action: "dodge-right", weight: 10 },
                { action: "backward", weight: 15 },
                { action: "nothing", weight: 25 },
            ],
        );

        this.closeResponseUsed = true;
        this.phase = EnemyAIPhase.REACTING;

        switch (action) {
            case "block":
                character.requestBlock(this.settings.blockDuration ?? 0.65);
                this.reactionState = "block";
                break;

            case "heavy":
                character.requestAttack(this.settings.heavyMove ?? "heavy-punch");
                this.reactionState = "attack";
                break;

            case "light-combo":
                character.requestCombo(
                    this.settings.lightCombo ?? ["light-punch", "light-punch-2"],
                );
                this.reactionState = "attack";
                break;

            case "dodge-left":
            case "dodge-right": {
                const facing = getDirectionVector(character.direction);
                const direction = action === "dodge-left"
                    ? { x: facing.y, y: -facing.x }
                    : { x: -facing.y, y: facing.x };

                character.requestDodge(direction);
                this.reactionState = "dodge";
                break;
            }

            case "backward": {
                const facing = getDirectionVector(character.direction);
                character.requestWalk(
                    {
                        x: -facing.x * character.speed,
                        y: -facing.y * character.speed,
                    },
                    this.settings.backwardDuration ?? 1,
                );
                this.reactionState = "walk";
                break;
            }

            default:
                character.requestIdle();
                this.reactionState = "nothing";
                this.reactionTimer = this.settings.nothingDuration ?? 0.45;
                break;
        }
    }

    update(dt, character, target) {
        if (!this.isActive || character.isDead || target.isDead) return;

        // A hit reaction owns the character until its state finishes.
        // Do not let approach/retreat logic replace hurt or guard-break.
        if (character.isStunned || character.stateName === "dodge") {
            return;
        }

        this._dt = dt;

        const distance = this.distanceBetween(character, target);
        character.direction = getDirectionFromVector(
            target.x - character.x,
            target.y - character.y,
        );

        // A close-range response is available once per enemy turn, after its
        // opening attack, when the player gets inside the configured range.
        if (
            (
                this.phase === EnemyAIPhase.RETREATING ||
                this.phase === EnemyAIPhase.APPROACHING
            ) &&
            !this.closeResponseUsed &&
            distance <= (this.settings.closeRange ?? 42)
        ) {
            this.beginCloseResponse(character, target);
            return;
        }

        switch (this.phase) {
            case EnemyAIPhase.APPROACHING: {
                const attackRange = this.settings.attackRange ?? 58;

                if (distance <= attackRange) {
                    this.beginAttack(character);
                } else {
                    this.moveToward(character, target);
                }
                break;
            }

            case EnemyAIPhase.ATTACKING: {
                if (this.attackStarted && !character.moveState.isActive) {
                    this.attackStarted = false;
                    this.phase = EnemyAIPhase.RETREATING;
                }
                break;
            }

            case EnemyAIPhase.REACTING: {
                if (this.reactionState === "nothing") {
                    this.reactionTimer -= dt;
                    if (this.reactionTimer <= 0) {
                        this.phase = EnemyAIPhase.RETREATING;
                    }
                } else if (
                    character.stateName !== this.reactionState
                ) {
                    this.reactionState = null;
                    this.phase = EnemyAIPhase.RETREATING;
                }
                break;
            }

            case EnemyAIPhase.RETREATING: {
                const retreatDistance = this.settings.retreatDistance ?? 110;

                if (distance >= retreatDistance) {
                    this.turnManager?.onTurnFinished(character);
                } else {
                    this.moveAway(character, target);
                }
                break;
            }
        }
    }
}