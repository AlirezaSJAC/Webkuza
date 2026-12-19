import { getFrameImageName } from "@src/data/MoveLoader.js";
import { SPRITE_DIRECTIONS } from "@src/enums/direction.js";

/**
 * Returns the first idle frame available for a sprite direction.
 *
 * If the requested direction has no idle frames, checks the
 * remaining sprite directions.
 *
 * @param {CharacterDefinition} characterData
 * @param {SpriteDirection} direction
 * @returns {number}
 */
export function getFirstIdleFrame(characterData, direction) {
    const idle = characterData.animations.idle;

    if (!idle) {
        return 0;
    }

    const directions = [
        direction,
        ...SPRITE_DIRECTIONS.filter((item) => item !== direction),
    ];

    for (const spriteDirection of directions) {
        const frames = idle.framesByDirection[spriteDirection];

        if (frames && frames.length > 0) {
            return frames[0];
        }
    }

    return 0;
}

/**
 * Checks whether a Graphic has failed to load.
 *
 * An incomplete image is still loading, so it is not considered
 * failed yet.
 *
 * @param {import("@lib/Graphic.js").default | undefined} graphic
 * @returns {boolean}
 */
function hasFailedToLoad(graphic) {
    return Boolean(
        graphic &&
        graphic.image.complete &&
        graphic.image.naturalWidth === 0
    );
}

/**
 * Retrieves a character animation graphic.
 *
 * If the requested graphic is missing or fails to load, falls back
 * to the first frame of the character's idle animation.
 *
 * @param {import("@lib/Images.js").default} images
 * @param {CharacterDefinition} characterData
 * @param {string} animationId
 * @param {SpriteDirection} direction
 * @param {number} frame
 * @returns {import("@lib/Graphic.js").default | undefined}
 */
export function getCharacterGraphic(
    images,
    characterData,
    animationId,
    direction,
    frame,
) {
    const requestedName = getFrameImageName(
        characterData.id,
        animationId,
        direction,
        frame,
    );

    const requestedGraphic = images.get(requestedName);

    // Keep using the requested image while it is loading.
    if (requestedGraphic && !hasFailedToLoad(requestedGraphic)) {
        return requestedGraphic;
    }

    // The requested image is missing or has failed.
    // Search for an idle frame to use as a fallback.
    const idle = characterData.animations.idle;

    if (!idle) {
        return undefined;
    }

    const directions = [
        direction,
        ...SPRITE_DIRECTIONS.filter((item) => item !== direction),
    ];

    /** @type {import("@lib/Graphic.js").default | undefined} */
    let failedFallback;

    for (const spriteDirection of directions) {
        const idleFrames = idle.framesByDirection[spriteDirection];

        if (!idleFrames || idleFrames.length === 0) {
            continue;
        }

        const fallbackName = getFrameImageName(
            characterData.id,
            "idle",
            spriteDirection,
            idleFrames[0],
        );

        const fallbackGraphic = images.get(fallbackName);

        if (!fallbackGraphic) {
            continue;
        }

        // Prefer an idle image that is still loading or loaded successfully.
        if (!hasFailedToLoad(fallbackGraphic)) {
            return fallbackGraphic;
        }

        // Keep one failed fallback in case every idle image has failed.
        failedFallback ??= fallbackGraphic;
    }

    return failedFallback;
}