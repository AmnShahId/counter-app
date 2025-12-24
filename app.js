// Get DOM elements
const counterDisplay = document.getElementById('count');
const statusText = document.getElementById('statusText');
const decreaseBtn = document.getElementById('decreaseBtn');
const resetBtn = document.getElementById('resetBtn');
const increaseBtn = document.getElementById('increaseBtn');

// Initialize counter value
let counter = 0;

// Function to update the display and animations
function updateDisplay() {
    counterDisplay.textContent = counter;
    
    // Remove existing classes
    counterDisplay.classList.remove('positive', 'negative');
    
    // Update based on counter value
    if (counter < 0) {
        counterDisplay.classList.add('negative');
        statusText.textContent = 'Going down! 📉';
        statusText.style.color = '#ff6b6b';
    } else if (counter > 0) {
        counterDisplay.classList.add('positive');
        statusText.textContent = 'On the rise! 📈';
        statusText.style.color = '#1de9b6';
    } else {
        statusText.textContent = 'Back to zero! 🎯';
        statusText.style.color = '#1de9b6';
    }

    // Special milestone messages
    if (counter === 10) {
        statusText.textContent = 'Double digits! 🎉';
        statusText.style.color = '#f2c94c';
    }
    if (counter === 50) {
        statusText.textContent = 'Halfway to 100! 🔥';
        statusText.style.color = '#ff6b6b';
    }
    if (counter === 100) {
        statusText.textContent = 'Century! 💯';
        statusText.style.color = '#1de9b6';
    }
    if (counter === -10) {
        statusText.textContent = 'Deep in the negatives! ⚠️';
        statusText.style.color = '#ff6b6b';
    }
}

// Event Listeners
decreaseBtn.addEventListener('click', () => {
    counter--;
    updateDisplay();
});

resetBtn.addEventListener('click', () => {
    counter = 0;
    updateDisplay();
});

increaseBtn.addEventListener('click', () => {
    counter++;
    updateDisplay();
});