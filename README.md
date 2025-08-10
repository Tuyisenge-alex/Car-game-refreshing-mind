# SpeedRush: Car Racing Challenge

A simple 2D car racing game built with Phaser.js where players race against AI opponents on various tracks.

## Game Features

- Single-player racing mode
- Lap timer and race result display
- AI opponent car
- Arrow key or touch controls
- 3 car options with different handling characteristics
- 2 race tracks with varying difficulty
- Collision detection with obstacles and boundaries
- Local storage for saving best times and settings

## How to Play

1. Open `index.html` in a web browser
2. Select your car from the available options
3. Choose a track to race on
4. Complete 3 laps as quickly as possible
5. Try to beat your best time!

## Controls

- **Arrow Up / Touch Top Half**: Accelerate
- **Arrow Down / Touch Bottom**: Brake/Reverse
- **Arrow Left / Touch Left Side**: Turn Left
- **Arrow Right / Touch Right Side**: Turn Right

## Game Mechanics

- **Win Condition**: Finish 3 laps in the shortest time
- **Fail Condition**: Drive off-road or crash multiple times
- **Scoring**: Best lap time and total race time are recorded

## Technical Details

- Built with Phaser.js 3.55.2
- Uses HTML5 Canvas for rendering
- Responsive design for different screen sizes
- Local storage for saving game progress

## Project Structure

```
├── index.html              # Main HTML file
├── css/
│   └── style.css          # Game styles
├── js/
│   ├── main.js            # Game initialization
│   ├── scenes/            # Game scenes
│   │   ├── BootScene.js   # Asset loading
│   │   ├── MenuScene.js   # Main menu
│   │   ├── CarSelectScene.js  # Car selection
│   │   ├── TrackSelectScene.js  # Track selection
│   │   ├── GameScene.js   # Main gameplay
│   │   └── ResultScene.js # Race results
│   ├── entities/          # Game entities
│   │   ├── Player.js      # Player car
│   │   └── AIOpponent.js  # AI opponent
│   └── utils/             # Utilities
│       └── Timer.js       # Timer functionality
└── assets/               # Game assets
    ├── images/           # Images
    │   ├── cars/         # Car sprites
    │   ├── tracks/       # Track layouts
    │   ├── ui/           # UI elements
    │   └── obstacles/    # Obstacle sprites
    └── audio/            # Sound effects and music
```

## Future Enhancements

- Leaderboard system
- Multiplayer mode
- Additional tracks and cars
- Car upgrades (speed, control)
- Countdown start animation

## Credits

Created as a demo racing game project using Phaser.js.