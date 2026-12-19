/**
 * Tracks the current section and limits where the player and camera can go.
 */
export default class LevelManager {
    constructor(player, camera, sectionCount, sectionWidth) {
        this.player = player;
        this.camera = camera;
        this.sectionCount = sectionCount;
        this.sectionWidth = sectionWidth;

        this.section = 0;
        this.isAdvancing = false;
        this.isComplete = false;

        this.lockToSection();
    }

    get sectionLeft() {
        return this.section * this.sectionWidth;
    }

    lockToSection() {
        this.player.minX = this.sectionLeft;
        this.player.maxX = this.sectionLeft + this.sectionWidth;
        this.camera.setBounds(this.sectionLeft, this.sectionLeft);
    }

    /** Opens the next section. Returns false if that was the last one. */
    unlockNext() {
        if (this.section === this.sectionCount - 1) {
            this.isComplete = true;
            return false;
        }

        this.section++;
        this.isAdvancing = true;

        const previousLeft = this.sectionLeft - this.sectionWidth;

        this.player.minX = previousLeft;
        this.player.maxX = this.sectionLeft + this.sectionWidth;
        this.camera.setBounds(previousLeft, this.sectionLeft);

        return true;
    }

    /** Returns true on the frame the camera arrives and the fight begins. */
    update(dt) {
        this.camera.follow(this.player.x, dt);

        if (this.isAdvancing && this.camera.x >= this.sectionLeft) {
            this.isAdvancing = false;
            this.lockToSection();
            return true;
        }

        return false;
    }
}