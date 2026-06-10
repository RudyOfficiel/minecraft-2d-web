import { BLOCK_SIZE, COLORS } from './constants.js';

export class Renderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
    }

    /**
     * Renders the world and player to the canvas.
     * @param {World} world - The game world instance.
     * @param {Player} player - The player instance.
     */
    render(world, player) {
        const { width, height } = this.canvas;

        // Clear the canvas
        this.ctx.clearRect(0, 0, width, height);

        // Camera logic: Calculate offset to keep player centered
        const offsetX = width / 2 - (player.x + player.width / 2);
        const offsetY = height / 2 - (player.y + player.height / 2);

        // Efficiently draw only visible blocks
        // Calculate viewport bounds in grid coordinates
        const startX = Math.floor(-offsetX / BLOCK_SIZE);
        const endX = Math.ceil((width - offsetX) / BLOCK_SIZE);
        const startY = Math.floor(-offsetY / BLOCK_SIZE);
        const endY = Math.ceil((height - offsetY) / BLOCK_SIZE);

        for (let y = startY; y <= endY; y++) {
            for (let x = startX; x <= endX; x++) {
                const blockId = world.getBlock(x, y);
                if (blockId !== 0) { // Skip AIR (0)
                    this.ctx.fillStyle = COLORS[blockId];
                    this.ctx.fillRect(
                        x * BLOCK_SIZE + offsetX,
                        y * BLOCK_SIZE + offsetY,
                        BLOCK_SIZE,
                        BLOCK_SIZE
                    );
                }
            }
        }

        // Draw player on top
        this.ctx.fillStyle = 'red'; // Simple color for player
        this.ctx.fillRect(
            player.x + offsetX,
            player.y + offsetY,
            player.width,
            player.height
        );
    }
}
