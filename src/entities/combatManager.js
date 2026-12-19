/**
 * Handles collisions between the attack hitboxes and hurtboxes
 * of all opposing combatants.
 */
export default class CombatManager {
    constructor() {
        /**
         * Tracks which targets have already been hit by each attack.
         *
         * @type {Map<number, {
         *     attackSerial: number,
         *     targets: Set<number>
         * }>}
         */
        this.attackRecords = new Map();
    }

    /**
     * Checks whether two rectangles overlap.
     *
     * @param {{
     *     x: number,
     *     y: number,
     *     width: number,
     *     height: number
     * }} first
     * @param {{
     *     x: number,
     *     y: number,
     *     width: number,
     *     height: number
     * }} second
     * @returns {boolean}
     */
    overlaps(first, second) {
        return (
            first.x < second.x + second.width &&
            first.x + first.width > second.x &&
            first.y < second.y + second.height &&
            first.y + first.height > second.y
        );
    }

    /**
     * Processes all attacks between opposing teams.
     *
     * @param {import("./CharacterEntity.js").default[]} combatants
     * @returns {void}
     */
    update(combatants) {
        for (const attacker of combatants) {
            if (
                attacker.isDead ||
                !attacker.moveState.isActive
            ) {
                continue;
            }

            const attackSerial = attacker.moveState.attackSerial;

            let record = this.attackRecords.get(attacker.id);

            // A new move or follow-up gets a fresh hit record.
            if (
                !record ||
                record.attackSerial !== attackSerial
            ) {
                record = {
                    attackSerial,
                    targets: new Set(),
                    wooshed: false,
                };

                this.attackRecords.set(attacker.id, record);
            }

            const hitboxes = attacker.getActiveHitboxes();

            if (hitboxes.length === 0) {
                continue;
            }

            // One woosh when this attack's hitbox first appears.
            if (!record.wooshed) {
                record.wooshed = true;
                attacker.playSound("woosh");
            }

            for (const target of combatants) {
                if (
                    target.isDead ||
                    target.id === attacker.id ||
                    target.team === attacker.team ||
                    record.targets.has(target.id)
                ) {
                    continue;
                }

                const hurtbox = target.getWorldHurtbox();

                for (const hitbox of hitboxes) {
                    if (this.overlaps(hitbox, hurtbox)) {
                        target.receiveHit(hitbox, attacker);
                        record.targets.add(target.id);

                        // Still blocking afterwards means the guard held.
                        if (target.stateName === "block") {
                            target.currentState.push(hitbox.knockback);
                        }

                        break;
                    }
                }
            }
        }
    }
}