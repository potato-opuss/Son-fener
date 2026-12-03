import {
  COLORS,
  FONT_FAMILY,
  GAME_HEIGHT,
  GAME_WIDTH,
  LANTERN_GLOW,
  MENU_LAYOUT
} from '../config/constants.js';
import { TEXTS } from '../config/texts.js';

export class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MenuScene' });
    this.isTransitioning = false;
  }

  create() {
    this.isTransitioning = false;
    this.cameras.main.fadeIn(250, 0, 0, 0);

    const bg = this.add.image(GAME_WIDTH / 2, GAME_HEIGHT / 2, 'menu-bg');
    bg.setDisplaySize(GAME_WIDTH, GAME_HEIGHT);

    this.#createLanternGlow();
    this.#createLogo();

    this.#createMenuButton(
      GAME_WIDTH / 2,
      MENU_LAYOUT.PLAY_BUTTON_Y,
      [invalid URL],
      () => this.#startGame()
    );

    this.#createMenuButton(
      GAME_WIDTH / 2,
      MENU_LAYOUT.SETTINGS_BUTTON_Y,
      TEXTS.MENU.SETTINGS,
      () => this.#openSettings()
    );
  }

  #createLanternGlow() {
    const glow = this.add.image(LANTERN_GLOW.x, LANTERN_GLOW.y, 'lantern-glow');
    glow.setDisplaySize(LANTERN_GLOW.radius * 2, LANTERN_GLOW.radius * 2);
    glow.setBlendMode(Phaser.BlendModes.ADD);
    glow.setAlpha(LANTERN_GLOW.baseAlpha);

    this.time.addEvent({
      delay: LANTERN_GLOW.flickerIntervalMs,
      loop: true,
      callback: () => {
        const nextAlpha = Phaser.Math.FloatBetween(
          LANTERN_GLOW.minAlpha,
          LANTERN_GLOW.maxAlpha
        );
        const nextScale = Phaser.Math.FloatBetween(0.95, 1.07);
        glow.setAlpha(nextAlpha);
        glow.setDisplaySize(
          LANTERN_GLOW.radius * 2 * nextScale,
          LANTERN_GLOW.radius * 2 * nextScale
        );
      }
    });
  }

  #createLogo() {
    const logo = this.add.image(GAME_WIDTH / 2, MENU_LAYOUT.LOGO_Y, 'logo');
    const ratio = logo.height / logo.width;
    logo.setDisplaySize(
      MENU_LAYOUT.LOGO_TARGET_WIDTH,
      MENU_LAYOUT.LOGO_TARGET_WIDTH * ratio
    );

    this.tweens.add({
      targets: logo,
      y: MENU_LAYOUT.LOGO_Y - MENU_LAYOUT.LOGO_FLOAT_DISTANCE,
      duration: MENU_LAYOUT.LOGO_FLOAT_DURATION,
      ease: 'Sine.easeInOut',
      yoyo: true,
      repeat: -1
    });
  }

  #createMenuButton(x, y, label, onClick) {
    const container = this.add.container(x, y);

    const sprite = this.add.image(0, 0, 'button');
    const ratio = sprite.height / sprite.width;
    const width = MENU_LAYOUT.BUTTON_TARGET_WIDTH;
    const height = Math.max(46, Math.round(width * ratio));
    sprite.setDisplaySize(width, height);

    const text = this.add
      .text(0, -1, label, {
        fontFamily: FONT_FAMILY,
        fontSize: '18px',
        color: COLORS.TEXT_PRIMARY,
        stroke: '#120c08',
        strokeThickness: 3
      })
      .setOrigin(0.5);

    container.add([sprite, text]);
    container.setSize(width, height);
    container.setInteractive({ useHandCursor: true });

    let isPressed = false;

    container.on('pointerdown', () => {
      if (this.isTransitioning) return;
      isPressed = true;
      sprite.setTexture('button-pressed');
      sprite.setDisplaySize(width, height);
      text.y = 1;
    });

    container.on('pointerup', () => {
      if (!isPressed || this.isTransitioning) return;
      isPressed = false;
      sprite.setTexture('button');
      sprite.setDisplaySize(width, height);
      text.y = -1;
      onClick();
    });

    container.on('pointerout', () => {
      if (!isPressed) return;
      isPressed = false;
      sprite.setTexture('button');
      sprite.setDisplaySize(width, height);
      text.y = -1;
    });

    return container;
  }

  #startGame() {
    this.isTransitioning = true;
    this.cameras.main.fadeOut(MENU_LAYOUT.TRANSITION_FADE_MS, 0, 0, 0);
    this.cameras.main.once(
      Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE,
      () => {
        this.scene.start('GameScene');
      }
    );
  }

  #openSettings() {
    this.isTransitioning = true;
    this.scene.start('SettingsScene');
  }
}
