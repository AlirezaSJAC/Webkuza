import Canvas from "@lib/Canvas.js";
import Game from "@lib/Game.js";
import VictoryState from "./states/VictoryState.js";

import {
    fontDefinitions,
    imageDefinitions as sharedImageDefinitions,
    soundDefinitions,
} from "./assets.js";

import {
    CANVAS_HEIGHT,
    CANVAS_WIDTH,
    PIXEL_ART,
} from "./config.js";

import { StateName } from "./enums.js";

import GameOverState from "./states/GameOverState.js";
import InstructionsState from "./states/InstructionsState.js";
import PlayState from "./states/PlayState.js";
import TitleScreenState from "./states/TitleScreenState.js";

import MoveLoader, {
    createImageDefinitions,
    loadCharacterData,
} from "./data/MoveLoader.js";

async function startGame() {
    // Load each character's configuration independently.
    const kiryuData = await loadCharacterData(
        "./assets/data/characters/kiryu.json",
    );

    const thugData = await loadCharacterData(
        "./assets/data/characters/thug.json",
    );

    const bossData = await loadCharacterData(
        "./assets/data/characters/boss.json",
    );

    // Give each character its own move loader.
    const kiryuMoveLoader = new MoveLoader(kiryuData);
    const thugMoveLoader = new MoveLoader(thugData);
    const bossMoveLoader = new MoveLoader(bossData);

    // Generate image definitions independently.
    const kiryuImages = createImageDefinitions(kiryuData);
    const thugImages = createImageDefinitions(thugData);

    // The boss sprite folders use underscores: south_west, north_west.
    const bossImages = createImageDefinitions(bossData).map((definition) => ({
        ...definition,
        path: definition.path
            .replace("/south-west/", "/south_west/")
            .replace("/north-west/", "/north_west/"),
    }));

    const imageDefinitions = [
        ...sharedImageDefinitions,
        ...kiryuImages,
        ...thugImages,
        ...bossImages,
    ];

    const game = new Game(
        new Canvas(
            CANVAS_WIDTH,
            CANVAS_HEIGHT,
            { pixelArt: PIXEL_ART },
        ),
        fontDefinitions,
        imageDefinitions,
        soundDefinitions,
    );

    // Supply the character definitions to the gameplay state.
    class ConfiguredPlayState extends PlayState {
        constructor(services) {
            super(
                services,
                kiryuData,
                kiryuMoveLoader,
                thugData,
                thugMoveLoader,
                bossData,
                bossMoveLoader,
            );
        }
    }

    game.addState(StateName.TitleScreen, TitleScreenState);
    game.addState(StateName.Instructions, InstructionsState);
    game.addState(StateName.Play, ConfiguredPlayState);
    game.addState(StateName.GameOver, GameOverState);
    game.addState(StateName.Victory, VictoryState);

    game.services.stateMachine.change(StateName.TitleScreen);

    game.start();
}

startGame().catch((error) => {
    console.error("Failed to initialize the game:", error);
});