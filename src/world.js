import { WORLD_WIDTH, WORLD_HEIGHT, BLOCKS } from './constants.js';

export class World {
    constructor() {
        this.grid = Array.from({ length: WORLD_HEIGHT }, () =>
            new Array(WORLD_WIDTH).fill(BLOCKS.AIR)
        );
    }

    /**
     * Get the block ID at coordinates (x, y).
     * Returns BLOCKS.STONE if coordinates are outside world boundaries.
     * @param {number} x
     * @param {number} y
     * @returns {number} Block ID
     */
    getBlock(x, y) {
        if (x < 0 || x >= WORLD_WIDTH || y < 0 || y >= WORLD_HEIGHT) {
            return BLOCKS.STONE;
        }
        return this.grid[y][x];
    }

    /**
     * Set the block at (x, y) to the specified blockId.
     * @param {number} x
     * @param {number} y
     * @param {number} blockId
     */
    setBlock(x, y, blockId) {
        if (x >= 0 && x < WORLD_WIDTH && y >= 0 && y < WORLD_HEIGHT) {
            this.grid[y][x] = blockId;
        }
    }

    /**
     * Generates a basic terrain with layers.
     */
    generate() {
        for (let y = 0; y < WORLD_HEIGHT; y++) {
            for (let x = 0; x < WORLD_WIDTH; x++) {
                if (y < 20) {
                    this.setBlock(x, y, BLOCKS.AIR);
                } else if (y === 20) {
                    this.setBlock(x, y, BLOCKS.GRASS);
                } else if (y > 20 && y < 30) {
                    this.setBlock(x, y, BLOCKS.DIRT);
                } else {
                    this.setBlock(x, y, BLOCKS.STONE);
                }
            }
        }
    }
}
