import { ImageName, SoundName } from "./enums.js";

/**
 * Font assets loaded during game initialization.
 *
 * @type {readonly FontDefinition[]}
 */
export const fontDefinitions = [];

/**
 * Image assets loaded during game initialization.
 *
 * Character images are generated from the character JSON.
 *
 * @type {readonly ImageDefinition[]}
 */
export const imageDefinitions = [
    {
        name: ImageName.LevelBackground,
        path: "./assets/images/backgrounds/level.png",
        width: 1280,
        height: 360,
    },
];

/**
 * Sound assets loaded during game initialization.
 *
 * @type {readonly SoundDefinition[]}
 */
export const soundDefinitions = [
    {
        name: SoundName.Hurt,
        path: "./assets/sounds/hurt.wav",
        volume: 0.7,
    },
    {
        name: SoundName.EnemyDeath,
        path: "./assets/sounds/enemy-death.wav",
        volume: 0.8,
    },
    {
        name: SoundName.Block,
        path: "./assets/sounds/block.wav",
        volume: 0.7,
    },
    {
        name: SoundName.BlockBreak,
        path: "./assets/sounds/block-break.wav",
        volume: 0.8,
    },
    {
        name: SoundName.Woosh,
        path: "./assets/sounds/woosh.wav",
        volume: 0.5,
    },
    {
        name: SoundName.LevelMusic,
        path: "./assets/sounds/level-music.mp3",
        volume: 0.25,
        loop: true,
    },
];