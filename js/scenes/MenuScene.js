class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    create() {
        // Fade in effect
        this.cameras.main.fadeIn(500);
        
        // Background color
        this.cameras.main.setBackgroundColor('#1a1a2e');
        
        // Get screen dimensions
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;
        
        // Add game logo
        const logo = this.add.image(width / 2, height / 4, 'logo');
        logo.setScale(0.8);
        
        // Add game title
        const titleText = this.add.text(width / 2, height / 2 - 100, 'SpeedRush', {
            fontFamily: 'Arial',
            fontSize: '64px',
            fontStyle: 'bold',
            fill: '#ffffff',
            stroke: '#000000',
            strokeThickness: 6
        }).setOrigin(0.5);
        
        const subtitleText = this.add.text(width / 2, height / 2 - 40, 'Car Racing Challenge', {
            fontFamily: 'Arial',
            fontSize: '32px',
            fill: '#ffcc00'
        }).setOrigin(0.5);
        
        // Create menu buttons
        this.createButton(width / 2, height / 2 + 50, 'Start Race', () => {
            this.scene.start('CarSelectScene');
        });
        
        this.createButton(width / 2, height / 2 + 120, 'Options', () => {
            // Toggle sound and music settings
            GameSettings.soundEnabled = !GameSettings.soundEnabled;
            GameSettings.musicEnabled = !GameSettings.musicEnabled;
            GameSettings.saveSettings();
            
            // Show feedback
            const statusText = GameSettings.soundEnabled ? 'ON' : 'OFF';
            this.add.text(width / 2, height / 2 + 180, `Sound: ${statusText}`, {
                fontFamily: 'Arial',
                fontSize: '20px',
                fill: '#ffffff'
            }).setOrigin(0.5);
            
            // Remove the text after 2 seconds
            this.time.delayedCall(2000, () => {
                this.children.list.pop().destroy();
            });
        });
        
        this.createButton(width / 2, height / 2 + 190, 'Credits', () => {
            // Show credits
            const creditsText = this.add.text(width / 2, height / 2 + 250, 'Created by: SpeedRush Team', {
                fontFamily: 'Arial',
                fontSize: '20px',
                fill: '#ffffff'
            }).setOrigin(0.5);
            
            // Remove the text after 3 seconds
            this.time.delayedCall(3000, () => {
                creditsText.destroy();
            });
        });
        
        // Play menu music if enabled
        if (GameSettings.musicEnabled) {
            try {
                this.menuMusic = this.sound.add('menu_music', {
                    loop: true,
                    volume: 0.5
                });
                
                if (this.menuMusic) {
                    this.menuMusic.play();
                }
            } catch (error) {
                console.warn('Could not play menu music:', error);
            }
        }
        
        // Add version text
        this.add.text(width - 10, height - 10, 'v1.0.0', {
            fontFamily: 'Arial',
            fontSize: '16px',
            fill: '#ffffff'
        }).setOrigin(1);
    }
    
    createButton(x, y, text, callback) {
        // Create button background
        const button = this.add.image(x, y, 'button');
        button.setScale(2, 1);
        button.setInteractive({ useHandCursor: true });
        
        // Add text to button
        const buttonText = this.add.text(x, y, text, {
            fontFamily: 'Arial',
            fontSize: '24px',
            fill: '#ffffff'
        }).setOrigin(0.5);
        
        // Button events
        button.on('pointerover', () => {
            button.setTint(0xcccccc);
        });
        
        button.on('pointerout', () => {
            button.clearTint();
        });
        
        button.on('pointerdown', () => {
            button.setTint(0x999999);
        });
        
        button.on('pointerup', () => {
            button.clearTint();
            if (GameSettings.soundEnabled) {
                // Play button click sound if we had one
            }
            callback();
        });
        
        return { button, text: buttonText };
    }
    
    shutdown() {
        // Stop menu music when leaving this scene
        if (this.menuMusic) {
            this.menuMusic.stop();
        }
    }
}