class Player {
    constructor(scene, x, y, spriteKey, carData) {
        this.scene = scene;
        
        // Create sprite
        this.sprite = scene.physics.add.sprite(x, y, spriteKey);
        this.sprite.setScale(0.5);
        this.sprite.setCollideWorldBounds(true);
        this.sprite.setBounce(0.2);
        this.sprite.setDamping(true);
        this.sprite.setDrag(0.95);
        this.sprite.setAngularDrag(0.9);
        
        // Car properties
        this.maxSpeed = carData.speed || 300;
        this.acceleration = carData.acceleration || 500;
        this.handling = carData.handling || 0.05;
        
        // Current state
        this.speed = 0;
        this.isAccelerating = false;
        this.isBraking = false;
        this.isTurningLeft = false;
        this.isTurningRight = false;
        
        // Collision body adjustment
        this.sprite.body.setSize(this.sprite.width * 0.8, this.sprite.height * 0.8);
    }
    
    update(delta, controls) {
        // Reset state
        this.isAccelerating = false;
        this.isBraking = false;
        this.isTurningLeft = false;
        this.isTurningRight = false;
        
        // Handle controls
        if (controls.up && controls.up.isDown) {
            this.accelerate(delta);
            this.isAccelerating = true;
        } else if (controls.up === true) { // Touch controls
            this.accelerate(delta);
            this.isAccelerating = true;
        }
        
        if (controls.down && controls.down.isDown) {
            this.brake(delta);
            this.isBraking = true;
        } else if (controls.down === true) { // Touch controls
            this.brake(delta);
            this.isBraking = true;
        }
        
        if (controls.left && controls.left.isDown) {
            this.turnLeft(delta);
            this.isTurningLeft = true;
        } else if (controls.left === true) { // Touch controls
            this.turnLeft(delta);
            this.isTurningLeft = true;
        }
        
        if (controls.right && controls.right.isDown) {
            this.turnRight(delta);
            this.isTurningRight = true;
        } else if (controls.right === true) { // Touch controls
            this.turnRight(delta);
            this.isTurningRight = true;
        }
        
        // Apply physics
        this.applyPhysics(delta);
    }
    
    accelerate(delta) {
        // Increase speed
        this.speed += (this.acceleration * delta) / 1000;
        
        // Cap at max speed
        if (this.speed > this.maxSpeed) {
            this.speed = this.maxSpeed;
        }
    }
    
    brake(delta) {
        // Decrease speed
        this.speed -= (this.acceleration * 1.5 * delta) / 1000;
        
        // Cap at negative max speed / 2 (for reverse)
        if (this.speed < -this.maxSpeed / 2) {
            this.speed = -this.maxSpeed / 2;
        }
    }
    
    turnLeft(delta) {
        // Only turn if moving
        if (Math.abs(this.speed) > 10) {
            // Turn rate depends on speed and handling
            const turnRate = this.handling * (Math.abs(this.speed) / this.maxSpeed);
            this.sprite.angle -= turnRate * delta;
        }
    }
    
    turnRight(delta) {
        // Only turn if moving
        if (Math.abs(this.speed) > 10) {
            // Turn rate depends on speed and handling
            const turnRate = this.handling * (Math.abs(this.speed) / this.maxSpeed);
            this.sprite.angle += turnRate * delta;
        }
    }
    
    applyPhysics(delta) {
        // Convert angle to radians
        const angleRad = Phaser.Math.DegToRad(this.sprite.angle - 90);
        
        // Calculate velocity components
        const velocityX = Math.cos(angleRad) * this.speed;
        const velocityY = Math.sin(angleRad) * this.speed;
        
        // Apply velocity
        this.sprite.setVelocity(velocityX, velocityY);
        
        // Apply natural deceleration if not accelerating or braking
        if (!this.isAccelerating && !this.isBraking) {
            this.speed *= 0.98;
            
            // Stop completely if speed is very low
            if (Math.abs(this.speed) < 5) {
                this.speed = 0;
            }
        }
    }
}