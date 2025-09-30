// Game Configuration
const CONFIG = {
    gridSize: 20,
    canvasSize: 600,
    initialSpeed: 150,
    speedIncrease: 5,
    minSpeed: 50
};

// Game Settings
let settings = {
    controlScheme: 'arrows',
    theme: 'default',
    speed: 'normal'
};

// Game State
let canvas, ctx;
let snake, food, score, highScore, gameLoop, gameState;
let direction, nextDirection;
let touchStartX, touchStartY;

// Initialize game
function init() {
    canvas = document.getElementById('gameCanvas');
    ctx = canvas.getContext('2d');
    
    // Set canvas size based on screen
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);
    
    // Load settings and high score
    loadSettings();
    highScore = localStorage.getItem('snakeHighScore') || 0;
    document.getElementById('highScore').textContent = highScore;
    
    // Event listeners
    document.addEventListener('keydown', handleKeyPress);
    document.getElementById('startBtn').addEventListener('click', startGame);
    document.getElementById('restartBtn').addEventListener('click', restartGame);
    document.getElementById('settingsBtn').addEventListener('click', openSettings);
    document.getElementById('closeSettingsBtn').addEventListener('click', closeSettings);
    
    // Settings listeners
    setupSettingsListeners();
    
    // Mobile controls
    setupMobileControls();
    setupTouchControls();
    
    gameState = 'start';
}

function loadSettings() {
    const savedSettings = localStorage.getItem('snakeSettings');
    if (savedSettings) {
        settings = JSON.parse(savedSettings);
        applySettings();
    }
}

function saveSettings() {
    localStorage.setItem('snakeSettings', JSON.stringify(settings));
}

function setupSettingsListeners() {
    // Control scheme
    document.querySelectorAll('input[name="controls"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            settings.controlScheme = e.target.value;
        });
        if (radio.value === settings.controlScheme) {
            radio.checked = true;
        }
    });
    
    // Theme
    document.querySelectorAll('input[name="theme"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            settings.theme = e.target.value;
            applyTheme(e.target.value);
        });
        if (radio.value === settings.theme) {
            radio.checked = true;
        }
    });
    
    // Speed
    document.querySelectorAll('input[name="speed"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            settings.speed = e.target.value;
        });
        if (radio.value === settings.speed) {
            radio.checked = true;
        }
    });
}

function applySettings() {
    applyTheme(settings.theme);
}

function applyTheme(theme) {
    const themes = {
        default: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        ocean: 'linear-gradient(135deg, #2E3192 0%, #1BFFFF 100%)',
        sunset: 'linear-gradient(135deg, #FF512F 0%, #F09819 100%)',
        forest: 'linear-gradient(135deg, #134E5E 0%, #71B280 100%)'
    };
    
    document.body.style.background = themes[theme] || themes.default;
}

function openSettings() {
    document.getElementById('settingsScreen').classList.remove('hidden');
}

function closeSettings() {
    document.getElementById('settingsScreen').classList.add('hidden');
    saveSettings();
}

function getSpeed() {
    const speeds = {
        slow: 200,
        normal: 150,
        fast: 100
    };
    return speeds[settings.speed] || speeds.normal;
}

function setCanvasSize() {
    const maxSize = Math.min(window.innerWidth - 40, 600);
    const size = Math.floor(maxSize / CONFIG.gridSize) * CONFIG.gridSize;
    canvas.width = size;
    canvas.height = size;
    CONFIG.canvasSize = size;
}

function setupMobileControls() {
    const controlButtons = document.querySelectorAll('.control-btn');
    controlButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const dir = e.target.dataset.direction;
            handleDirectionChange(dir);
        });
    });
}

function setupTouchControls() {
    canvas.addEventListener('touchstart', handleTouchStart, false);
    canvas.addEventListener('touchmove', handleTouchMove, false);
}

function handleTouchStart(e) {
    const touch = e.touches[0];
    touchStartX = touch.clientX;
    touchStartY = touch.clientY;
    e.preventDefault();
}

function handleTouchMove(e) {
    if (!touchStartX || !touchStartY) return;
    
    const touch = e.touches[0];
    const deltaX = touch.clientX - touchStartX;
    const deltaY = touch.clientY - touchStartY;
    
    if (Math.abs(deltaX) > Math.abs(deltaY)) {
        // Horizontal swipe
        if (deltaX > 30) handleDirectionChange('right');
        else if (deltaX < -30) handleDirectionChange('left');
    } else {
        // Vertical swipe
        if (deltaY > 30) handleDirectionChange('down');
        else if (deltaY < -30) handleDirectionChange('up');
    }
    
    touchStartX = null;
    touchStartY = null;
    e.preventDefault();
}

