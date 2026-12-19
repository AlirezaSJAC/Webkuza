import {
    getSpriteDirection,
    getDirectionVector,
} from "@src/enums/direction.js";

import {
    getFirstIdleFrame,
    getCharacterGraphic,
} from "@src/entities/getCharacterGraphic.js";

export default class InterpretMoveState {
    constructor(images, moveLoader, characterData) {
        this.images = images;
        this.moveLoader = moveLoader;
        this.characterData = characterData;

        this.move = undefined;
        this.moveId = undefined;

        this.direction = "south";
        this.spriteDirection = "south";

        this.frames = [];

        this.elapsed = 0;
        this.frameIndex = 0;
        this.isActive = false;

        this.attackSerial = 0;
    }

    /**
     * Starts a move.
     *
     * startFrame allows combo attacks to skip their first frame.
     */
    start(moveId, direction, startFrame = 0) {
        const move = this.moveLoader.getMove(moveId);

        this.move = move;
        this.moveId = moveId;
        this.direction = direction;

        this.spriteDirection =
            getSpriteDirection(direction).direction;

        this.frames =
            move.animation.framesByDirection[this.spriteDirection] ??
            [getFirstIdleFrame(
                this.characterData,
                this.spriteDirection
            )];

        if (this.frames.length === 0) {
            this.frames = [
                getFirstIdleFrame(
                    this.characterData,
                    this.spriteDirection
                )
            ];
        }

        const frameDuration = move.animation.frameDuration;

        if (frameDuration <= 0) {
            throw new Error(
                `Move "${moveId}" must have a positive frame duration.`
            );
        }

        this.frameIndex = Math.max(
            0,
            Math.min(startFrame, this.frames.length - 1)
        );

        this.elapsed = this.frameIndex * frameDuration;

        this.isActive = true;
        this.attackSerial++;
    }

    cancel() {
        this.isActive = false;
        this.move = undefined;
        this.moveId = undefined;
    }

    update(dt, speedMultiplier = 1) {
        if (!this.isActive || !this.move) {
            return;
        }

        this.elapsed += dt * speedMultiplier;

        const frameDuration =
            this.move.animation.frameDuration;

        this.frameIndex = Math.min(
            Math.floor(this.elapsed / frameDuration),
            this.frames.length - 1
        );

        const totalDuration =
            this.frames.length * frameDuration;

        if (this.elapsed >= totalDuration) {
            this.isActive = false;
        }
    }

    getCurrentGraphic() {
        if (!this.moveId || !this.move) {
            return undefined;
        }

        const frame = this.frames[this.frameIndex];

        return getCharacterGraphic(
            this.images,
            this.characterData,
            this.moveId,
            this.spriteDirection,
            frame
        );
    }

    getActiveHitboxes() {
        if (!this.isActive || !this.move) {
            return [];
        }

        const directionVector =
            getDirectionVector(this.direction);

        return this.move.hitboxes
            .filter(hitbox =>
                this.frameIndex >= hitbox.startFrame &&
                this.frameIndex <= hitbox.endFrame
            )
            .map(hitbox => {
                const centerX =
                    directionVector.x * hitbox.distance;

                const centerY =
                    directionVector.y * hitbox.distance;

                return {
                    x: centerX - hitbox.width / 2,
                    y: centerY - hitbox.height / 2,

                    width: hitbox.width,
                    height: hitbox.height,

                    damage: hitbox.damage,

                    knockback: {
                        x: directionVector.x * hitbox.knockback,
                        y: directionVector.y * hitbox.knockback,
                    },

                    breakBlock: hitbox.breakBlock ?? false,
                    attackType: this.move.type ?? "light",
                    moveId: this.moveId,
                };
            });
    }

    /**
     * Retained for compatibility with the existing enemy AI.
     * Player combos are handled by Player's input buffer.
     */
    tryFollowup(input) {
        if (!this.isActive || !this.move) {
            return false;
        }

        for (const followup of this.move.followups ?? []) {
            const inWindow =
                this.frameIndex >= followup.startFrame &&
                this.frameIndex <= followup.endFrame;

            if (
                inWindow &&
                input.isKeyPressed(followup.input)
            ) {
                this.start(followup.move, this.direction);
                return true;
            }
        }

        return false;
    }
}
