export default class EnemyTurnManager {
    constructor(enemies = []) {
        this.enemies = [...enemies];
        this.currentEnemy = null;
    }

    start() {
        this.activateNext();
    }

    activateNext() {
        if (this.currentEnemy) {
            this.currentEnemy.ai.setActive(false);
        }

        if (this.enemies.length === 0) {
            this.currentEnemy = null;
            return;
        }

        let startIndex = this.enemies.indexOf(this.currentEnemy);

        for (let i = 1; i <= this.enemies.length; i++) {
            const index = (startIndex + i) % this.enemies.length;
            const enemy = this.enemies[index];

            if (!enemy.isDead) {
                this.currentEnemy = enemy;
                enemy.ai.setActive(true);
                return;
            }
        }

        this.currentEnemy = null;
    }

    onTurnFinished(enemy) {
        if (this.currentEnemy !== enemy) {
            return;
        }

        this.activateNext();
    }

    onInterrupted(enemy) {
        if (this.currentEnemy !== enemy) {
            return;
        }

        const livingEnemies = this.enemies.filter(
            (candidate) => !candidate.isDead,
        );

        // With only one living enemy, activateNext() would select that same
        // enemy again and immediately restart its approach/attack behavior.
        // The interruption should consume its attack and make it retreat.
        if (livingEnemies.length === 1) {
            enemy.ai.setActive(true);
            enemy.ai.phase = "retreating";
            enemy.ai.attackStarted = false;
            enemy.ai.closeResponseUsed = true;
            enemy.ai.reactionState = null;
            enemy.ai.reactionTimer = 0;
            return;
        }

        this.activateNext();
    }

    removeEnemy(enemy) {
    const index = this.enemies.indexOf(enemy);

    if (index === -1) {
        return;
    }

    const wasCurrentEnemy = this.currentEnemy === enemy;

    if (wasCurrentEnemy) {
        enemy.ai.setActive(false);
        this.currentEnemy = null;
    }

    this.enemies.splice(index, 1);

    if (wasCurrentEnemy && this.enemies.length > 0) {
        const nextIndex = index % this.enemies.length;

        this.currentEnemy = this.enemies[nextIndex];
        this.currentEnemy.ai.setActive(true);
    }
}
}