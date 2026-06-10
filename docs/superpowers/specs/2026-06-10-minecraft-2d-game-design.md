# Design Spec: Minecraft-like 2D

**Date:** 2026-06-10
**Status:** Final Design (User Approved)

## 1. Overview
A 2D grid-based sandbox game combining active world exploration with a focused management menu. The player explores varied biomes, collects resources, and upgrades their gear to unlock further progression.

### Core Loop
`Exploration` $\rightarrow$ `Collection` $\rightarrow$ `Management/Crafting` $\rightarrow$ `Progression` $\rightarrow$ `New Biomes/Resources`.

---

## 2. Technical Architecture

### World Engine (Grid-based)
- **The Grid:** A 2D array where each cell holds a block ID.
- **Generation:** Procedural layers (Grass $\rightarrow$ Dirt $\rightarrow$ Stone) with "Biome patches" (Forest, Desert, Mountains) generated at startup.
- **Rendering:** Optimized viewport rendering (only drawing blocks currently visible to the player).

### Player Controller
- **Movement:** ZQSD / Arrow keys for movement.
- **Interaction:** Action key to mine the block currently targeted by the player.

### Management System (UI/Menu)
- **Mode:** Overlaid menu (Option B) for non-real-time tasks.
- **Persistence:** Automatic saving of grid and inventory via `localStorage`.

---

## 3. Gameplay Mechanics

### Biomes & Blocks
- **Plains:** Grass, dirt, occasional trees.
- **Forest:** Dense wood, leaves, rich dirt.
- **Mountains:** Stone, snow, rare ores (Iron, Coal).
- **Block Properties:**
    - `ID`: Unique identifier.
    - `Hardness`: Number of hits required to break.
    - `Type`: (e.g., Wood, Stone, Dirt).

### Mining & Cutting
- **Dureté (Hardness):** Different blocks require different numbers of hits.
- **Tool Specialization:**
    - **Axe:** Fast on Wood, slow on Stone.
    - **Pickaxe:** Fast on Stone, slow on Wood.
- **Feedback:** Visual "crack" animation on blocks as they take damage.

### Construction
- **Placement:** Ability to place blocks from the inventory into empty grid cells.
- **Constraint:** Blocks cannot be placed on the player's current position.

---

## 4. Progression & Economy

### Inventory
- **Quick-bar:** Bottom of screen for tools and immediate blocks.
- **Full Storage:** Detailed list of all collected materials.

### Management Menu (The Hub)
- **Crafting:**
    - `Raw Wood` $\rightarrow$ `Planks` $\rightarrow$ `Wooden Tool`.
- **Refining:**
    - `Stone` $\rightarrow$ `Cut Stone`.
    - `Iron Ore` $\rightarrow$ `Iron Ingot`.
- **Upgrades:** Spending resources to increase mining speed or inventory capacity.

### Tool Tiers
- Hands $\rightarrow$ Wood $\rightarrow$ Stone $\rightarrow$ Iron $\rightarrow$ Diamond.

---

## 5. Roadmap & Future Additions
- [ ] Implement core grid and basic movement.
- [ ] Implement basic mining and inventory.
- [ ] Implement crafting menu and tool tiers.
- [ ] Add multiple biomes.
- [ ] Add a construction system.
- [ ] **Future:** Dimension system (e.g., Nether).
- [ ] **Future:** Combat and mobs.
