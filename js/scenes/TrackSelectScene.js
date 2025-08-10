class TrackSelectScene extends Phaser.Scene {
    constructor() {
        super({ key: 'TrackSelectScene' });
    }

    create() {
        // Fade in effect
        this.cameras.main.fadeIn(500);
        
        // Background color
        this.cameras.main.setBackgroundColor('#2a1a3e');
        
        // Get screen dimensions
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;
        
        // Add scene title
        this.add.text(width / 2, 50, 'Select Track', {
            fontFamily: 'Arial',
            fontSize: '36px',
            fontStyle: 'bold',
            fill: '#ffffff',
            stroke: '#000000',
            strokeThickness: 4
        }).setOrigin(0.5);
        
        // Track data
        this.tracks = [
            { 
                id: 0, 
                name: 'Sunset Circuit', 
                image: 'track1_preview', 
                difficulty: 'Easy',
                description: 'A beginner-friendly track with gentle curves and wide roads.'
            },
            { 
                id: 1, 
                name: 'Mountain Pass', 
                image: 'track2_preview', 
                difficulty: 'Hard',
                description: 'A challenging track with sharp turns and narrow paths.'
            }
        ];
        
        // Create track selection area
        this.createTrackSelection(width, height);
        
        // Create navigation buttons
        this.createButton(width / 4, height - 80, 'Back', () => {
            this.scene.start('CarSelectScene');
        });
        
        this.createButton(width * 3 / 4, height - 80, 'Start Race', () => {
            // Save selected track
            GameSettings.selectedTrack = this.selectedTrackIndex;
            GameSettings.saveSettings();
            
            // Start the game
            this.scene.start('GameScene');
        });
    }
    
    createTrackSelection(width, height) {
        // Default selected track (from settings)
        this.selectedTrackIndex = GameSettings.selectedTrack;
        
        // Create track display area
        const trackY = height / 2 - 50;
        const spacing = width / 3;
        
        // Create track selection items
        this.trackItems = [];
        
        for (let i = 0; i < this.tracks.length; i++) {
            const track = this.tracks[i];
            const x = spacing + i * spacing;
            
            // Track container
            const container = this.add.container(x, trackY);
            
            // Track preview image
            const trackImage = this.add.image(0, 0, track.image);
            trackImage.setScale(0.5);
            
            // Track name
            const nameText = this.add.text(0, 100, track.name, {
                fontFamily: 'Arial',
                fontSize: '24px',
                fill: '#ffffff',
                stroke: '#000000',
                strokeThickness: 3
            }).setOrigin(0.5);
            
            // Track difficulty
            const difficultyText = this.add.text(0, 130, `Difficulty: ${track.difficulty}`, {
                fontFamily: 'Arial',
                fontSize: '18px',
                fill: track.difficulty === 'Easy' ? '#00ff00' : '#ff0000'
            }).setOrigin(0.5);
            
            // Track description
            const descText = this.add.text(0, 160, track.description, {
                fontFamily: 'Arial',
                fontSize: '16px',
                fill: '#ffffff',
                align: 'center',
                wordWrap: { width: 300 }
            }).setOrigin(0.5);
            
            // Best time (if exists)
            let bestTimeText;
            if (GameSettings.bestTimes[track.id]) {
                const time = this.formatTime(GameSettings.bestTimes[track.id]);
                bestTimeText = this.add.text(0, 200, `Best Time: ${time}`, {
                    fontFamily: 'Arial',
                    fontSize: '18px',
                    fill: '#ffcc00'
                }).setOrigin(0.5);
            } else {
                bestTimeText = this.add.text(0, 200, 'Best Time: --:--:--', {
                    fontFamily: 'Arial',
                    fontSize: '18px',
                    fill: '#aaaaaa'
                }).setOrigin(0.5);
            }
            
            // Add elements to container
            container.add([trackImage, nameText, difficultyText, descText, bestTimeText]);
            
            // Selection indicator
            const selectionBox = this.add.graphics();
            this.updateSelectionBox(selectionBox, i === this.selectedTrackIndex);
            container.add(selectionBox);
            
            // Make container interactive
            container.setInteractive(new Phaser.Geom.Rectangle(-150, -100, 300, 320), Phaser.Geom.Rectangle.Contains);
            
            container.on('pointerdown', () => {
                this.selectTrack(i);
            });
            
            // Store reference
            this.trackItems.push({
                container,
                selectionBox
            });
        }
        
        // Initial selection
        this.selectTrack(this.selectedTrackIndex);
    }
    
    selectTrack(index) {
        // Update selection
        this.selectedTrackIndex = index;
        
        // Update visuals
        for (let i = 0; i < this.trackItems.length; i++) {
            this.updateSelectionBox(this.trackItems[i].selectionBox, i === index);
        }
    }
    
    updateSelectionBox(graphics, selected) {
        graphics.clear();
        
        if (selected) {
            graphics.lineStyle(4, 0xffcc00, 1);
            graphics.strokeRect(-150, -100, 300, 320);
            graphics.fillStyle(0xffcc00, 0.2);
            graphics.fillRect(-150, -100, 300, 320);
        }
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