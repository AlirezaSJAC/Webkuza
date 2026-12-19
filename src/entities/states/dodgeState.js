import CharacterState from './characterState.js';

export default class DodgeState extends CharacterState {
    enter(options = {}) {
        const direction = options.direction ?? { x: 0, y: 0 };
        const length = Math.hypot(direction.x, direction.y) || 1;

        this.direction = {
            x: direction.x / length,
            y: direction.y / length,
        };

        this.remaining = options.distance ?? this.character.combatSettings.dodgeDistance;
        this.speed = options.speed ?? this.character.combatSettings.dodgeSpeed;
        this.character.isBlocking = false;
        this.character.moveState.cancel();
        this.character.action = "walk";
        this.character.setNormalAnimation(this.character.direction, "walk");
    }

    update(dt) {
        const distance = Math.min(this.remaining, this.speed * dt);

        this.character.x += this.direction.x * distance;
        this.character.y += this.direction.y * distance;
        this.remaining -= distance;
        this.character.clampToCanvas();

        if (this.remaining <= 0) {
            this.character.changeState("idle");
        }
    }
}