import { COLORS, FONT_FAMILY, GAME_HEIGHT, GAME_WIDTH } from '../config/constants.js';
import { TEXTS } from '../config/texts.js';

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  preload() {
    const centerX = GAME_WIDTH / 2;
    const centerY = GAME_HEIGHT / 2;
    const barWidth = 240;
    const barHeight = 16;

    this.cameras.main.setBackgroundColor([invalid URL]_DARK);

    const progressBg = this.add.rectangle(
      centerX,
      centerY,
      barWidth,
      barHeight,
      COLORS.LOADING_BG
    );
    progressBg.setStrokeStyle(2, 0x3a435e);

    const progressFill = this.add
      .rectangle(
        centerX - barWidth / 2 + 2,
        centerY,
        0,
        barHeight - 4,
        COLORS.LOADING_FILL
      )
      .setOrigin(0, 0.5);

    const loadingText = this.add
      .text(centerX, centerY - 24, TEXTS.LOADING, {
        fontFamily: 'monospace',
        fontSize: '14px',
        color: COLORS.TEXT_PRIMARY
      })
      .setOrigin(0.5);

    this.load.on('progress', (value) => {
      progressFill.width = Math.max(0, (barWidth - 4) * value);
    });

    this.load.on('complete', () => {
      loadingText.destroy();
      progressBg.destroy();
      progressFill.destroy();
    });

    this.load.image('menu-bg', './assets/images/menu-bg.png');
    this.load.image('logo', './assets/images/logo.png');
    this.load.image('button', './assets/images/button.png');
    this.load.image('button-pressed', './assets/images/button-pressed.png');
  }

  async create() {
    this.#createLanternGlowTexture();
    await this.#waitForFont();
    this.scene.start('MenuScene');
  }

  #createLanternGlowTexture() {
    if (this.textures.exists('lantern-glow')) return;

    const size = 128;
    const canvasTex = this.textures.createCanvas('lantern-glow', size, size);
    const ctx = canvasTex.getContext();
    const half = size / 2;

    const gradient = ctx.createRadialGradient(half, half, 2, half, half, half);
    gradient.addColorStop(0, 'rgba(255, 190, 90, 0.95)');
    gradient.addColorStop(0.35, 'rgba(255, 130, 30, 0.55)');
    gradient.addColorStop(0.7, 'rgba(255, 90, 10, 0.18)');
    gradient.addColorStop(1, 'rgba(255, 70, 0, 0)');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
    canvasTex.refresh();
  }

  async #waitForFont() {
    if (!document.fonts) return;
    try {
      await Promise.race([
        Promise.all([
          document.fonts.load(`16px ${FONT_FAMILY}`),
          document.fonts.ready
        ]),
        new Promise((resolve) => setTimeout(resolve, 2500))
      ]);
    } catch {
      // Font yüklenemezse yedek monospace ile devam et
    }
  }
}
