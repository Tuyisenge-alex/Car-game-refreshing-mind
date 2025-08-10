class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }

    preload() {
        // Create loading bar
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;
        
        // Loading text
        const loadingText = this.add.text(width / 2, height / 2 - 50, 'Loading...', {
            fontFamily: 'Arial',
            fontSize: '24px',
            fill: '#ffffff'
        }).setOrigin(0.5);
        
        // Progress bar background
        const progressBox = this.add.graphics();
        progressBox.fillStyle(0x222222, 0.8);
        progressBox.fillRect(width / 2 - 160, height / 2, 320, 30);
        
        // Progress bar
        const progressBar = this.add.graphics();
        
        // Loading progress events
        this.load.on('progress', (value) => {
            progressBar.clear();
            progressBar.fillStyle(0x00ff00, 1);
            progressBar.fillRect(width / 2 - 150, height / 2 + 10, 300 * value, 10);
        });
        
        this.load.on('complete', () => {
            progressBar.destroy();
            progressBox.destroy();
            loadingText.destroy();
        });
        
        // Load assets
        this.loadAssets();
    }
    
    loadAssets() {
        // Load car images
        this.load.image('car1', 'assets/images/cars/car1.svg');
        this.load.image('car2', 'assets/images/cars/car2.svg');
        this.load.image('car3', 'assets/images/cars/car3.svg');
        
        // Load track images
        this.load.image('track1', 'assets/images/tracks/track1.svg');
        this.load.image('track2', 'assets/images/tracks/track2.svg');
        this.load.image('track1_preview', 'assets/images/tracks/track1_preview.svg');
        this.load.image('track2_preview', 'assets/images/tracks/track2_preview.svg');
        
        // Load track collision maps
        this.load.image('track1_collision', 'assets/images/tracks/track1_collision.svg');
        this.load.image('track2_collision', 'assets/images/tracks/track2_collision.svg');
        
        // Load UI elements
        this.load.image('logo', 'assets/images/ui/logo.svg');
        this.load.image('button', 'assets/images/ui/button.svg');
        this.load.image('speedometer', 'assets/images/ui/speedometer.svg');
        this.load.image('needle', 'assets/images/ui/needle.svg');
        
        // Load audio
        this.load.audio('menu_music', 'assets/audio/menu_music.mp3');
        this.load.audio('race_music', 'assets/audio/race_music.mp3');
        this.load.audio('engine_sound', 'assets/audio/engine_sound.mp3');
        this.load.audio('crash_sound', 'assets/audio/crash_sound.mp3');
        this.load.audio('finish_sound', 'assets/audio/finish_sound.mp3');
        
        // Load checkpoint and finish line
        this.load.image('checkpoint', 'assets/images/tracks/checkpoint.svg');
        this.load.image('finish_line', 'assets/images/tracks/finish_line.svg');
        
        // Load obstacles
        this.load.image('obstacle1', 'assets/images/obstacles/obstacle1.svg');
        this.load.image('obstacle2', 'assets/images/obstacles/obstacle2.svg');
    }
    
    create() {
        // Add some visual effect before transitioning
        this.cameras.main.fadeOut(500);
        
        this.cameras.main.once('camerafadeoutcomplete', () => {
            // Start the menu scene
            this.scene.start('MenuScene');
        });
    }
}