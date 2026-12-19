import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config.js";
import CharacterEntity from "./characterEntity.js";
import EnemyAI from "./EnemyAI.js";

export default class Enemy extends CharacterEntity {
    constructor(game, characterData, moveLoader, x, y) {
        super(
            game,
            characterData,
            moveLoader,
            x,
            y,
            "enemy",
            {
                moveAnimationSpeed: 1.0,
            },
        );

        this.ai = new EnemyAI(characterData);
        this.turnManager = null;
        this.lockOnRange = characterData.lockOnRange ?? 220;

        // Horizontal limits of the section this enemy belongs to.
        this.minX = 0;
        this.maxX = CANVAS_WIDTH;
    }

    receiveHit(hit, attacker) {
        const wasAttempting = this.ai.isAttempting();
        const previousState = this.stateName;

        super.receiveHit(hit, attacker);

        if (this.isDead) {
            this.turnManager?.removeEnemy(this);
            return;
        }

        const wasInterrupted =
            this.stateName !== previousState &&
            (this.stateName === "hurt" || this.stateName === "guard-break");

        if (wasAttempting && wasInterrupted) {
            this.turnManager?.onInterrupted(this);
        }
    }

    takeHit(hit, attacker) {
        this.receiveHit(hit, attacker);
    }

    update(dt, player) {
        super.update(dt);

        if (this.isDead || !player || player.isDead) {
            return;
        }

        // Enemies waiting for their turn stand still.
        if (!this.ai.isActive) {
            this.stopWalking();
            return;
        }

        const { x, y } = this;

        this.ai.update(dt, this, player);

        // A retreating enemy stuck in a corner ends its turn.
        const isCornered =
            dt > 0 &&
            this.ai.phase === "retreating" &&
            this.stateName === "walk" &&
            Math.hypot(this.x - x, this.y - y) < 0.1;

        if (isCornered) {
            this.turnManager?.onTurnFinished(this);
        }
    }

    clampToCanvas() {
        const halfWidth = this.imageWidth / 2;
        const halfHeight = this.imageHeight / 2;

        this.x = Math.max(
            this.minX + halfWidth,
            Math.min(this.x, this.maxX - halfWidth),
        );
        this.y = Math.max(
            halfHeight,
            Math.min(this.y, CANVAS_HEIGHT - halfHeight),
        );
    }

    die() {
        super.die();
        this.playSound("enemy-death");
    }

    render(context) {
        super.render(context);

        if (!this.isDead) {
            this.renderHealthBar(context);
        }
    }

    renderHealthBar(context) {
        const width = 48;
        const height = 6;

        const x = this.x - width / 2;
        const y = this.y - this.imageHeight / 2 - 14;

        const percentage = Math.max(
            0,
            this.health / this.maxHealth,
        );

        context.save();

        context.fillStyle = "#222222";
        context.fillRect(x, y, width, height);

        context.fillStyle = "#e53935";
        context.fillRect(
            x + 1,
            y + 1,
            (width - 2) * percentage,
            height - 2,
        );

        context.strokeStyle = "#111111";
        context.lineWidth = 1;
        context.strokeRect(x, y, width, height);

        context.restore();
    }
}