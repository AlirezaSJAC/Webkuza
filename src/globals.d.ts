
declare global {
    /** One frame's rectangle on a sprite sheet. */
    type SpriteFrameDefinition = {
        x: number;
        y: number;
        width: number;
        height: number;
    };

    /** One of the eight gameplay directions. */
    type DirectionValue =
        | "south"
        | "south-east"
        | "east"
        | "north-east"
        | "north"
        | "north-west"
        | "west"
        | "south-west";

    /** One of the five directions with actual sprite assets. */
    type SpriteDirection =
        | "south"
        | "south-west"
        | "west"
        | "north-west"
        | "north";

    /** Frame numbers for each available sprite direction. */
    type DirectionalFrames = Record<SpriteDirection, number[]>;

    /** Animation data shared by normal animations and moves. */
    type AnimationDefinition = {
        frameDuration: number;
        pathPattern: string;
        framesByDirection: DirectionalFrames;
    };

    /** A hitbox defined by a move's JSON data. */
    type MoveHitboxDefinition = {
        startFrame: number;
        endFrame: number;
        distance: number;
        width: number;
        height: number;
        damage: number;
        knockback: number;
    };

    /** A move that can follow another move during a specific frame window. */
    type MoveFollowupDefinition = {
        input: string;
        move: string;
        startFrame: number;
        endFrame: number;
    };

    /** Complete definition of an executable move. */
    type MoveDefinition = {
        input: string;
        animation: AnimationDefinition;
        hitboxes: MoveHitboxDefinition[];
        followups: MoveFollowupDefinition[];
    };

    /** Complete character configuration loaded from JSON. */
    type CharacterDefinition = {
    id: string;

    ai?: {
        attackInput: string;
        attackRange: number;
        retreatDistance: number;
    };

    image: {
        width: number;
        height: number;
    };

    speed: number;

    health: number;

    hurtbox: {
        x: number;
        y: number;
        width: number;
        height: number;
    };

    drawOffsets: {
        normal: {
            x: number;
            y: number;
        };
        attack: {
            x: number;
            y: number;
        };
    };

    animations: Record<string, AnimationDefinition>;
    moves: Record<string, MoveDefinition>;
};
}

export {};