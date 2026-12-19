import CharacterState from './characterState.js';

export default class IdleState extends CharacterState {
    enter() {
        this.character.action = "idle";
        this.character.setNormalAnimation(this.character.direction, "idle");
    }
}