function handleDirectionChange(dir) {
    if (gameState !== 'playing') return;
    
    switch(dir) {
        case 'up':
            if (direction.y === 0) nextDirection = {x: 0, y: -1};
            break;
        case 'down':
            if (direction.y === 0) nextDirection = {x: 0, y: 1};
            break;
        case 'left':
            if (direction.x === 0) nextDirection = {x: -1, y: 0};
            break;
        case 'right':
            if (direction.x === 0) nextDirection = {x: 1, y: 0};
            break;
    }
}

function handleKeyPress(e) {
    if (gameState !== 'playing') return;
    
    const key = e.key.toLowerCase();
    
    // Arrow keys
    if (settings.controlScheme === 'arrows') {
        switch(e.key) {
            case 'ArrowUp':
                if (direction.y === 0) nextDirection = {x: 0, y: -1};
                break;
            case 'ArrowDown':
                if (direction.y === 0) nextDirection = {x: 0, y: 1};
                break;
            case 'ArrowLeft':
                if (direction.x === 0) nextDirection = {x: -1, y: 0};
                break;
            case 'ArrowRight':
                if (direction.x === 0) nextDirection = {x: 1, y: 0};
                break;
        }
    }
    // WASD
    else if (settings.controlScheme === 'wasd') {
        switch(key) {
            case 'w':
                if (direction.y === 0) nextDirection = {x: 0, y: -1};
                break;
            case 's':
                if (direction.y === 0) nextDirection = {x: 0, y: 1};
                break;
            case 'a':
                if (direction.x === 0) nextDirection = {x: -1, y: 0};
                break;
            case 'd':
                if (direction.x === 0) nextDirection = {x: 1, y: 0};
                break;
        }
    }
    // ZQSD (French keyboard)
    else if (settings.controlScheme === 'zqsd') {
        switch(key) {
            case 'z':
                if (direction.y === 0) nextDirection = {x: 0, y: -1};
                break;
            case 's':
                if (direction.y === 0) nextDirection = {x: 0, y: 1};
                break;
            case 'q':
                if (direction.x === 0) nextDirection = {x: -1, y: 0};
                break;
            case 'd':
                if (direction.x === 0) nextDirection = {x: 1, y: 0};
                break;
        }
    }
    // IJKL
    else if (settings.controlScheme === 'ijkl') {
        switch(key) {
            case 'i':
                if (direction.y === 0) nextDirection = {x: 0, y: -1};
                break;
            case 'k':
                if (direction.y === 0) nextDirection = {x: 0, y: 1};
                break;
            case 'j':
                if (direction.x === 0) nextDirection = {x: -1, y: 0};
                break;
            case 'l':
                if (direction.x === 0) nextDirection = {x: 1, y: 0};
                break;
        }
    }
    // Numpad
    else if (settings.controlScheme === 'numpad') {
        switch(key) {
            case '8':
                if (direction.y === 0) nextDirection = {x: 0, y: -1};
                break;
            case '5':
                if (direction.y === 0) nextDirection = {x: 0, y: 1};
                break;
            case '4':
                if (direction.x === 0) nextDirection = {x: -1, y: 0};
                break;
            case '6':
                if (direction.x === 0) nextDirection = {x: 1, y: 0};
                break;
        }
    }
    
    e.preventDefault();
}

function startGame() {
    document.getElementById('startScreen').classList.add('hidden');
    resetGame();
    gameState = 'playing';
    gameLoop = setInterval(update, getSpeed());
}

function restartGame() {
    document.getElementById('gameOverScreen').classList.add('hidden');
    resetGame();
    gameState = 'playing';
    gameLoop = setInterval(update, getSpeed());
}

function resetGame() {
    const gridCount = CONFIG.canvasSize / CONFIG.gridSize;
    const center = Math.floor(gridCount / 2);
    
    snake = [
        {x: center, y: center},
        {x: center - 1, y: center},
        {x: center - 2, y: center}
    ];
    
    direction = {x: 1, y: 0};
    nextDirection = {x: 1, y: 0};
    score = 0;
    updateScore();
    generateFood();
}

function generateFood() {
    const gridCount = CONFIG.canvasSize / CONFIG.gridSize;
    let newFood;
    
    do {
        newFood = {
            x: Math.floor(Math.random() * gridCount),
            y: Math.floor(Math.random() * gridCount)
        };
    } while (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
    
    food = newFood;
}

function update() {
    direction = nextDirection;
    
    // Calculate new head position
    const head = {
        x: snake[0].x + direction.x,
        y: snake[0].y + direction.y
    };
    
    // Check wall collision
    const gridCount = CONFIG.canvasSize / CONFIG.gridSize;
    if (head.x < 0 || head.x >= gridCount || head.y < 0 || head.y >= gridCount) {
        gameOver();
        return;
    }
    
    // Check self collision
    if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        gameOver();
        return;
    }
    
    snake.unshift(head);
    
    // Check food collision
    if (head.x === food.x && head.y === food.y) {
        score += 10;
        updateScore();
        generateFood();
        increaseSpeed();
        
        // Add visual feedback
        animateScore();
    } else {
        snake.pop();
    }
    
    draw();
}

