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
        this.setupButtons();
        this.renderBag();
        this.updateProbabilities();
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
                this.resetBag();
            });
        });
    }

    setupSamplingOptions() {
        const radios = document.querySelectorAll('input[name="sampling"]');
        
        radios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.withReplacement = e.target.value === 'with';
                this.resetBag();
            });
        });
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

    getInitialTotal() {
        return Object.values(this.initialCounts).reduce((a, b) => a + b, 0);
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
        
        document.getElementById('total-count').textContent = this.getInitialTotal();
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
        }, 300);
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
            return;
        }
        
        this.drawnMarbles.forEach((color, index) => {
            const marble = document.createElement('div');
            marble.className = `marble ${color}`;
            marble.style.animationDelay = `${index * 0.05}s`;
            container.appendChild(marble);
        });
        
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
            drawBtn.textContent = 'Bag is Empty!';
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
        document.getElementById('total-draws').textContent = '0';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new MarbleBagDemo();
});
