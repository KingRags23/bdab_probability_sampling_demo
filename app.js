class MarbleBagDemo {
    constructor() {
        this.colors = ['red', 'blue', 'green', 'yellow'];
        this.initialCounts = { red: 5, blue: 5, green: 3, yellow: 2 };
        this.currentCounts = { ...this.initialCounts };
        this.drawnMarbles = [];
        this.withReplacement = true;
        
        this.init();
    }

    init() {
        this.setupSliders();
        this.setupSamplingOptions();
        this.setupNavigation();
        this.setupButtons();
    }

    setupSliders() {
        const sliders = document.querySelectorAll('.marble-slider');
        
        sliders.forEach(sliderContainer => {
            const color = sliderContainer.dataset.color;
            const slider = sliderContainer.querySelector('.slider');
            const countDisplay = sliderContainer.querySelector('.count-display');
            
            slider.value = this.initialCounts[color];
            countDisplay.textContent = this.initialCounts[color];
            
            slider.addEventListener('input', (e) => {
                const value = parseInt(e.target.value);
                countDisplay.textContent = value;
                this.initialCounts[color] = value;
                this.updateTotalCount();
            });
        });
        
        this.updateTotalCount();
    }

    updateTotalCount() {
        const total = Object.values(this.initialCounts).reduce((a, b) => a + b, 0);
        document.getElementById('total-count').textContent = total;
    }

    setupSamplingOptions() {
        const radios = document.querySelectorAll('input[name="sampling"]');
        
        radios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.withReplacement = e.target.value === 'with';
            });
        });
    }

    setupNavigation() {
        const startBtn = document.getElementById('start-btn');
        const backBtn = document.getElementById('back-btn');
        
        startBtn.addEventListener('click', () => this.startSampling());
        backBtn.addEventListener('click', () => this.goBack());
    }

    startSampling() {
        const total = Object.values(this.initialCounts).reduce((a, b) => a + b, 0);
        if (total === 0) {
            alert('Please add at least one marble to the bag!');
            return;
        }
        
        this.currentCounts = { ...this.initialCounts };
        this.drawnMarbles = [];
        
        document.getElementById('setup-screen').classList.remove('active');
        document.getElementById('sampling-screen').classList.add('active');
        
        const modeDisplay = document.getElementById('sampling-mode-display');
        modeDisplay.textContent = this.withReplacement ? 'With Replacement' : 'Without Replacement';
        
        this.renderBag();
        this.renderDrawnMarbles();
        this.updateProbabilities();
    }

    goBack() {
        document.getElementById('sampling-screen').classList.remove('active');
        document.getElementById('setup-screen').classList.add('active');
    }

    setupButtons() {
        const drawBtn = document.getElementById('draw-btn');
        const resetBtn = document.getElementById('reset-btn');
        
        drawBtn.addEventListener('click', () => this.drawMarble());
        resetBtn.addEventListener('click', () => this.resetBag());
    }

    getTotalMarbles() {
        return Object.values(this.currentCounts).reduce((a, b) => a + b, 0);
    }

    renderBag() {
        const bag = document.getElementById('marble-bag');
        bag.innerHTML = '';
        
        this.colors.forEach(color => {
            for (let i = 0; i < this.currentCounts[color]; i++) {
                const marble = document.createElement('div');
                marble.className = `marble ${color}`;
                marble.dataset.color = color;
                marble.style.animationDelay = `${Math.random() * 0.3}s`;
                bag.appendChild(marble);
            }
        });
        
        document.getElementById('remaining-count').textContent = this.getTotalMarbles();
        this.updateDrawButton();
    }

    drawMarble() {
        const total = this.getTotalMarbles();
        if (total === 0) return;
        
        const marbles = [];
        this.colors.forEach(color => {
            for (let i = 0; i < this.currentCounts[color]; i++) {
                marbles.push(color);
            }
        });
        
        const randomIndex = Math.floor(Math.random() * marbles.length);
        const drawnColor = marbles[randomIndex];
        
        this.animateDrawing(drawnColor);
        
        this.drawnMarbles.push(drawnColor);
        
        if (!this.withReplacement) {
            this.currentCounts[drawnColor]--;
        }
        
        setTimeout(() => {
            this.renderBag();
            this.renderDrawnMarbles();
            this.updateProbabilities();
        }, 250);
    }

    animateDrawing(color) {
        const bag = document.getElementById('marble-bag');
        const marbles = bag.querySelectorAll(`.marble.${color}`);
        
        if (marbles.length > 0) {
            const marble = marbles[marbles.length - 1];
            marble.classList.add('drawing');
        }
    }

    renderDrawnMarbles() {
        const container = document.getElementById('drawn-container');
        container.innerHTML = '';
        
        if (this.drawnMarbles.length === 0) {
            container.innerHTML = '<p class="empty-message">Click "Draw a Marble" to start!</p>';
        } else {
            this.drawnMarbles.forEach((color, index) => {
                const marble = document.createElement('div');
                marble.className = `marble ${color}`;
                if (index === this.drawnMarbles.length - 1) {
                    marble.style.animation = 'popIn 0.3s ease-out';
                } else {
                    marble.style.animation = 'none';
                }
                container.appendChild(marble);
            });
        }
        
        document.getElementById('draw-count-badge').textContent = this.drawnMarbles.length;
        document.getElementById('total-draws').textContent = this.drawnMarbles.length;
    }

    updateProbabilities() {
        this.renderCurrentProbabilities();
        this.renderObservedFrequencies();
    }

    renderCurrentProbabilities() {
        const container = document.getElementById('current-probabilities');
        container.innerHTML = '';
        
        const total = this.getTotalMarbles();
        
        this.colors.forEach(color => {
            const count = this.currentCounts[color];
            const probability = total > 0 ? count / total : 0;
            const percentage = (probability * 100).toFixed(1);
            
            const barContainer = document.createElement('div');
            barContainer.className = 'prob-bar-container';
            barContainer.innerHTML = `
                <div class="marble-icon ${color}"></div>
                <div class="prob-bar-wrapper">
                    <div class="prob-bar ${color}" style="width: ${percentage}%"></div>
                </div>
                <span class="prob-fraction">${count}/${total}</span>
                <span class="prob-value">${percentage}%</span>
            `;
            
            container.appendChild(barContainer);
        });
    }

    renderObservedFrequencies() {
        const container = document.getElementById('observed-frequencies');
        container.innerHTML = '';
        
        const totalDraws = this.drawnMarbles.length;
        
        const counts = {};
        this.colors.forEach(color => counts[color] = 0);
        this.drawnMarbles.forEach(color => counts[color]++);
        
        this.colors.forEach(color => {
            const count = counts[color];
            const frequency = totalDraws > 0 ? count / totalDraws : 0;
            const percentage = (frequency * 100).toFixed(1);
            
            const barContainer = document.createElement('div');
            barContainer.className = 'prob-bar-container';
            barContainer.innerHTML = `
                <div class="marble-icon ${color}"></div>
                <div class="prob-bar-wrapper">
                    <div class="prob-bar ${color}" style="width: ${percentage}%"></div>
                </div>
                <span class="prob-fraction">${count}/${totalDraws || 0}</span>
                <span class="prob-value">${percentage}%</span>
            `;
            
            container.appendChild(barContainer);
        });
    }

    updateDrawButton() {
        const drawBtn = document.getElementById('draw-btn');
        const total = this.getTotalMarbles();
        
        if (total === 0 && !this.withReplacement) {
            drawBtn.disabled = true;
            drawBtn.textContent = 'Bag Empty!';
        } else {
            drawBtn.disabled = false;
            drawBtn.textContent = 'Draw a Marble!';
        }
    }

    resetBag() {
        this.currentCounts = { ...this.initialCounts };
        this.drawnMarbles = [];
        this.renderBag();
        this.renderDrawnMarbles();
        this.updateProbabilities();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new MarbleBagDemo();
});
