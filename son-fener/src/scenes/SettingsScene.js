import {
  COLORS,
  FONT_FAMILY,
  GAME_HEIGHT,
  GAME_WIDTH,
  SETTINGS_LAYOUT
} from '../config/constants.js';
import { TEXTS } from '../config/texts.js';
import { SaveManager } from '../systems/SaveManager.js';

export class SettingsScene extends Phaser.Scene {
  constructor() {
    super({ key: 'SettingsScene' });
  }

  create() {
    this.cameras.main.setBackgroundColor([invalid URL]_DARK);

    const bg = this.add.image(GAME_WIDTH / 2, GAME_HEIGHT / 2, 'menu-bg');
    bg.setDisplaySize(GAME_WIDTH, GAME_HEIGHT);
    bg.setAlpha(0.28);

    this.add
      .text(GAME_WIDTH / 2, SETTINGS_LAYOUT.TITLE_Y, TEXTS.SETTINGS.TITLE, {
        fontFamily: FONT_FAMILY,
        fontSize: '26px',
        color: COLORS.TEXT_ACCENT,
        stroke: '#120c08',
        strokeThickness: 4
      })
      .setOrigin(0.5);

    const settings = SaveManager.getSettings();

    const musicBtn = this.#createButton(
      GAME_WIDTH / 2,
      SETTINGS_LAYOUT.MUSIC_BUTTON_Y,
      this.#formatToggleLabel([invalid URL]_LABEL, [invalid URL]),
      () => {
        const nextValue = SaveManager.toggleSetting('music');
        musicBtn.label.setText(
          this.#formatToggleLabel([invalid URL]_LABEL, nextValue)
        );
      }
    );

    const sfxBtn = this.#createButton(
      GAME_WIDTH / 2,
      SETTINGS_LAYOUT.SFX_BUTTON_Y,
      this.#formatToggleLabel(TEXTS.SETTINGS.SFX_LABEL, settings.sfx),
      () => {
        const nextValue = SaveManager.toggleSetting('sfx');
        sfxBtn.label.setText(
          this.#formatToggleLabel(TEXTS.SETTINGS.SFX_LABEL, nextValue)
        );
      }
    );

    this.#createButton(
      GAME_WIDTH / 2,
      SETTINGS_LAYOUT.BACK_BUTTON_Y,
      TEXTS.SETTINGS.BACK,
      () => {
        this.scene.start('MenuScene');
      },
      156
    );
  }

  #formatToggleLabel(label, isEnabled) {
    const stateText = isEnabled ? TEXTS.SETTINGS.ON : TEXTS.SETTINGS.OFF;
    return `${label}: ${stateText}`;
  }

  #createButton(
    x,
    y,
    textValue,
    onClick,
    targetWidth = SETTINGS_LAYOUT.BUTTON_TARGET_WIDTH
  ) {
    const container = this.add.container(x, y);

    const sprite = this.add.image(0, 0, 'button');
    const ratio = sprite.height / sprite.width;
    const height = Math.max(48, Math.round(targetWidth * ratio));
    sprite.setDisplaySize(targetWidth, height);

    const label = this.add
      .text(0, -1, textValue, {
        fontFamily: FONT_FAMILY,
        fontSize: '16px',
        color: COLORS.TEXT_PRIMARY,
        stroke: '#120c08',
        strokeThickness: 3
      })
      .setOrigin(0.5);

    container.add([sprite, label]);
    container.setSize(targetWidth, height);
    container.setInteractive({ useHandCursor: true });

    let isPressed = false;

    container.on('pointerdown', () => {
      isPressed = true;
      sprite.setTexture('button-pressed');
      sprite.setDisplaySize(targetWidth, height);
      label.y = 1;
    });

    container.on('pointerup', () => {
      if (!isPressed) return;
      isPressed = false;
      sprite.setTexture('button');
      sprite.setDisplaySize(targetWidth, height);
      label.y = -1;
      onClick();
    });

    container.on('pointerout', () => {
      if (!isPressed) return;
      isPressed = false;
      sprite.setTexture('button');
      sprite.setDisplaySize(targetWidth, height);
      label.y = -1;
    });

    return { container, label };
  }
}
