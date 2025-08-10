class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    create() {
        // Fade in effect
        this.cameras.main.fadeIn(500);
        
        // Initialize game variables
        this.gameStarted = false;
        this.gameFinished = false;
        this.currentLap = 0;
        this.maxLaps = GameSettings.lapCount;
        this.lapTimes = [];
        this.raceStartTime = 0;
        this.currentTime = 0;
        
        // Load track based on selection
        this.loadTrack(GameSettings.selectedTrack);
        
        // Create player car
        this.createPlayer(GameSettings.selectedCar);
        
        // Create AI opponent
        this.createAIOpponent();
        
        // Setup checkpoints and finish line
        this.setupCheckpoints();
        
        // Create UI elements
        this.createUI();
        
        // Setup collision detection
        this.setupCollisions();
        
        // Setup keyboard controls
        this.cursors = this.input.keyboard.createCursorKeys();
        
        // Add touch controls for mobile
        if (this.sys.game.device.input.touch) {
            this.createTouchControls();
        }
        
        // Start countdown
        this.startCountdown();
        
        // Play race music if enabled
        if (GameSettings.musicEnabled) {
            try {
                this.raceMusic = this.sound.add('race_music', {
                    loop: true,
                    volume: 0.4
                });
                
                if (this.raceMusic) {
                    this.raceMusic.play();
                }
            } catch (error) {
                console.warn('Could not play race music:', error);
            }
        }
        
        // Engine sound
        try {
            this.engineSound = this.sound.add('engine_sound', {
                loop: true,
                volume: 0
            });
            
            if (GameSettings.soundEnabled && this.engineSound) {
                this.engineSound.play();
            }
        } catch (error) {
            console.warn('Could not play engine sound:', error);
        }
    }
    
    loadTrack(trackId) {
        // Load track image
        this.track = this.add.image(0, 0, `track${trackId + 1}`);
        this.track.setOrigin(0, 0);
        
        // Set world bounds based on track size
        this.physics.world.setBounds(0, 0, this.track.width, this.track.height);
        
        // Create collision map from track collision image
        this.collisionLayer = this.physics.add.staticGroup();
        
        // We would normally load collision data from a map file
        // For simplicity, we'll just add some example collision objects
        // In a real game, these would be loaded from a Tiled map or similar
        
        // Add track boundaries (simplified example)
        // Left boundary
        this.collisionLayer.add(this.add.rectangle(0, this.track.height / 2, 20, this.track.height, 0xff0000, 0));
        // Right boundary
        this.collisionLayer.add(this.add.rectangle(this.track.width, this.track.height / 2, 20, this.track.height, 0xff0000, 0));
        // Top boundary
        this.collisionLayer.add(this.add.rectangle(this.track.width / 2, 0, this.track.width, 20, 0xff0000, 0));
        // Bottom boundary
        this.collisionLayer.add(this.add.rectangle(this.track.width / 2, this.track.height, this.track.width, 20, 0xff0000, 0));
        
        // Add some obstacles
        if (trackId === 0) { // Track 1
            // Add some obstacles for track 1
            this.collisionLayer.add(this.add.rectangle(300, 200, 50, 50, 0xff0000, 0));
            this.collisionLayer.add(this.add.rectangle(500, 400, 50, 50, 0xff0000, 0));
            this.collisionLayer.add(this.add.rectangle(700, 300, 50, 50, 0xff0000, 0));
        } else { // Track 2
            // Add some obstacles for track 2
            this.collisionLayer.add(this.add.rectangle(200, 300, 50, 50, 0xff0000, 0));
            this.collisionLayer.add(this.add.rectangle(400, 500, 50, 50, 0xff0000, 0));
            this.collisionLayer.add(this.add.rectangle(600, 200, 50, 50, 0xff0000, 0));
            this.collisionLayer.add(this.add.rectangle(800, 400, 50, 50, 0xff0000, 0));
        }
    }
    
    createPlayer(carId) {
        // Get car data
        const carData = {
            speed: 0,
            acceleration: 0,
            handling: 0
        };
        
        // Set car stats based on selection
        switch (carId) {
            case 0: // Speedster
                carData.speed = 300;
                carData.acceleration = 500;
                carData.handling = 0.05;
                break;
            case 1: // Drifter
                carData.speed = 280;
                carData.acceleration = 450;
                carData.handling = 0.07;
                break;
            case 2: // Racer
                carData.speed = 320;
                carData.acceleration = 550;
                carData.handling = 0.04;
                break;
        }
        
        // Create player car
        this.player = new Player(this, 200, 200, `car${carId + 1}`, carData);
        
        // Setup camera to follow player
        this.cameras.main.startFollow(this.player.sprite, true, 0.5, 0.5);
        this.cameras.main.setZoom(0.8);
    }
    
    createAIOpponent() {
        // Create AI opponent car (always uses car3 for distinction)
        const aiCarId = (GameSettings.selectedCar + 1) % 3;
        
        // AI car stats (slightly slower than player for easier gameplay)
        const aiCarData = {
            speed: 270,
            acceleration: 450,
            handling: 0.05
        };
        
        // Create AI car at a different starting position
        this.aiOpponent = new AIOpponent(this, 250, 200, `car${aiCarId + 1}`, aiCarData);
    }
    
    setupCheckpoints() {
        // Create checkpoints array
        this.checkpoints = [];
        
        // Add checkpoints based on track
        if (GameSettings.selectedTrack === 0) { // Track 1
            // Simplified checkpoint positions for track 1
            this.checkpoints.push(this.add.zone(200, 200, 100, 50).setAngle(0));
            this.checkpoints.push(this.add.zone(500, 300, 100, 50).setAngle(90));
            this.checkpoints.push(this.add.zone(700, 500, 100, 50).setAngle(0));
            this.checkpoints.push(this.add.zone(300, 400, 100, 50).setAngle(90));
        } else { // Track 2
            // Simplified checkpoint positions for track 2
            this.checkpoints.push(this.add.zone(200, 200, 100, 50).setAngle(0));
            this.checkpoints.push(this.add.zone(600, 200, 100, 50).setAngle(90));
            this.checkpoints.push(this.add.zone(800, 400, 100, 50).setAngle(0));
            this.checkpoints.push(this.add.zone(600, 600, 100, 50).setAngle(90));
            this.checkpoints.push(this.add.zone(200, 600, 100, 50).setAngle(0));
        }
        
        // Enable physics for checkpoints
        this.checkpoints.forEach(checkpoint => {
            this.physics.world.enable(checkpoint);
            checkpoint.body.setAllowGravity(false);
            checkpoint.body.setImmovable(true);
        });
        
        // Player checkpoint tracking
        this.nextCheckpoint = 0;
        
        // Create finish line
        this.finishLine = this.add.zone(200, 200, 150, 50).setAngle(0);
        this.physics.world.enable(this.finishLine);
        this.finishLine.body.setAllowGravity(false);
        this.finishLine.body.setImmovable(true);
        
        // Add visible finish line sprite
        this.add.image(200, 200, 'finish_line').setAngle(0).setScale(0.5);
    }
    
    createUI() {
        // Create UI container that stays fixed to the camera
        this.uiContainer = this.add.container(0, 0);
        this.uiContainer.setScrollFactor(0);
        
        // Get screen dimensions
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;
        
        // Lap counter
        this.lapText = this.add.text(20, 20, 'Lap: 0/' + this.maxLaps, {
            fontFamily: 'Arial',
            fontSize: '24px',
            fill: '#ffffff',
            stroke: '#000000',
            strokeThickness: 4
        });
        this.lapText.setScrollFactor(0);
        
        // Timer
        this.timerText = this.add.text(20, 60, 'Time: 00:00:00', {
            fontFamily: 'Arial',
            fontSize: '24px',
            fill: '#ffffff',
            stroke: '#000000',
            strokeThickness: 4
        });
        this.timerText.setScrollFactor(0);
        
        // Speedometer
        this.speedText = this.add.text(20, 100, 'Speed: 0 km/h', {
            fontFamily: 'Arial',
            fontSize: '24px',
            fill: '#ffffff',
            stroke: '#000000',
            strokeThickness: 4
        });
        this.speedText.setScrollFactor(0);
        
        // Position indicator
        this.positionText = this.add.text(width - 20, 20, 'Position: 1/2', {
            fontFamily: 'Arial',
            fontSize: '24px',
            fill: '#ffffff',
            stroke: '#000000',
            strokeThickness: 4
        });
        this.positionText.setOrigin(1, 0);
        this.positionText.setScrollFactor(0);
        
        // Add pause button
        const pauseButton = this.add.image(width - 20, height - 20, 'button');
        pauseButton.setScale(0.5);
        pauseButton.setOrigin(1, 1);
        pauseButton.setScrollFactor(0);
        pauseButton.setInteractive({ useHandCursor: true });
        
        const pauseText = this.add.text(width - 20, height - 20, 'Pause', {
            fontFamily: 'Arial',
            fontSize: '16px',
            fill: '#ffffff'
        });
        pauseText.setOrigin(1, 1);
        pauseText.setScrollFactor(0);
        
        pauseButton.on('pointerup', () => {
            // Pause game logic
            this.scene.pause();
            // Show a simple pause menu
            const pauseMenu = this.add.rectangle(width / 2, height / 2, 300, 200, 0x000000, 0.8);
            pauseMenu.setScrollFactor(0);
            
            const resumeButton = this.add.text(width / 2, height / 2, 'Resume', {
                fontFamily: 'Arial',
                fontSize: '24px',
                fill: '#ffffff'
            }).setOrigin(0.5);
            resumeButton.setScrollFactor(0);
            resumeButton.setInteractive({ useHandCursor: true });
            
            resumeButton.on('pointerup', () => {
                pauseMenu.destroy();
                resumeButton.destroy();
                this.scene.resume();
            });
        });
    }
    
    setupCollisions() {
        // Collision between player and track boundaries/obstacles
        this.physics.add.collider(this.player.sprite, this.collisionLayer, this.handleCollision, null, this);
        
        // Collision between AI and track boundaries/obstacles
        this.physics.add.collider(this.aiOpponent.sprite, this.collisionLayer, this.handleAICollision, null, this);
        
        // Collision between player and AI
        this.physics.add.collider(this.player.sprite, this.aiOpponent.sprite, this.handleCarCollision, null, this);
        
        // Overlap with checkpoints
        this.physics.add.overlap(this.player.sprite, this.checkpoints, this.handleCheckpoint, null, this);
        
        // Overlap with finish line
        this.physics.add.overlap(this.player.sprite, this.finishLine, this.handleFinishLine, null, this);
    }
    
    createTouchControls() {
        // Get screen dimensions
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;
        
        // Create touch zones
        const leftZone = this.add.zone(width / 4, height - 100, width / 2, 200);
        leftZone.setScrollFactor(0);
        leftZone.setInteractive();
        leftZone.on('pointerdown', () => { this.touchControls.left = true; });
        leftZone.on('pointerup', () => { this.touchControls.left = false; });
        leftZone.on('pointerout', () => { this.touchControls.left = false; });
        
        const rightZone = this.add.zone(width * 3 / 4, height - 100, width / 2, 200);
        rightZone.setScrollFactor(0);
        rightZone.setInteractive();
        rightZone.on('pointerdown', () => { this.touchControls.right = true; });
        rightZone.on('pointerup', () => { this.touchControls.right = false; });
        rightZone.on('pointerout', () => { this.touchControls.right = false; });
        
        const accelerateZone = this.add.zone(width / 2, height / 2 - 100, width, height / 2);
        accelerateZone.setScrollFactor(0);
        accelerateZone.setInteractive();
        accelerateZone.on('pointerdown', () => { this.touchControls.up = true; });
        accelerateZone.on('pointerup', () => { this.touchControls.up = false; });
        accelerateZone.on('pointerout', () => { this.touchControls.up = false; });
        
        const brakeZone = this.add.zone(width / 2, height - 50, width, 100);
        brakeZone.setScrollFactor(0);
        brakeZone.setInteractive();
        brakeZone.on('pointerdown', () => { this.touchControls.down = true; });
        brakeZone.on('pointerup', () => { this.touchControls.down = false; });
        brakeZone.on('pointerout', () => { this.touchControls.down = false; });
        
        // Initialize touch controls state
        this.touchControls = {
            up: false,
            down: false,
            left: false,
            right: false
        };
    }
    
    startCountdown() {
        // Create countdown text
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;
        
        this.countdownText = this.add.text(width / 2, height / 2, '3', {
            fontFamily: 'Arial',
            fontSize: '120px',
            fontStyle: 'bold',
            fill: '#ffffff',
            stroke: '#000000',
            strokeThickness: 8
        }).setOrigin(0.5);
        this.countdownText.setScrollFactor(0);
        
        // Countdown sequence
        this.time.delayedCall(1000, () => {
            this.countdownText.setText('2');
            
            this.time.delayedCall(1000, () => {
                this.countdownText.setText('1');
                
                this.time.delayedCall(1000, () => {
                    this.countdownText.setText('GO!');
                    
                    // Start the race
                    this.gameStarted = true;
                    this.raceStartTime = this.time.now;
                    
                    // Remove countdown text after a short delay
                    this.time.delayedCall(1000, () => {
                        this.countdownText.destroy();
                    });
                });
            });
        });
    }
    
    handleCollision(playerSprite, obstacle) {
        // Reduce player speed on collision
        this.player.speed *= 0.5;
        
        // Play crash sound if enabled
        if (GameSettings.soundEnabled && !this.crashSoundPlaying) {
            try {
                this.sound.play('crash_sound');
                this.crashSoundPlaying = true;
                
                // Reset flag after a short delay to prevent sound spam
                this.time.delayedCall(500, () => {
                    this.crashSoundPlaying = false;
                });
            } catch (error) {
                console.warn('Could not play crash sound:', error);
                this.crashSoundPlaying = false;
            }
        }
    }
    
    handleAICollision(aiSprite, obstacle) {
        // Reduce AI speed on collision
        this.aiOpponent.speed *= 0.5;
    }
    
    handleCarCollision(playerSprite, aiSprite) {
        // Reduce both cars' speed on collision
        this.player.speed *= 0.7;
        this.aiOpponent.speed *= 0.7;
        
        // Play crash sound if enabled
        if (GameSettings.soundEnabled && !this.crashSoundPlaying) {
            try {
                this.sound.play('crash_sound');
                this.crashSoundPlaying = true;
            } catch (error) {
                console.warn('Could not play crash sound:', error);
                this.crashSoundPlaying = false;
            }
            
            // Reset flag after a short delay to prevent sound spam
            this.time.delayedCall(500, () => {
                this.crashSoundPlaying = false;
            });
        }
    }
    
    handleCheckpoint(playerSprite, checkpoint) {
        // Check if this is the next checkpoint in sequence
        const checkpointIndex = this.checkpoints.indexOf(checkpoint);
        
        if (checkpointIndex === this.nextCheckpoint) {
            // Move to next checkpoint
            this.nextCheckpoint = (this.nextCheckpoint + 1) % this.checkpoints.length;
        }
    }
    
    handleFinishLine(playerSprite, finishLine) {
        // Only count if player has passed through all checkpoints
        if (this.nextCheckpoint === 0) {
            if (this.currentLap === 0) {
                // First lap starting
                this.currentLap = 1;
                this.lapText.setText(`Lap: ${this.currentLap}/${this.maxLaps}`);
            } else {
                // Lap completed
                const lapTime = this.time.now - this.raceStartTime - this.lapTimes.reduce((sum, time) => sum + time, 0);
                this.lapTimes.push(lapTime);
                
                this.currentLap++;
                this.lapText.setText(`Lap: ${this.currentLap}/${this.maxLaps}`);
                
                // Check if race is finished
                if (this.currentLap > this.maxLaps) {
                    this.finishRace();
                }
            }
        }
    }
    
    finishRace() {
        if (!this.gameFinished) {
            this.gameFinished = true;
            
            // Calculate total race time
            const totalTime = this.time.now - this.raceStartTime;
            
            // Check if this is a new best time
            const isNewBestTime = GameSettings.updateBestTime(GameSettings.selectedTrack, totalTime);
            
            // Play finish sound if enabled
            if (GameSettings.soundEnabled) {
                try {
                    this.sound.play('finish_sound');
                } catch (error) {
                    console.warn('Could not play finish sound:', error);
                }
            }
            
            // Stop engine sound
            if (this.engineSound) {
                this.engineSound.stop();
            }
            
            // Stop race music
            if (this.raceMusic) {
                this.raceMusic.stop();
            }
            
            // Transition to result scene after a short delay
            this.time.delayedCall(2000, () => {
                this.scene.start('ResultScene', {
                    totalTime: totalTime,
                    lapTimes: this.lapTimes,
                    isNewBestTime: isNewBestTime,
                    position: this.determinePosition()
                });
            });
        }
    }
    
    determinePosition() {
        // Simplified position determination
        // In a real game, this would be more sophisticated
        // For now, player always wins (position 1)
        return 1;
    }
    
    update(time, delta) {
        if (!this.gameStarted || this.gameFinished) {
            return;
        }
        
        // Update current time
        this.currentTime = time - this.raceStartTime;
        this.timerText.setText(`Time: ${this.formatTime(this.currentTime)}`);
        
        // Update player car
        const controls = this.sys.game.device.input.touch ? this.touchControls : this.cursors;
        this.player.update(delta, controls);
        
        // Update speed display
        const speedKmh = Math.round(this.player.speed * 3.6); // Convert to km/h
        this.speedText.setText(`Speed: ${speedKmh} km/h`);
        
        // Update engine sound volume based on speed
        if (this.engineSound && GameSettings.soundEnabled) {
            const normalizedSpeed = Phaser.Math.Clamp(this.player.speed / this.player.maxSpeed, 0, 1);
            this.engineSound.setVolume(0.2 + normalizedSpeed * 0.5);
        }
        
        // Update AI opponent
        this.aiOpponent.update(delta, this.checkpoints);
        
        // Update position indicator
        this.positionText.setText(`Position: ${this.determinePosition()}/2`);
        
        // Check if player has gone off track
        this.checkOffTrack();
    }
    
    checkOffTrack() {
        // In a real game, we would check if the player is on the track using a track mask
        // For simplicity, we'll just use a basic boundary check
        const x = this.player.sprite.x;
        const y = this.player.sprite.y;
        
        // Check if player is outside the track bounds
        if (x < 0 || x > this.track.width || y < 0 || y > this.track.height) {
            // Reset player to last checkpoint or starting position
            this.resetPlayerPosition();
        }
    }
    
    resetPlayerPosition() {
        // Reset to the last checkpoint or starting position
        // For simplicity, we'll just reset to the starting position
        this.player.sprite.x = 200;
        this.player.sprite.y = 200;
        this.player.sprite.angle = 0;
        this.player.speed = 0;
        
        // Play crash sound if enabled
        if (GameSettings.soundEnabled && !this.crashSoundPlaying) {
            this.sound.play('crash_sound');
            this.crashSoundPlaying = true;
            
            // Reset flag after a short delay
            this.time.delayedCall(500, () => {
                this.crashSoundPlaying = false;
            });
        }
    }
    
    formatTime(ms) {
        const totalSeconds = Math.floor(ms / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        const milliseconds = Math.floor((ms % 1000) / 10);
        
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}:${milliseconds.toString().padStart(2, '0')}`;
    }
}