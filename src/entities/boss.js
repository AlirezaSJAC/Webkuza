import Enemy from "./enemy.js";
import EnemyAI, { EnemyAIPhase } from "./EnemyAI.js";

const RED_FLASH = "sepia(1) saturate(10) hue-rotate(-45deg) brightness(0.45)";
const FLASH_INTERVAL = 0.2;

/** EnemyAI plus a super attack that starts out locked. */
class BossAI extends EnemyAI {
    superUnlocked = false;
    nextAction = null;

    chooseWeighted(options) {
        // Hand back a choice that was already rolled below.
        if (this.nextAction) {
            const action = this.nextAction;
            this.nextAction = null;
            return action;
        }

        return super.chooseWeighted(
            this.superUnlocked
                ? options
                : options.filter((option) => option.action !== "super"),
        );
    }

    beginAttack(character) {
        const action = this.chooseWeighted(this.settings.approachChoices);

        if (action !== "super") {
            this.nextAction = action;
            super.beginAttack(character);
            return;
        }

        character.requestAttack(this.settings.superMove);
        this.phase = EnemyAIPhase.ATTACKING;
        this.attackStarted = true;
    }

    beginCloseResponse(character, target) {
        const action = this.chooseWeighted(this.settings.closeChoices);

        if (action !== "super") {
            this.nextAction = action;
            super.beginCloseResponse(character, target);
            return;
        }

        character.requestAttack(this.settings.superMove);
        this.closeResponseUsed = true;
        this.phase = EnemyAIPhase.REACTING;
        this.reactionState = "attack";
    }
}

export default class Boss extends Enemy {
    constructor(game, characterData, moveLoader, x, y) {
        super(game, characterData, moveLoader, x, y);

        this.ai = new BossAI(characterData);
        this.isEnraged = false;
        this.flashTime = 0;
    }

    update(dt, player) {
        if (!this.isEnraged && this.health < this.maxHealth / 2) {
            this.isEnraged = true;
            this.ai.superUnlocked = true;
        }

        if (this.isEnraged) {
            this.flashTime += dt;

            const isRed =
                Math.floor(this.flashTime / FLASH_INTERVAL) % 2 === 0;

            this.tintFilter = isRed ? RED_FLASH : "none";
        }

        super.update(dt, player);
    }
}