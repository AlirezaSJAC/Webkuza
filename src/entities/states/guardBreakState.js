import CharacterState from './characterState.js';

export default class GuardBreakState extends CharacterState {
    enter(options = {}) {
        this.remaining = options.duration ?? this.character.combatSettings.guardBreakDuration;
        this.velocity = options.velocity ?? { x: 0, y: 0 };
        this.character.isBlocking = false;
        this.character.blockBreakCooldown = this.remaining;
        this.character.moveState.cancel();
        this.character.action = "idle";
        this.character.setNormalAnimation(this.character.direction, "idle");
    }

    update(dt) {
        const step = Math.min(dt, this.remaining);
        this.character.x += this.velocity.x * step;
        this.character.y += this.velocity.y * step;
        this.remaining -= step;
        this.character.blockBreakCooldown = Math.max(0, this.remaining);
        this.character.clampToCanvas();

        if (this.remaining <= 0) {
            this.character.changeState("idle");
        }
    }
}