function increaseSpeed() {
    clearInterval(gameLoop);
    const baseSpeed = getSpeed();
    const newSpeed = Math.max(
        CONFIG.minSpeed,
        baseSpeed - (score / 10) * CONFIG.speedIncrease
    );
    gameLoop = setInterval(update, newSpeed);
}

function draw() {
    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, CONFIG.canvasSize, CONFIG.canvasSize);
    
    // Draw grid (subtle)
    drawGrid();
    
    // Draw food with glow effect
    drawFood();
    
    // Draw snake with gradient
    drawSnake();
}

function drawGrid() {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    
    for (let i = 0; i <= CONFIG.canvasSize; i += CONFIG.gridSize) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, CONFIG.canvasSize);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(CONFIG.canvasSize, i);
        ctx.stroke();
    }
}

function drawSnake() {
    snake.forEach((segment, index) => {
        const x = segment.x * CONFIG.gridSize;
        const y = segment.y * CONFIG.gridSize;
        
        // Create gradient for snake
        const gradient = ctx.createLinearGradient(x, y, x + CONFIG.gridSize, y + CONFIG.gridSize);
        
        if (index === 0) {
            // Head - brighter
            gradient.addColorStop(0, '#00ff88');
            gradient.addColorStop(1, '#00cc66');
        } else {
            // Body - gradient fade
            const alpha = 1 - (index / snake.length) * 0.3;
            gradient.addColorStop(0, `rgba(0, 255, 136, ${alpha})`);
            gradient.addColorStop(1, `rgba(0, 204, 102, ${alpha})`);
        }
        
        ctx.fillStyle = gradient;
        ctx.fillRect(x + 1, y + 1, CONFIG.gridSize - 2, CONFIG.gridSize - 2);
        
        // Add shine effect on head
        if (index === 0) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
            ctx.fillRect(x + 2, y + 2, CONFIG.gridSize / 2, CONFIG.gridSize / 2);
        }
    });
}

function drawFood() {
    const x = food.x * CONFIG.gridSize;
    const y = food.y * CONFIG.gridSize;
    
    // Glow effect
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#ff4444';
    
    // Draw apple
    const gradient = ctx.createRadialGradient(
        x + CONFIG.gridSize / 2,
        y + CONFIG.gridSize / 2,
        0,
        x + CONFIG.gridSize / 2,
        y + CONFIG.gridSize / 2,
        CONFIG.gridSize / 2
    );
    gradient.addColorStop(0, '#ff6666');
    gradient.addColorStop(1, '#ff0000');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(
        x + CONFIG.gridSize / 2,
        y + CONFIG.gridSize / 2,
        CONFIG.gridSize / 2 - 2,
        0,
        Math.PI * 2
    );
    ctx.fill();
    
    // Reset shadow
    ctx.shadowBlur = 0;
    
    // Add highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.beginPath();
    ctx.arc(
        x + CONFIG.gridSize / 3,
        y + CONFIG.gridSize / 3,
        CONFIG.gridSize / 6,
        0,
        Math.PI * 2
    );
    ctx.fill();
}

function updateScore() {
    document.getElementById('score').textContent = score;
    
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('snakeHighScore', highScore);
        document.getElementById('highScore').textContent = highScore;
    }
}

function animateScore() {
    const scoreElement = document.getElementById('score');
    scoreElement.style.transform = 'scale(1.3)';
    scoreElement.style.color = '#ffd700';
    
    setTimeout(() => {
        scoreElement.style.transform = 'scale(1)';
        scoreElement.style.color = 'white';
    }, 200);
}

function gameOver() {
    clearInterval(gameLoop);
    gameState = 'gameOver';
    
    document.getElementById('finalScore').textContent = score;
    document.getElementById('gameOverScreen').classList.remove('hidden');
    
    // Add shake animation to canvas
    canvas.style.animation = 'shake 0.5s';
    setTimeout(() => {
        canvas.style.animation = '';
    }, 500);
}

// Add shake animation
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
    
    #score, #highScore {
        transition: all 0.2s ease;
    }
`;
document.head.appendChild(style);

// Initialize game when page loads
window.addEventListener('load', init);
