class ResultScene extends Phaser.Scene {
    constructor() {
        super({ key: 'ResultScene' });
    }

    init(data) {
        // Store race results data
        this.totalTime = data.totalTime || 0;
        this.lapTimes = data.lapTimes || [];
        this.isNewBestTime = data.isNewBestTime || false;
        this.position = data.position || 1;
    }

    create() {
        // Fade in effect
        this.cameras.main.fadeIn(500);
        
        // Background color
        this.cameras.main.setBackgroundColor('#1a1a3e');
        
        // Get screen dimensions
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;
        
        // Add scene title
        this.add.text(width / 2, 50, 'Race Results', {
            fontFamily: 'Arial',
            fontSize: '48px',
            fontStyle: 'bold',
            fill: '#ffffff',
            stroke: '#000000',
            strokeThickness: 6
        }).setOrigin(0.5);
        
        // Add position result
        let positionText = 'Winner!';
        let positionColor = '#ffcc00';
        
        if (this.position > 1) {
            positionText = `${this.getOrdinal(this.position)} Place`;
            positionColor = '#ffffff';
        }
        
        this.add.text(width / 2, 120, positionText, {
            fontFamily: 'Arial',
            fontSize: '36px',
            fontStyle: 'bold',
            fill: positionColor,
            stroke: '#000000',
            strokeThickness: 4
        }).setOrigin(0.5);
        
        // Add total time
        this.add.text(width / 2, 180, `Total Time: ${this.formatTime(this.totalTime)}`, {
            fontFamily: 'Arial',
            fontSize: '28px',
            fill: '#ffffff'
        }).setOrigin(0.5);
        
        // Add new best time indicator if applicable
        if (this.isNewBestTime) {
            this.add.text(width / 2, 220, 'New Best Time!', {
                fontFamily: 'Arial',
                fontSize: '24px',
                fontStyle: 'bold',
                fill: '#00ff00'
            }).setOrigin(0.5);
        }
        
        // Add lap times
        const lapTimesY = 280;
        const lapSpacing = 30;
        
        this.add.text(width / 2, lapTimesY - lapSpacing, 'Lap Times:', {
            fontFamily: 'Arial',
            fontSize: '24px',
            fill: '#ffffff'
        }).setOrigin(0.5);
        
        for (let i = 0; i < this.lapTimes.length; i++) {
            this.add.text(width / 2, lapTimesY + i * lapSpacing, `Lap ${i + 1}: ${this.formatTime(this.lapTimes[i])}`, {
                fontFamily: 'Arial',
                fontSize: '20px',
                fill: '#ffffff'
            }).setOrigin(0.5);
        }
        
        // Create navigation buttons
        this.createButton(width / 3, height - 80, 'Race Again', () => {
            this.scene.start('GameScene');
        });
        
        this.createButton(width * 2 / 3, height - 80, 'Main Menu', () => {
            this.scene.start('MenuScene');
        });
    }
    
    getOrdinal(n) {
        const s = ['th', 'st', 'nd', 'rd'];
        const v = n % 100;
        return n + (s[(v - 20) % 10] || s[v] || s[0]);
    }
    
    formatTime(ms) {
        const totalSeconds = Math.floor(ms / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        const milliseconds = Math.floor((ms % 1000) / 10);
        
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}:${milliseconds.toString().padStart(2, '0')}`;
    }
    
    createButton(x, y, text, callback) {
        // Create button background
        const button = this.add.image(x, y, 'button');
        button.setScale(1.5, 1);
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
            callback();
        });
        
        return { button, text: buttonText };
    }
}