import CharacterState from './characterState.js';

// How much of an attack's knockback a blocker still feels.
const BLOCK_KNOCKBACK_SCALE = 0.75;
const PUSH_DURATION = 0.1;

export default class BlockState extends CharacterState {
    enter(options = {}) {
        this.remaining = options.duration ?? null;
        this.pushRemaining = 0;
        this.velocity = { x: 0, y: 0 };
        this.character.isBlocking = true;
        this.character.moveState.cancel();
        this.character.action = "block";
        this.character.setNormalAnimation(this.character.direction, "block");
    }

    /** Slides the blocker back after it stops an attack. */
    push(knockback) {
        const scale = BLOCK_KNOCKBACK_SCALE / PUSH_DURATION;

        this.velocity = { x: knockback.x * scale, y: knockback.y * scale };
        this.pushRemaining = PUSH_DURATION;
    }

    update(dt) {
        if (this.pushRemaining > 0) {
            const step = Math.min(dt, this.pushRemaining);

            this.character.x += this.velocity.x * step;
            this.character.y += this.velocity.y * step;
            this.pushRemaining -= step;
            this.character.clampToCanvas();
        }

        if (this.remaining === null) return;

        this.remaining -= dt;
        if (this.remaining <= 0) {
            this.character.changeState("idle");
        }
    }

    exit() {
        this.character.isBlocking = false;
    }
}