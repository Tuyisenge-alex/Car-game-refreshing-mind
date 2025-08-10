class Timer {
    constructor(scene) {
        this.scene = scene;
        this.startTime = 0;
        this.running = false;
        this.elapsed = 0;
    }
    
    start() {
        this.startTime = this.scene.time.now;
        this.running = true;
        this.elapsed = 0;
    }
    
    stop() {
        if (this.running) {
            this.elapsed = this.scene.time.now - this.startTime;
            this.running = false;
        }
        return this.elapsed;
    }
    
    pause() {
        if (this.running) {
            this.elapsed = this.scene.time.now - this.startTime;
            this.running = false;
        }
    }
    
    resume() {
        if (!this.running) {
            this.startTime = this.scene.time.now - this.elapsed;
            this.running = true;
        }
    }
    
    reset() {
        this.elapsed = 0;
        this.running = false;
    }
    
    getElapsed() {
        if (this.running) {
            return this.scene.time.now - this.startTime;
        } else {
            return this.elapsed;
        }
    }
    
    getFormattedTime() {
        const ms = this.getElapsed();
        const totalSeconds = Math.floor(ms / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        const milliseconds = Math.floor((ms % 1000) / 10);
        
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}:${milliseconds.toString().padStart(2, '0')}`;
    }
}