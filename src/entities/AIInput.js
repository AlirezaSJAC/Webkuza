export default class AIInput {
    constructor(heldKeys = [], pressedKeys = []) {
        this.heldKeys = new Set(
            heldKeys.map(key => key.toUpperCase())
        );

        this.pressedKeys = new Set(
            pressedKeys.map(key => key.toUpperCase())
        );
    }

    isKeyHeld(key) {
        return this.heldKeys.has(key.toUpperCase());
    }

    isKeyPressed(key) {
        const normalizedKey = key.toUpperCase();

        if (!this.pressedKeys.has(normalizedKey)) {
            return false;
        }

        this.pressedKeys.delete(normalizedKey);
        return true;
    }
}