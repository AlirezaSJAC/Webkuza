import CharacterState from './characterState.js';

export default class WalkState extends CharacterState {
    enter(options = {}) {
        this.character.action = "walk";
        this.remaining = options.duration ?? null;
        this.velocity = options.velocity ?? { x: 0, y: 0 };
        this.character.setNormalAnimation(this.character.direction, "walk");
    }

    update(dt) {
        if (this.remaining === null) return;

        const step = Math.min(dt, this.remaining);
        this.character.x += this.velocity.x * step;
        this.character.y += this.velocity.y * step;
        this.remaining -= step;
        this.character.clampToCanvas();

        if (this.remaining <= 0) {
            this.character.changeState("idle");
        }
    }
}