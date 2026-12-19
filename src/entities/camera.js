/**
 * Follows the player horizontally, inside the limits set by the level.
 */
export default class Camera {
    constructor(viewportWidth) {
        this.viewportWidth = viewportWidth;
        this.x = 0;
        this.minX = 0;
        this.maxX = 0;
        this.speed = 500;
    }

    setBounds(minX, maxX) {
        this.minX = minX;
        this.maxX = maxX;
    }

    follow(targetX, dt) {
        const desired = Math.max(
            this.minX,
            Math.min(targetX - this.viewportWidth / 2, this.maxX),
        );
        const difference = desired - this.x;
        const step = this.speed * dt;

        this.x = Math.abs(difference) <= step
            ? desired
            : this.x + Math.sign(difference) * step;
    }
}