import State from "@lib/State.js";

import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config.js";
import { ImageName, SoundName, StateName } from "@src/enums.js";

import Player from "@src/entities/player.js";
import Enemy from "@src/entities/enemy.js";
import Boss from "@src/entities/boss.js";
import CombatManager from "@src/entities/combatManager.js";
import EnemyTurnManager from "@src/entities/EnemyTurnManager.js";
import Camera from "@src/entities/camera.js";
import LevelManager from "@src/entities/levelManager.js";

const SECTION_WIDTH = 640;
const BACKGROUND_WIDTH = 1280;

// Spawn points for each section. x is measured from the section's left edge.
const SECTIONS = [
    { enemies: [[470, 180]] },
    { enemies: [[450, 130], [540, 240]] },
    { enemies: [[460, 100], [550, 190], [450, 275]] },
    { boss: [500, 180] },
];

const WORLD_WIDTH = SECTIONS.length * SECTION_WIDTH;

export default class PlayState extends State {
    constructor(
        game,
        playerCharacterData,
        playerMoveLoader,
        enemyCharacterData,
        enemyMoveLoader,
        bossCharacterData,
        bossMoveLoader,
    ) {
        super(game);

        this.playerCharacterData = playerCharacterData;
        this.playerMoveLoader = playerMoveLoader;
        this.enemyCharacterData = enemyCharacterData;
        this.enemyMoveLoader = enemyMoveLoader;
        this.bossCharacterData = bossCharacterData;
        this.bossMoveLoader = bossMoveLoader;

        this.player = undefined;
        this.enemies = [];
    }

    enter(props) {
        super.enter(props);

        this.player = new Player(
            this.game,
            this.playerCharacterData,
            this.playerMoveLoader,
            140,
            CANVAS_HEIGHT / 2,
        );

        this.camera = new Camera(CANVAS_WIDTH);
        this.levelManager = new LevelManager(
            this.player,
            this.camera,
            SECTIONS.length,
            SECTION_WIDTH,
        );
        this.combatManager = new CombatManager();

        this.spawnSection(0);
        this.turnManager.start();

        this.game.music.play({ sound: SoundName.LevelMusic });
    }

    exit() {
        this.game.music.stop();
        super.exit();
    }

    /** Creates a section's enemies. They stay idle until the turns start. */
    spawnSection(index) {
        const { enemies = [], boss } = SECTIONS[index];
        const left = index * SECTION_WIDTH;

        this.enemies = enemies.map(([x, y]) => new Enemy(
            this.game,
            this.enemyCharacterData,
            this.enemyMoveLoader,
            left + x,
            y,
        ));

        if (boss) {
            this.enemies.push(new Boss(
                this.game,
                this.bossCharacterData,
                this.bossMoveLoader,
                left + boss[0],
                boss[1],
            ));
        }

        this.turnManager = new EnemyTurnManager(this.enemies);

        for (const enemy of this.enemies) {
            enemy.minX = left;
            enemy.maxX = left + SECTION_WIDTH;
            enemy.direction = "west";
            enemy.setNormalAnimation(enemy.direction, "idle");
            enemy.turnManager = this.turnManager;
            enemy.ai.turnManager = this.turnManager;
        }
    }

    update(dt) {
        if (!this.player) {
            return;
        }

        // Nobody can be targeted or hit until the camera arrives.
        const fighting = !this.levelManager.isAdvancing;
        const targets = () => fighting
            ? this.enemies.filter(enemy => !enemy.isDead)
            : [];

        this.player.update(dt, targets());

        for (const enemy of this.enemies) {
            enemy.update(dt, fighting ? this.player : null);
        }

        this.combatManager.update([this.player, ...targets()]);

        if (this.player.isDead || this.player.health <= 0) {
            this.game.stateMachine.change(StateName.GameOver);
            return;
        }

        this.enemies = this.enemies.filter(
            enemy => !enemy.isDead || enemy.deathTimer > 0,
        );

        if (fighting && this.enemies.length === 0) {
            if (this.levelManager.unlockNext()) {
                this.spawnSection(this.levelManager.section);
            } else {
                this.game.stateMachine.change(StateName.Victory);
                return;
            }
        }

        if (this.levelManager.update(dt)) {
            this.turnManager.start();
        }
    }

    render(context) {
        if (!this.player) {
            return;
        }

        context.fillStyle = "#000000";
        context.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        context.save();
        context.translate(-Math.round(this.camera.x), 0);

        this.renderBackground(context);

        const characters = [this.player, ...this.enemies]
            .sort((a, b) => a.y - b.y);

        for (const character of characters) {
            character.render(context);
        }

        context.restore();

        // Screen-space elements.
        if (this.levelManager.isAdvancing) {
            this.renderArrow(context);
        }

        this.renderPlayerHealthBar(context);
    }

    renderBackground(context) {
        const background = this.game.images.get(ImageName.LevelBackground);

        if (!background?.image.complete || !background.image.naturalWidth) {
            return;
        }

        // Repeat the image until it covers every section.
        for (let x = 0; x < WORLD_WIDTH; x += BACKGROUND_WIDTH) {
            background.render(context, x, 0, BACKGROUND_WIDTH, CANVAS_HEIGHT);
        }
    }

    renderArrow(context) {
        const x = 590;
        const y = 180;

        context.save();

        context.fillStyle = "white";
        context.strokeStyle = "black";
        context.lineWidth = 3;

        context.beginPath();

        context.moveTo(x - 15, y - 8);
        context.lineTo(x + 5, y - 8);
        context.lineTo(x + 5, y - 18);
        context.lineTo(x + 25, y);
        context.lineTo(x + 5, y + 18);
        context.lineTo(x + 5, y + 8);
        context.lineTo(x - 15, y + 8);

        context.closePath();

        context.fill();
        context.stroke();

        context.restore();
    }

    renderPlayerHealthBar(context) {
        if (!this.player) {
            return;
        }

        const x = 16;
        const y = 16;
        const width = 150;
        const height = 14;

        const healthPercentage = Math.max(
            0,
            this.player.health / this.player.maxHealth,
        );

        context.save();

        context.font = "14px Arial";
        context.textAlign = "left";
        context.textBaseline = "bottom";
        context.fillStyle = "#222222";

        context.fillText(
            `HEALTH ${this.player.health}/${this.player.maxHealth}`,
            x,
            y - 2,
        );

        context.fillStyle = "#222222";
        context.fillRect(x, y, width, height);

        context.fillStyle = "#2eaa55";
        context.fillRect(
            x + 1,
            y + 1,
            (width - 2) * healthPercentage,
            height - 2,
        );

        context.strokeStyle = "#111111";
        context.lineWidth = 1;
        context.strokeRect(x, y, width, height);

        context.restore();
    }
}