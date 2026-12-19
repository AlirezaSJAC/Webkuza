
import {
    getDirectionFromVector,
    getDirectionVector,
} from "@src/enums/direction.js";

/**
 * Converts keyboard input into requests to the shared CharacterEntity API.
 * No combat rules or attack implementation live in Player itself.
 */
export default class PlayerController {
    constructor(character, characterData) {
        this.character = character;
        this.characterData = characterData;
        this.lockedTarget = undefined;
        this.lockOnRange = characterData.lockOnRange ?? 220;
        this.comboQueued = false;
    }

    distanceTo(target) {
        return Math.hypot(
            target.x - this.character.x,
            target.y - this.character.y
        );
    }

    updateTarget(enemies, movement) {
        const isValidTarget = (enemy) =>
            enemy &&
            !enemy.isDead &&
            this.distanceTo(enemy) <= this.lockOnRange;

        const isMoving =
            movement &&
            (movement.horizontal !== 0 || movement.vertical !== 0);

        // Check whether an enemy is in the direction the player is moving.
        if (isMoving) {
            const movementLength = Math.hypot(
                movement.horizontal,
                movement.vertical
            );

            const moveX = movement.horizontal / movementLength;
            const moveY = movement.vertical / movementLength;

            let bestTarget;
            let bestAlignment = Math.SQRT1_2;
            let bestDistance = Infinity;

            for (const enemy of enemies) {
                if (!isValidTarget(enemy)) continue;

                const dx = enemy.x - this.character.x;
                const dy = enemy.y - this.character.y;
                const distance = Math.hypot(dx, dy);

                if (distance === 0) continue;

                const enemyX = dx / distance;
                const enemyY = dy / distance;

                // Dot product measures alignment with movement direction.
                const alignment =
                    moveX * enemyX + moveY * enemyY;

                // Only consider enemies within a 45-degree cone.
                if (alignment < Math.SQRT1_2) continue;

                if (
                    alignment > bestAlignment ||
                    (
                        Math.abs(alignment - bestAlignment) < 0.0001 &&
                        distance < bestDistance
                    )
                ) {
                    bestAlignment = alignment;
                    bestDistance = distance;
                    bestTarget = enemy;
                }
            }

            // Switch to the enemy most closely aligned with movement.
            if (bestTarget) {
                this.lockedTarget = bestTarget;
                return;
            }
        }

        // Keep the current target if it is still alive and in range.
        if (isValidTarget(this.lockedTarget)) {
            return;
        }

        // Otherwise, select the closest living enemy in range.
        this.lockedTarget = undefined;
        let closestDistance = this.lockOnRange;

        for (const enemy of enemies) {
            if (enemy.isDead) continue;

            const distance = this.distanceTo(enemy);

            if (distance < closestDistance) {
                closestDistance = distance;
                this.lockedTarget = enemy;
            }
        }
    }

    faceTarget() {
        if (!this.lockedTarget) return;

        this.character.direction = getDirectionFromVector(
            this.lockedTarget.x - this.character.x,
            this.lockedTarget.y - this.character.y,
        );
    }

    readMovement() {
        const input = this.character.game.input;
        let horizontal = 0;
        let vertical = 0;

        if (input.isKeyHeld("A") || input.isKeyHeld("ARROWLEFT")) horizontal--;
        if (input.isKeyHeld("D") || input.isKeyHeld("ARROWRIGHT")) horizontal++;
        if (input.isKeyHeld("W") || input.isKeyHeld("ARROWUP")) vertical--;
        if (input.isKeyHeld("S") || input.isKeyHeld("ARROWDOWN")) vertical++;

        const length = Math.hypot(horizontal, vertical);
        if (length > 0) {
            horizontal /= length;
            vertical /= length;
        }

        return { horizontal, vertical };
    }

    readActions() {
        const input = this.character.game.input;
        const controls = this.characterData.controls;

        return {
            dodge: input.isKeyPressed(controls.dodge),
            light: input.isKeyPressed(controls.light),
            heavy: input.isKeyPressed(controls.heavy),
            blockHeld: input.isKeyHeld(controls.block),
        };
    }

    update(dt, enemies) {
        const character = this.character;
        if (character.isDead) return;

        // Read movement before updating the target so directional
        // target switching can use the player's current input.
        const movement = this.readMovement();

        this.updateTarget(enemies, movement);

        if (character.stateName !== "attack") {
            this.comboQueued = false;
        }

        const actions = this.readActions();
        const isMoving =
            movement.horizontal !== 0 ||
            movement.vertical !== 0;

        if (character.isStunned || character.stateName === "dodge") {
            return;
        }

        // A block is held for as long as its configured key is held.
        if (actions.blockHeld && !actions.dodge) {
            if (character.stateName !== "block") {
                character.requestBlock();
            }
            return;
        }

        if (character.stateName === "block") {
            character.releaseBlock();
        }

        // Keep the locked target facing except while the character is blocking.
        if (character.stateName !== "block" && this.lockedTarget) {
            this.faceTarget();
        }

        // Buffer the second light attack near the end of the first animation.
        if (character.stateName === "attack") {
            const move = character.moveState.move;
            const isLightMove = move?.type === "light";
            const comboWindow = character.moveState.frames.length -
                (this.characterData.controls.comboWindowOffset ?? 2);
            const inComboWindow =
                character.moveState.frameIndex >= comboWindow;

            if (inComboWindow && actions.dodge) {
                const facing = getDirectionVector(character.direction);
                const direction = isMoving
                    ? { x: movement.horizontal, y: movement.vertical }
                    : { x: -facing.x, y: -facing.y };

                character.requestDodge(direction, { cancelAttack: true });
                return;
            }

            if (inComboWindow && actions.heavy && isLightMove) {
                character.requestAttack(
                    this.characterData.controls.heavyMove,
                    {
                        startFrame: 1,
                        cancelAttack: true,
                    }
                );
                return;
            }

            if (
                inComboWindow &&
                actions.light &&
                isLightMove &&
                !this.comboQueued
            ) {
                this.comboQueued = character.queueAttackFollowup(
                    this.characterData.controls.lightFollowup,
                );
            }

            return;
        }

        if (actions.dodge) {
            let direction;

            if (isMoving) {
                direction = {
                    x: movement.horizontal,
                    y: movement.vertical,
                };
            } else {
                const facing = getDirectionVector(character.direction);
                direction = { x: -facing.x, y: -facing.y };
            }

            character.requestDodge(direction);
            return;
        }

        if (actions.light) {
            character.requestAttack("light-punch");
            return;
        }

        if (actions.heavy) {
            character.requestAttack("heavy-punch");
            return;
        }

        if (isMoving) {
            if (!this.lockedTarget) {
                character.direction = getDirectionFromVector(
                    movement.horizontal,
                    movement.vertical,
                );
            }

            character.x += movement.horizontal * character.speed * dt;
            character.y += movement.vertical * character.speed * dt;

            if (character.stateName !== "walk") {
                character.changeState("walk", {
                    velocity: { x: 0, y: 0 },
                    duration: null,
                });
            }
        } else {
            character.requestIdle();
        }

        character.clampToCanvas();

        if (this.lockedTarget) {
            this.faceTarget();
        }
    }
}
