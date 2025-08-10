class AIOpponent {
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
        this.maxSpeed = carData.speed || 280;
        this.acceleration = carData.acceleration || 450;
        this.handling = carData.handling || 0.05;
        
        // Current state
        this.speed = 0;
        
        // AI properties
        this.targetCheckpoint = 0;
        this.stuckTime = 0;
        this.lastPosition = { x, y };
        
        // Collision body adjustment
        this.sprite.body.setSize(this.sprite.width * 0.8, this.sprite.height * 0.8);
    }
    
    update(delta, checkpoints) {
        // Check if AI is stuck
        this.checkIfStuck(delta);
        
        // Get target checkpoint
        const targetCheckpoint = checkpoints[this.targetCheckpoint];
        
        if (targetCheckpoint) {
            // Calculate direction to target
            this.moveTowardsCheckpoint(targetCheckpoint, delta);
        }
        
        // Apply physics
        this.applyPhysics(delta);
        
        // Update last position
        this.lastPosition = { x: this.sprite.x, y: this.sprite.y };
    }
    
    moveTowardsCheckpoint(checkpoint, delta) {
        // Calculate angle to checkpoint
        const dx = checkpoint.x - this.sprite.x;
        const dy = checkpoint.y - this.sprite.y;
        const targetAngle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
        
        // Calculate angle difference
        let angleDiff = Phaser.Math.Angle.WrapDegrees(targetAngle - this.sprite.angle);
        
        // Turn towards checkpoint
        if (angleDiff > 5) {
            this.turnRight(delta);
        } else if (angleDiff < -5) {
            this.turnLeft(delta);
        }
        
        // Accelerate if pointing roughly towards checkpoint
        if (Math.abs(angleDiff) < 45) {
            this.accelerate(delta);
        } else {
            // Brake if pointing away from checkpoint
            this.brake(delta);
        }
        
        // Check if reached checkpoint
        const distance = Phaser.Math.Distance.Between(
            this.sprite.x, this.sprite.y,
            checkpoint.x, checkpoint.y
        );
        
        if (distance < 50) {
            // Move to next checkpoint
            this.targetCheckpoint = (this.targetCheckpoint + 1) % this.scene.checkpoints.length;
        }
    }
    
    checkIfStuck(delta) {
        // Calculate distance moved since last update
        const distance = Phaser.Math.Distance.Between(
            this.sprite.x, this.sprite.y,
            this.lastPosition.x, this.lastPosition.y
        );
        
        // If barely moving, increment stuck time
        if (distance < 1 && Math.abs(this.speed) > 10) {
            this.stuckTime += delta;
            
            // If stuck for more than 2 seconds, try to get unstuck
            if (this.stuckTime > 2000) {
                this.getUnstuck(delta);
            }
        } else {
            // Reset stuck time if moving
            this.stuckTime = 0;
        }
    }
    
    getUnstuck(delta) {
        // Reverse direction briefly
        this.speed = -this.maxSpeed / 2;
        
        // Turn randomly
        if (Math.random() > 0.5) {
            this.sprite.angle += 5;
        } else {
            this.sprite.angle -= 5;
        }
        
        // Reset stuck time
        this.stuckTime = 0;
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
        
        // Apply natural deceleration if speed is very low
        if (Math.abs(this.speed) < 5) {
            this.speed = 0;
        }
    }
}