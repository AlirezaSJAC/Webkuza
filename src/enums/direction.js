
/**
 * Eight directions supported by the game.
 *
 * @type {Readonly<Record<string, DirectionValue>>}
 */
export const Direction = {
    SOUTH: "south",
    SOUTH_EAST: "south-east",
    EAST: "east",
    NORTH_EAST: "north-east",
    NORTH: "north",
    NORTH_WEST: "north-west",
    WEST: "west",
    SOUTH_WEST: "south-west",
};

/**
 * All gameplay directions in clockwise order.
 *
 * @type {readonly DirectionValue[]}
 */
export const DIRECTIONS = [
    Direction.SOUTH,
    Direction.SOUTH_EAST,
    Direction.EAST,
    Direction.NORTH_EAST,
    Direction.NORTH,
    Direction.NORTH_WEST,
    Direction.WEST,
    Direction.SOUTH_WEST,
];

/**
 * Directions for which actual sprite assets are required.
 *
 * @type {readonly SpriteDirection[]}
 */
export const SPRITE_DIRECTIONS = [
    Direction.SOUTH,
    Direction.SOUTH_WEST,
    Direction.WEST,
    Direction.NORTH_WEST,
    Direction.NORTH,
];

/**
 * Converts a gameplay direction into the direction of the sprite
 * that should be used, and whether that sprite should be mirrored.
 *
 * @param {DirectionValue} direction
 * @returns {{ direction: SpriteDirection, flipX: boolean }}
 */
export function getSpriteDirection(direction) {
    switch (direction) {
        case Direction.SOUTH_EAST:
            return { direction: Direction.SOUTH_WEST, flipX: true };

        case Direction.EAST:
            return { direction: Direction.WEST, flipX: true };

        case Direction.NORTH_EAST:
            return { direction: Direction.NORTH_WEST, flipX: true };

        default:
            return { direction, flipX: false };
    }
}

/**
 * Returns a normalized vector for a gameplay direction.
 *
 * Positive Y points south.
 *
 * @param {DirectionValue} direction
 * @returns {{ x: number, y: number }}
 */
export function getDirectionVector(direction) {
    const diagonal = Math.SQRT1_2;

    switch (direction) {
        case Direction.SOUTH:
            return { x: 0, y: 1 };

        case Direction.SOUTH_EAST:
            return { x: diagonal, y: diagonal };

        case Direction.EAST:
            return { x: 1, y: 0 };

        case Direction.NORTH_EAST:
            return { x: diagonal, y: -diagonal };

        case Direction.NORTH:
            return { x: 0, y: -1 };

        case Direction.NORTH_WEST:
            return { x: -diagonal, y: -diagonal };

        case Direction.WEST:
            return { x: -1, y: 0 };

        case Direction.SOUTH_WEST:
            return { x: -diagonal, y: diagonal };
    }

    return { x: 0, y: 0 };
}


/**
 * Converts a vector into one of the eight gameplay directions.
 *
 * Positive Y points south.
 *
 * @param {number} x
 * @param {number} y
 * @returns {DirectionValue}
 */
export function getDirectionFromVector(x, y) {
    if (x === 0 && y === 0) {
        return Direction.SOUTH;
    }

    const angle = Math.atan2(y, x);
    const octant = Math.round(angle / (Math.PI / 4));

    const directions = [
        Direction.EAST,
        Direction.SOUTH_EAST,
        Direction.SOUTH,
        Direction.SOUTH_WEST,
        Direction.WEST,
        Direction.NORTH_WEST,
        Direction.NORTH,
        Direction.NORTH_EAST,
    ];

    return directions[(octant + 8) % 8];
}
