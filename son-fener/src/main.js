import { COLORS, GAME_HEIGHT, GAME_WIDTH } from './config/constants.js';
import { TEXTS } from './config/texts.js';
import { BootScene } from './scenes/BootScene.js';
import { GameScene } from './scenes/GameScene.js';
import { MenuScene } from './scenes/MenuScene.js';
import { SettingsScene } from './scenes/SettingsScene.js';

const orientationWarning = document.getElementById('orientation-warning');
if (orientationWarning) {
  orientationWarning.textContent = TEXTS.ORIENTATION_WARNING;
}

const config = {
  type: [invalid URL],
  parent: 'game-container',
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  backgroundColor: [invalid URL]_DARK,
  pixelArt: true,
  roundPixels: true,
  scale: {
    mode: [invalid URL],
    autoCenter: [invalid URL]_BOTH
  },
  scene: [BootScene, MenuScene, SettingsScene, GameScene]
};

new Phaser.Game(config);
