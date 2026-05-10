// Generate frames
const framesContainer = document.getElementById('frames');
for (let i = 1; i <= 10; i++) {
    const frameDiv = document.createElement('div');
    frameDiv.className = 'frame';
    frameDiv.innerHTML = `
        <label>Frame ${i}:</label>
        <input type="number" min="0" max="30" id="frame${i}" placeholder="0">
    `;
    framesContainer.appendChild(frameDiv);
}

// Calculate total score
document.getElementById('calculate').addEventListener('click', () => {
    let total = 0;
    for (let i = 1; i <= 10; i++) {
        const score = parseInt(document.getElementById(`frame${i}`).value) || 0;
        total += score;
    }
    document.getElementById('total-score').textContent = `Total Score: ${total}`;
});