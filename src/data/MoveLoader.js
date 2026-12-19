
/**
 * Generates the unique image name for an animation frame.
 *
 * Example: kiryu-light-punch-south-0
 *
 * @param {string} characterId
 * @param {string} animationId
 * @param {string} direction
 * @param {number} frame
 * @returns {string}
 */
export function getFrameImageName(
    characterId,
    animationId,
    direction,
    frame,
) {
    return `${characterId}-${animationId}-${direction}-${frame}`;
}

/**
 * Loads character configuration from a JSON file.
 *
 * @param {string} path
 * @returns {Promise<CharacterDefinition>}
 */
export async function loadCharacterData(path) {
    const response = await fetch(path);

    if (!response.ok) {
        throw new Error(
            `Could not load character data: ${response.status}`,
        );
    }

    /** @type {CharacterDefinition} */
    const characterData = await response.json();

    return characterData;
}

/**
 * Creates image definitions from an animation's JSON data.
 *
 * @param {ImageDefinition[]} definitions
 * @param {CharacterDefinition} characterData
 * @param {string} animationId
 * @param {AnimationDefinition} animationData
 * @returns {void}
 */
function addAnimationImageDefinitions(
    definitions,
    characterData,
    animationId,
    animationData,
) {
    for (const [direction, frames] of Object.entries(
        animationData.framesByDirection,
    )) {
        for (const frame of frames) {
            const path = animationData.pathPattern
                .replaceAll("{direction}", direction)
                .replaceAll("{frame}", String(frame));

            definitions.push({
                name: getFrameImageName(
                    characterData.id,
                    animationId,
                    direction,
                    frame,
                ),
                path,
                width: characterData.image.width,
                height: characterData.image.height,
            });
        }
    }
}

/**
 * Generates image definitions for all normal animations and moves.
 *
 * Every image is discovered from the JSON frame data.
 * No attack frame counts or attack names are hardcoded here.
 *
 * @param {CharacterDefinition} characterData
 * @returns {ImageDefinition[]}
 */
export function createImageDefinitions(characterData) {
    /** @type {ImageDefinition[]} */
    const definitions = [];

    // Idle, walking, and any other normal character animations.
    for (const [animationId, animationData] of Object.entries(
        characterData.animations,
    )) {
        addAnimationImageDefinitions(
            definitions,
            characterData,
            animationId,
            animationData,
        );
    }

    // Every move defined in the JSON.
    for (const [moveId, moveData] of Object.entries(
        characterData.moves,
    )) {
        addAnimationImageDefinitions(
            definitions,
            characterData,
            moveId,
            moveData.animation,
        );
    }

    return definitions;
}

/**
 * Provides access to the character's move definitions.
 */
export default class MoveLoader {
    /**
     * @param {CharacterDefinition} characterData
     */
    constructor(characterData) {
        this.characterData = characterData;
        this.moves = characterData.moves;
    }

    /**
     * Retrieves a move by its JSON identifier.
     *
     * @param {string} moveId
     * @returns {MoveDefinition}
     */
    getMove(moveId) {
        const move = this.moves[moveId];

        if (!move) {
            throw new Error(`Unknown move: ${moveId}`);
        }

        return move;
    }

    /**
     * Finds a move whose configured input was pressed.
     *
     * The input key is read from JSON rather than being hardcoded.
     *
     * @param {import("@lib/Input.js").default} input
     * @returns {string | undefined}
     */
    getMoveForInput(input) {
        for (const [moveId, move] of Object.entries(this.moves)) {
            if (input.isKeyPressed(move.input)) {
                return moveId;
            }
        }

        return undefined;
    }
}