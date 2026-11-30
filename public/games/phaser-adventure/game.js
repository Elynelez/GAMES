class StarCollector extends Phaser.Scene {
  constructor() {
    super('StarCollector');
    this.score = 0;
    this.isGameOver = false;
  }

  preload() {
    // Coloca tus imágenes en public/games/phaser-adventure/assets/ con estos nombres.
    this.load.image('sky', './assets/sky.png');
    this.load.image('ground', './assets/platform.png');
    this.load.image('star', './assets/star.png');
    this.load.image('bomb', './assets/bomb.png');
    this.load.spritesheet('dude', './assets/dude.png', {
      frameWidth: 32,
      frameHeight: 48
    });
  }

  create() {
    this.score = 0;
    this.isGameOver = false;
    this.add.image(400, 300, 'sky');

    this.platforms = this.physics.add.staticGroup();
    this.platforms.create(400, 568, 'ground').setScale(2).refreshBody();
    this.platforms.create(600, 400, 'ground');
    this.platforms.create(50, 250, 'ground');
    this.platforms.create(750, 220, 'ground');

    this.player = this.physics.add.sprite(100, 450, 'dude');
    this.player.setBounce(0.2);
    this.player.setCollideWorldBounds(true);

    this.anims.create({
      key: 'left',
      frames: this.anims.generateFrameNumbers('dude', { start: 0, end: 3 }),
      frameRate: 10,
      repeat: -1
    });
    this.anims.create({ key: 'turn', frames: [{ key: 'dude', frame: 4 }], frameRate: 20 });
    this.anims.create({
      key: 'right',
      frames: this.anims.generateFrameNumbers('dude', { start: 5, end: 8 }),
      frameRate: 10,
      repeat: -1
    });

    this.physics.add.collider(this.player, this.platforms);
    this.cursors = this.input.keyboard.createCursorKeys();

    this.stars = this.physics.add.group({
      key: 'star', repeat: 11, setXY: { x: 12, y: 0, stepX: 70 }
    });
    this.stars.children.iterate((star) => {
      star.setBounceY(Phaser.Math.FloatBetween(0.4, 0.8));
    });

    this.physics.add.collider(this.stars, this.platforms);
    this.physics.add.overlap(this.player, this.stars, this.collectStar, null, this);

    this.scoreText = this.add.text(16, 16, 'Score: 0', {
      fontSize: '30px', fontStyle: 'bold', color: '#ffffff',
      stroke: '#172033', strokeThickness: 4
    });

    this.bombs = this.physics.add.group();
    this.physics.add.collider(this.bombs, this.platforms);
    this.physics.add.collider(this.player, this.bombs, this.hitBomb, null, this);
  }

  update() {
    if (this.isGameOver || !this.player || !this.player.body) return;

    if (this.cursors.left.isDown) {
      this.player.setVelocityX(-160);
      this.player.anims.play('left', true);
    } else if (this.cursors.right.isDown) {
      this.player.setVelocityX(160);
      this.player.anims.play('right', true);
    } else {
      this.player.setVelocityX(0);
      this.player.anims.play('turn');
    }

    if (this.cursors.up.isDown && this.player.body.touching.down) {
      this.player.setVelocityY(-330);
    }
  }

  collectStar(player, star) {
    if (this.isGameOver || !star.active) return;
    star.disableBody(true, true);
    this.score += 10;
    this.scoreText.setText(`Score: ${this.score}`);

    if (this.stars.countActive(true) === 0) {
      this.stars.children.iterate((child) => {
        child.enableBody(true, child.x, 0, true, true);
      });

      const x = player.x < 400
        ? Phaser.Math.Between(400, 800)
        : Phaser.Math.Between(0, 400);
      const bomb = this.bombs.create(x, 16, 'bomb');
      bomb.setBounce(1);
      bomb.setCollideWorldBounds(true);
      bomb.setVelocity(Phaser.Math.Between(-200, 200), 20);
    }
  }

  hitBomb(player) {
    if (this.isGameOver) return;
    this.physics.pause();
    player.setTint(0xff0000);
    player.anims.play('turn');
    this.isGameOver = true;

    this.add.rectangle(400, 300, 430, 190, 0x101827, 0.92)
      .setStrokeStyle(2, 0xffffff, 0.35);
    this.add.text(400, 250, 'GAME OVER', {
      fontSize: '42px', fontStyle: 'bold', color: '#ffffff'
    }).setOrigin(0.5);
    this.add.text(400, 300, `Puntuación: ${this.score}`, {
      fontSize: '24px', color: '#ffffff'
    }).setOrigin(0.5);

    const restart = this.add.text(400, 355, 'JUGAR DE NUEVO', {
      fontSize: '20px', fontStyle: 'bold', color: '#10231f',
      backgroundColor: '#72e0b2', padding: { x: 18, y: 11 }
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    restart.on('pointerover', () => restart.setStyle({ backgroundColor: '#a0f2d0' }));
    restart.on('pointerout', () => restart.setStyle({ backgroundColor: '#72e0b2' }));
    restart.on('pointerdown', () => this.scene.restart());
  }
}

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: 'game-container',
  backgroundColor: '#182235',
  physics: {
    default: 'arcade',
    arcade: { gravity: { y: 300 }, debug: false }
  },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  scene: [StarCollector]
};

window.addEventListener('load', () => {
  const game = new Phaser.Game(config);
  window.addEventListener('beforeunload', () => game.destroy(true));
});
