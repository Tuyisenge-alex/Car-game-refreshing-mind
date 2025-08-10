// Game configuration
const config = {
    type: Phaser.CANVAS,
    width: 1024,
    height: 768,
    canvas: document.getElementById('game-canvas'),
    parent: 'game-container',
    renderType: Phaser.CANVAS,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    backgroundColor: '#1a1a2e',
    scene: [
        BootScene,
        MenuScene,
        CarSelectScene,
        TrackSelectScene,
        GameScene,
        ResultScene
    ]
};

// Wait for the DOM to be fully loaded before creating the game instance
document.addEventListener('DOMContentLoaded', function() {
    // Create the game instance
    const game = new Phaser.Game(config);
    
    // Make game accessible globally
    window.game = game;
});

// Global game settings
const GameSettings = {
    selectedCar: 0,  // Default car selection
    selectedTrack: 0,  // Default track selection
    lapCount: 3,  // Number of laps to complete
    bestTimes: [],  // Array to store best times
    soundEnabled: true,  // Sound toggle
    musicEnabled: true,  // Music toggle
    difficulty: 'medium',  // Game difficulty
    
    // Save settings to local storage
    saveSettings: function() {
        if (typeof(Storage) !== "undefined") {
            localStorage.setItem('speedrush_settings', JSON.stringify({
                selectedCar: this.selectedCar,
                selectedTrack: this.selectedTrack,
                bestTimes: this.bestTimes,
                soundEnabled: this.soundEnabled,
                musicEnabled: this.musicEnabled,
                difficulty: this.difficulty
            }));
        }
    },
    
    // Load settings from local storage
    loadSettings: function() {
        if (typeof(Storage) !== "undefined") {
            const savedSettings = localStorage.getItem('speedrush_settings');
            if (savedSettings) {
                const settings = JSON.parse(savedSettings);
                this.selectedCar = settings.selectedCar;
                this.selectedTrack = settings.selectedTrack;
                this.bestTimes = settings.bestTimes;
                this.soundEnabled = settings.soundEnabled;
                this.musicEnabled = settings.musicEnabled;
                this.difficulty = settings.difficulty;
            }
        }
    },
    
    // Update best time for a track
    updateBestTime: function(trackId, time) {
        if (!this.bestTimes[trackId] || time < this.bestTimes[trackId]) {
            this.bestTimes[trackId] = time;
            this.saveSettings();
            return true; // New best time
        }
        return false; // Not a new best time
    }
};

// Load settings when the game starts
GameSettings.loadSettings();

// Handle responsive resizing
window.addEventListener('resize', function() {
    if (window.game) {
        const container = document.getElementById('game-container');
        const containerWidth = container.clientWidth;
        const containerHeight = container.clientHeight;
        
        // Maintain aspect ratio
        const aspectRatio = config.width / config.height;
        let newWidth = containerWidth;
        let newHeight = containerWidth / aspectRatio;
        
        if (newHeight > containerHeight) {
            newHeight = containerHeight;
            newWidth = containerHeight * aspectRatio;
        }
        
        window.game.scale.resize(newWidth, newHeight);
        window.game.scale.refresh();
    }
});