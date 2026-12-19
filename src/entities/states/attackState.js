import CharacterState from './characterState.js';

export default class AttackState extends CharacterState {
    enter(options = {}) {
        this.queue = [...(options.moves ?? [options.moveId])].filter(Boolean);
        this.startFrame = options.startFrame ?? 0;
        this.movesStarted = 0;
        this.startNextMove();
    }

    startNextMove() {
        const moveId = this.queue.shift();

        if (!moveId) {
            this.character.moveState.cancel();
            this.character.changeState("idle");
            return;
        }

        // Only the player defines this hook.
        if (this.movesStarted > 0) {
            this.character.onComboAttack?.();
        }
        this.movesStarted++;

        this.character.action = "attack";
        this.character.moveState.start(
            moveId,
            this.character.direction,
            this.startFrame,
        );
        this.startFrame = 0;
    }

    queueMove(moveId) {
        if (!this.queue.includes(moveId)) {
            this.queue.push(moveId);
            return true;
        }
        return false;
    }

    update(_dt) {
        if (!this.character.moveState.isActive) {
            this.startNextMove();
        }
    }

    exit() {
        this.character.moveState.cancel();
    }
}