import { World } from './world.js';
import { Player } from './player.js';
import { Renderer } from './renderer.js';

export class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        if (!this.canvas) {
            this.canvas = document.createElement('canvas');
            this.canvas.id = 'gameCanvas';
            document.body.appendChild(this.canvas);
        }
        this.canvas.style.display = 'block';
        this.canvas.style.position = 'absolute';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        document.body.style.margin = '0';
        document.body.style.overflow = 'hidden';

        this.resize();
        window.addEventListener('resize', () => this.resize());

        this.world = new World();
        this.world.generate();

        // Start player at a reasonable position (above ground)
        this.player = new Player(100, 20 * 32 - 100);
        this.renderer = new Renderer(this.canvas);

        this.keys = {};
        this.setupEventListeners();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    setupEventListeners() {
        window.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;
        });
        window.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });
    }

    loop() {
        this.player.update(this.keys, this.world);
        this.renderer.render(this.world, this.player);
        requestAnimationFrame(() => this.loop());
    }

    start() {
        this.loop();
    }
}

// Entry point
const game = new Game();
game.start();
