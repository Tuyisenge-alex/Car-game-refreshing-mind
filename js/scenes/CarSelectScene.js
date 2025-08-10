class CarSelectScene extends Phaser.Scene {
    constructor() {
        super({ key: 'CarSelectScene' });
    }

    create() {
        // Fade in effect
        this.cameras.main.fadeIn(500);
        
        // Background color
        this.cameras.main.setBackgroundColor('#1a3a2e');
        
        // Get screen dimensions
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;
        
        // Add scene title
        this.add.text(width / 2, 50, 'Select Your Car', {
            fontFamily: 'Arial',
            fontSize: '36px',
            fontStyle: 'bold',
            fill: '#ffffff',
            stroke: '#000000',
            strokeThickness: 4
        }).setOrigin(0.5);
        
        // Car data
        this.cars = [
            { id: 0, name: 'Speedster', image: 'car1', speed: 8, acceleration: 7, handling: 6 },
            { id: 1, name: 'Drifter', image: 'car2', speed: 6, acceleration: 6, handling: 9 },
            { id: 2, name: 'Racer', image: 'car3', speed: 9, acceleration: 8, handling: 5 }
        ];
        
        // Create car selection area
        this.createCarSelection(width, height);
        
        // Create navigation buttons
        this.createButton(width / 4, height - 80, 'Back', () => {
            this.scene.start('MenuScene');
        });
        
        this.createButton(width * 3 / 4, height - 80, 'Next', () => {
            // Save selected car
            GameSettings.selectedCar = this.selectedCarIndex;
            GameSettings.saveSettings();
            
            // Go to track selection
            this.scene.start('TrackSelectScene');
        });
    }
    
    createCarSelection(width, height) {
        // Default selected car (from settings)
        this.selectedCarIndex = GameSettings.selectedCar;
        
        // Create car display area
        const carY = height / 2 - 50;
        const spacing = width / 4;
        
        // Create car selection items
        this.carItems = [];
        
        for (let i = 0; i < this.cars.length; i++) {
            const car = this.cars[i];
            const x = spacing + i * spacing;
            
            // Car container
            const container = this.add.container(x, carY);
            
            // Car image
            const carImage = this.add.image(0, 0, car.image);
            carImage.setScale(0.8);
            
            // Car name
            const nameText = this.add.text(0, 80, car.name, {
                fontFamily: 'Arial',
                fontSize: '24px',
                fill: '#ffffff',
                stroke: '#000000',
                strokeThickness: 3
            }).setOrigin(0.5);
            
            // Car stats
            const statsY = 120;
            const statsSpacing = 25;
            
            const speedText = this.add.text(0, statsY, `Speed: ${car.speed}/10`, {
                fontFamily: 'Arial',
                fontSize: '16px',
                fill: '#ffffff'
            }).setOrigin(0.5);
            
            const accelText = this.add.text(0, statsY + statsSpacing, `Acceleration: ${car.acceleration}/10`, {
                fontFamily: 'Arial',
                fontSize: '16px',
                fill: '#ffffff'
            }).setOrigin(0.5);
            
            const handlingText = this.add.text(0, statsY + statsSpacing * 2, `Handling: ${car.handling}/10`, {
                fontFamily: 'Arial',
                fontSize: '16px',
                fill: '#ffffff'
            }).setOrigin(0.5);
            
            // Add elements to container
            container.add([carImage, nameText, speedText, accelText, handlingText]);
            
            // Selection indicator
            const selectionBox = this.add.graphics();
            this.updateSelectionBox(selectionBox, i === this.selectedCarIndex);
            container.add(selectionBox);
            
            // Make container interactive
            container.setInteractive(new Phaser.Geom.Rectangle(-100, -100, 200, 250), Phaser.Geom.Rectangle.Contains);
            
            container.on('pointerdown', () => {
                this.selectCar(i);
            });
            
            // Store reference
            this.carItems.push({
                container,
                selectionBox
            });
        }
        
        // Initial selection
        this.selectCar(this.selectedCarIndex);
    }
    
    selectCar(index) {
        // Update selection
        this.selectedCarIndex = index;
        
        // Update visuals
        for (let i = 0; i < this.carItems.length; i++) {
            this.updateSelectionBox(this.carItems[i].selectionBox, i === index);
        }
    }
    
    updateSelectionBox(graphics, selected) {
        graphics.clear();
        
        if (selected) {
            graphics.lineStyle(4, 0xffcc00, 1);
            graphics.strokeRect(-100, -70, 200, 220);
            graphics.fillStyle(0xffcc00, 0.2);
            graphics.fillRect(-100, -70, 200, 220);
        }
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