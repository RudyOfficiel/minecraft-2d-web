import { BLOCK_SIZE, BLOCKS } from './constants.js';

export class Player {
    constructor(x = 100, y = 100) {
        this.x = x;
        this.y = y;
        this.width = BLOCK_SIZE * 0.8;
        this.height = BLOCK_SIZE * 1.8;
        this.speed = 4;
    }

    /**
     * Updates the player's position based on keys and world collisions.
     * @param {KeyboardState} keys - Object containing the state of keys.
     * @param {World} world - The game world instance.
     */
    update(keys, world) {
        let nextX = this.x;
        let nextY = this.y;

        if (keys['KeyD']) nextX += this.speed;
        if (keys['KeyA']) nextX -= this.speed;
        if (keys['KeyW']) nextY -= this.speed;
        if (keys['KeyS']) nextY += this.speed;

        // Horizontal movement and collision
        if (nextX !== this.x) {
            if (!this.checkCollision(nextX, this.y, world)) {
                this.x = nextX;
            }
        }

        // Vertical movement and collision
        // Re-calculate nextY based on current (possibly updated) x
        let currentNextY = this.y;
        if (keys['KeyW']) currentNextY -= this.speed;
        if (keys['KeyS']) currentNextY += this.speed;

        if (currentNextY !== this.y) {
            if (!this.checkCollision(this.x, currentNextY, world)) {
                this.y = currentNextY;
            }
        }
    }

    /**
     * Checks if the player's bounding box collides with any non-air blocks.
     * @param {number} x - The x-coordinate to check.
     * @param {number} y - The y-coordinate to check.
     * @param {World} world - The game world instance.
     * @returns {boolean} True if collision detected, false otherwise.
     */
    checkCollision(x, y, world) {
        const left = Math.floor(x / BLOCK_SIZE);
        const right = Math.floor((x + this.width) / BLOCK_SIZE);
        const top = Math.floor(y / BLOCK_SIZE);
        const bottom = Math.floor((y + this.height) / BLOCK_SIZE);

        for (let gx = left; gx <= right; gx++) {
            for (let gy = top; gy <= bottom; gy++) {
                const block = world.getBlock(gx, gy);
                if (block !== BLOCKS.AIR) {
                    return true;
                }
            }
        }
        return false;
    }
}
