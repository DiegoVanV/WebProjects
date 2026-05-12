var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 800 },
            debug: false
        }
    },
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

var player;
var stars;
var platforms;
var cursors;
var score = 0;
var scoreText;
var bombs;
var enemy;
var canDoubleJump = false;

var game = new Phaser.Game(config);

function preload() {
    this.load.image('sky', 'assets/4985403.gif');
    this.load.image('ground', 'MarioGameAssets/GroundBlock.png'); // Mario blokje
    this.load.image('star', 'assets/coin.png');
    this.load.image('bomb', 'assets/bomb.png');
    this.load.spritesheet('dude', 'assets/dude.png', { frameWidth: 32, frameHeight: 48 });
}

function create() {
    // PARALLAX BACKGROUND
    this.add.image(400, 300, 'sky').setScrollFactor(0.5);

    // LEVEL GROTER MAKEN
    this.cameras.main.setBounds(0, 0, 2000, 600);
    this.physics.world.setBounds(0, 0, 2000, 600);

    // PLATFORMEN (STATIC GROUP)
    platforms = this.physics.add.staticGroup();

    // Helper functie om platforms te maken
    function makePlatform(x, y, blocks) {
        let blockSize = 32; // Mario blokje is 16x16 of 32x32 → aanpassen indien nodig
        let width = blocks * blockSize;

        // TileSprite zodat het Mario blok automatisch wordt herhaald
        let tile = this.add.tileSprite(x, y, width, blockSize, 'ground');
        this.physics.add.existing(tile, true); // static body
        platforms.add(tile);
    }

    // Bodem (25 blokjes breed)
    makePlatform.call(this, 400, 568, 25);

    // Drie zwevende platformen
    makePlatform.call(this, 700, 500, 6);
    makePlatform.call(this, 1100, 420, 6);
    makePlatform.call(this, 1500, 360, 6);

    // SPELER
    player = this.physics.add.sprite(100, 450, 'dude');
    player.setBounce(0.1);
    player.setCollideWorldBounds(true);

    // ANIMATIES
    this.anims.create({
        key: 'left',
        frames: this.anims.generateFrameNumbers('dude', { start: 0, end: 3 }),
        frameRate: 10,
        repeat: -1
    });

    this.anims.create({
        key: 'turn',
        frames: [{ key: 'dude', frame: 4 }],
        frameRate: 20
    });

    this.anims.create({
        key: 'right',
        frames: this.anims.generateFrameNumbers('dude', { start: 5, end: 8 }),
        frameRate: 10,
        repeat: -1
    });

    // CAMERA VOLGT SPELER
    this.cameras.main.startFollow(player);

    // INPUT
    cursors = this.input.keyboard.createCursorKeys();

    // COINS
    stars = this.physics.add.group({
        key: 'star',
        repeat: 25,
        setXY: { x: 12, y: 0, stepX: 70 }
    });

    stars.children.iterate(function (child) {
        child.setBounceY(Phaser.Math.FloatBetween(0.4, 0.8));
    });

    // COLLISIONS
    this.physics.add.collider(player, platforms);
    this.physics.add.collider(stars, platforms);

    this.physics.add.overlap(player, stars, collectStar, null, this);

    // SCORE TEXT
    scoreText = this.add.text(16, 16, 'Score: 0', { fontSize: '32px', fill: '#000' }).setScrollFactor(0);

    // BOMBS
    bombs = this.physics.add.group();
    this.physics.add.collider(bombs, platforms);
    this.physics.add.collider(player, bombs, hitBomb, null, this);

    // ENEMY (BEWEGENDE BOM)
    enemy = this.physics.add.sprite(1300, 200, 'bomb');
    enemy.setBounce(1);
    enemy.setCollideWorldBounds(true);
    enemy.setVelocityX(100);

    // SPRING ANIMATIE
    this.anims.create({
        key: 'jump',
        frames: [{ key: 'dude', frame: 5 }],
        frameRate: 20
    });

    // SKID (remmen) animatie
    this.anims.create({
        key: 'skid',
        frames: [{ key: 'dude', frame: 3 }],
        frameRate: 20
    });

    this.physics.add.collider(enemy, platforms);
    this.physics.add.collider(player, enemy, hitBomb, null, this);
}

function update() {

    // --- MARIO PHYSICS ---
    let accel = 25;          // versnelling
    let decel = 35;          // afremmen
    let maxSpeed = 180;      // maximale loopsnelheid
    let jumpPower = -500;    // grote sprong
    let minJump = -160;      // lage sprong (bij loslaten)

    let onGround = player.body.touching.down;

    // --- LINKS / RECHTS ---
    if (cursors.left.isDown) {
        player.setVelocityX(Math.max(player.body.velocity.x - accel, -maxSpeed));

        // SKID als je naar links wil maar naar rechts ging
        if (player.body.velocity.x > 0 && onGround) {
            player.anims.play('skid', true);
        } else if (onGround) {
            player.anims.play('left', true);
        }
    }
    else if (cursors.right.isDown) {
        player.setVelocityX(Math.min(player.body.velocity.x + accel, maxSpeed));

        // SKID als je naar rechts wil maar naar links ging
        if (player.body.velocity.x < 0 && onGround) {
            player.anims.play('skid', true);
        } else if (onGround) {
            player.anims.play('right', true);
        }
    }
    else {
        // AFREMMEN
        if (player.body.velocity.x > 0) {
            player.setVelocityX(Math.max(player.body.velocity.x - decel, 0));
        } else if (player.body.velocity.x < 0) {
            player.setVelocityX(Math.min(player.body.velocity.x + decel, 0));
        }

        if (onGround) player.anims.play('turn');
    }

    // --- SPRINGEN ---
    if (cursors.up.isDown && onGround) {
        player.setVelocityY(jumpPower);
        player.anims.play('jump', true);
    }

    // Variabele spronghoogte
    if (!cursors.up.isDown && player.body.velocity.y < minJump) {
        player.setVelocityY(minJump);
    }

    // In de lucht altijd de jump-animatie tonen
    if (!onGround) {
        player.anims.play('jump', true);
    }

    // --- ENEMY PATROL ---
    if (enemy.x < 1200) enemy.setVelocityX(100);
    if (enemy.x > 1400) enemy.setVelocityX(-100);
}

function collectStar(player, star) {
    star.disableBody(true, true);

    score += 10;
    scoreText.setText('Score: ' + score);

    if (stars.countActive(true) === 0) {
        stars.children.iterate(function (child) {
            child.enableBody(true, child.x, 0, true, true);
        });

        var x = (player.x < 1000) ? Phaser.Math.Between(1000, 2000) : Phaser.Math.Between(0, 1000);

        var bomb = bombs.create(x, 16, 'bomb');
        bomb.setBounce(1);
        bomb.setCollideWorldBounds(true);
        bomb.setVelocity(Phaser.Math.Between(-200, 200), 20);
    }
}

function hitBomb(player, bomb) {
    this.physics.pause();
    player.setTint(0xff0000);
    player.anims.play('turn');
}
