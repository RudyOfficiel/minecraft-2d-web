export const BLOCK_SIZE = 32;
export const WORLD_WIDTH = 100;
export const WORLD_HEIGHT = 64;

export const BLOCKS = {
    AIR: 0,
    GRASS: 1,
    DIRT: 2,
    STONE: 3,
    WOOD: 4,
    LEAVES: 5
};

export const COLORS = {
    [BLOCKS.AIR]: 'transparent',
    [BLOCKS.GRASS]: '#567d46',
    [BLOCKS.DIRT]: '#8b5a2b',
    [BLOCKS.STONE]: '#808080',
    [BLOCKS.WOOD]: '#5d3a1a',
    [BLOCKS.LEAVES]: '#228b22'
};
