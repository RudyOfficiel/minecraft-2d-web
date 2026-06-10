# Core Engine & World Generation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Establish a functional 2D grid world where a player can move around and see the terrain.

**Architecture:** A modular approach using a central `Game` class that orchestrates the `World`, `Player`, and `Renderer`. The world is a 2D array of block IDs.

**Tech Stack:** HTML5 Canvas, CSS3, Vanilla JavaScript.

---

### Task 1: Project Foundation & Constants

**Files:**
- Create: `index.html`
- Create: `style.css`
- Create: `src/constants.js`

- [ ] **Step 1: Create `index.html` with a canvas and a hidden management menu overlay.**
```html
<!DOCTYPE html>
<html>
<head>
    <title>Minecraft 2D</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <canvas id="gameCanvas"></canvas>
    <div id="management-menu" class="hidden">
        <!-- To be filled in Plan 3 -->
    </div>
    <script type="module" src="src/game.js"></script>
</body>
</html>
```

- [ ] **Step 2: Create `style.css` for full-screen canvas and basic UI.**
```css
body, html { margin: 0; padding: 0; overflow: hidden; background: #000; }
#gameCanvas { display: block; width: 100vw; height: 100vh; }
.hidden { display: none; }
#management-menu { 
    position: absolute; top: 50%; left: 50%; 
    transform: translate(-50%, -50%); 
    background: #333; color: white; padding: 20px; 
    border: 4px solid #000; 
}
```

- [ ] **Step 3: Create `src/constants.js` with Block IDs and basic settings.**
```javascript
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
    [BLOCKS.GRASS]: '#5da34a',
    [BLOCKS.DIRT]: '#7a5c3e',
    [BLOCKS.STONE]: '#808080',
    [BLOCKS.WOOD]: '#5d3a1a',
    [BLOCKS.LEAVES]: '#3e7a3e'
};
```

- [ ] **Step 4: Commit foundation.**

---

### Task 2: World Generation Logic

**Files:**
- Create: `src/world.js`

- [ ] **Step 1: Implement `World` class with a 2D array initialization.**
```javascript
import { WORLD_WIDTH, WORLD_HEIGHT, BLOCKS } from './constants.js';

export class World {
    constructor() {
        this.grid = Array.from({ length: WORLD_HEIGHT }, () => new Array(WORLD_WIDTH).fill(BLOCKS.AIR));
    }
    
    getBlock(x, y) {
        if (x < 0 || x >= WORLD_WIDTH || y < 0 || y >= WORLD_HEIGHT) return BLOCKS.STONE;
        return this.grid[y][x];
    }

    setBlock(x, y, blockId) {
        if (x >= 0 && x < WORLD_WIDTH && y >= 0 && y < WORLD_HEIGHT) {
            this.grid[y][x] = blockId;
        }
    }
}
```

- [ ] **Step 2: Implement simple layer-based generation.**
```javascript
    generate() {
        for (let y = 0; y < WORLD_HEIGHT; y++) {
            for (let x = 0; x < WORLD_WIDTH; x++) {
                if (y < 20) {
                    this.setBlock(x, y, BLOCKS.AIR);
                } else if (y === 20) {
                    this.setBlock(x, y, BLOCKS.GRASS);
                } else if (y < 30) {
                    this.setBlock(x, y, BLOCKS.DIRT);
                } else {
                    this.setBlock(x, y, BLOCKS.STONE);
                }
            }
        }
    }
```

- [ ] **Step 3: Commit world logic.**

---

### Task 3: Player and Movement

**Files:**
- Create: `src/player.js`

- [ ] **Step 1: Implement `Player` class with position and movement methods.**
```javascript
import { BLOCK_SIZE } from './constants.js';

export class Player {
    constructor() {
        this.x = 100;
        this.y = 100;
        this.width = BLOCK_SIZE * 0.8;
        this.height = BLOCK_SIZE * 1.8;
        this.speed = 4;
    }

    update(keys, world) {
        let nextX = this.x;
        let nextY = this.y;

        if (keys['KeyD']) nextX += this.speed;
        if (keys['KeyA']) nextX -= this.speed;
        if (keys['KeyW']) nextY -= this.speed;
        if (keys['KeyS']) nextY += this.speed;

        if (!this.checkCollision(nextX, nextY, world)) {
            this.x = nextX;
            this.y = nextY;
        }
    }

    checkCollision(x, y, world) {
        const left = Math.floor(x / 32);
        const right = Math.floor((x + this.width) / 32);
        const top = Math.floor(y / 32);
        const bottom = Math.floor((y + this.height) / 32);

        for (let py = top; py <= bottom; py++) {
            for (let px = left; px <= right; px++) {
                if (world.getBlock(px, py) !== 0) return true;
            }
        }
        return false;
    }
}
```

- [ ] **Step 2: Commit player logic.**

---

### Task 4: Renderer and Game Loop

**Files:**
- Create: `src/renderer.js`
- Create: `src/game.js`

- [ ] **Step 1: Implement `Renderer` to draw the visible part of the world and the player.**
```javascript
import { BLOCK_SIZE, COLORS } from './constants.js';

export class Renderer {
    constructor(canvas) {
        this.ctx = canvas.getContext('2d');
    }

    render(world, player) {
        this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);

        const offsetX = Math.floor(player.x - this.ctx.canvas.width / 2);
        const offsetY = Math.floor(player.y - this.ctx.canvas.height / 2);

        const startX = Math.floor(offsetX / BLOCK_SIZE);
        const endX = Math.ceil((offsetX + this.ctx.canvas.width) / BLOCK_SIZE);
        const startY = Math.floor(offsetY / BLOCK_SIZE);
        const endY = Math.ceil((offsetY + this.ctx.canvas.height) / BLOCK_SIZE);

        for (let y = startY; y < endY; y++) {
            for (let x = startX; x < endX; x++) {
                const block = world.getBlock(x, y);
                if (block !== 0) {
                    this.ctx.fillStyle = COLORS[block];
                    this.ctx.fillRect(
                        x * BLOCK_SIZE - offsetX, 
                        y * BLOCK_SIZE - offsetY, 
                        BLOCK_SIZE, BLOCK_SIZE
                    );
                }
            }
        }

        this.ctx.fillStyle = 'red';
        this.ctx.fillRect(
            player.x - offsetX, 
            player.y - offsetY, 
            player.width, player.height
        );
    }
}
```

- [ ] **Step 2: Implement `Game` class to tie everything together.**
```javascript
import { World } from './world.js';
import { Player } from './player.js';
import { Renderer } from './renderer.js';

class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;

        this.world = new World();
        this.world.generate();
        this.player = new Player();
        this.renderer = new Renderer(this.canvas);
        
        this.keys = {};
        window.addEventListener('keydown', e => this.keys[e.code] = true);
        window.addEventListener('keyup', e => this.keys[e.code] = false);

        this.loop = this.loop.bind(this);
    }

    loop() {
        this.player.update(this.keys, this.world);
        this.renderer.render(this.world, this.player);
        requestAnimationFrame(this.loop);
    }

    start() {
        this.loop();
    }
}

const game = new Game();
game.start();
```

- [ ] **Step 3: Commit game loop.**

- [ ] **Step 4: Final verification: Run the game, move with ZQSD, verify collisions with the terrain.**
