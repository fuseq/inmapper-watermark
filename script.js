// DOM Elements
const interactionBlocker = document.getElementById('interactionBlocker');
const licenseModal = document.getElementById('licenseModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const closeModalBtn = document.getElementById('closeModal');
const watermarkGrid = document.getElementById('watermarkGrid');

// Watermark Configuration
const WATERMARK_TEXT = 'License Expired';
const CELL_WIDTH = 320; // approximate cell width in pixels
const CELL_HEIGHT = 180; // approximate cell height in pixels

// Generate watermark grid dynamically
function generateWatermarkGrid() {
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;
    
    const cols = Math.ceil(screenWidth / CELL_WIDTH);
    const rows = Math.ceil(screenHeight / CELL_HEIGHT);
    
    // Set grid template
    watermarkGrid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    watermarkGrid.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
    
    // Clear existing cells
    watermarkGrid.innerHTML = '';
    
    // Create cells
    const totalCells = cols * rows;
    for (let i = 0; i < totalCells; i++) {
        const cell = document.createElement('div');
        cell.className = 'grid-cell';
        cell.innerHTML = `<span>${WATERMARK_TEXT}</span>`;
        watermarkGrid.appendChild(cell);
    }
}

// Initialize watermark grid
generateWatermarkGrid();

// Regenerate on resize (debounced)
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(generateWatermarkGrid, 150);
});

// Show modal when user clicks/taps on the blocker
interactionBlocker.addEventListener('click', () => {
    showModal();
});

// Close modal
closeModalBtn.addEventListener('click', () => {
    hideModal();
});

// Close modal when clicking backdrop
modalBackdrop.addEventListener('click', () => {
    hideModal();
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && licenseModal.classList.contains('active')) {
        hideModal();
    }
});

// Show Modal Function
function showModal() {
    licenseModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Hide Modal Function
function hideModal() {
    licenseModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Prevent any touch/scroll events from reaching the iframe
document.addEventListener('touchmove', (e) => {
    if (e.target.closest('.modal-container')) return;
    e.preventDefault();
}, { passive: false });

