import { COLORS, FONT_FAMILY, GAME_HEIGHT, GAME_WIDTH } from '../config/constants.js';
import { TEXTS } from '../config/texts.js';

export class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  create() {
    this.cameras.main.setBackgroundColor([invalid URL]_DARK);
    this.cameras.main.fadeIn(350, 0, 0, 0);

    this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT / 2, TEXTS.GAME.COMING_SOON, {
        fontFamily: FONT_FAMILY,
        fontSize: '24px',
        color: COLORS.TEXT_PRIMARY
      })
      .setOrigin(0.5);
  }
}
