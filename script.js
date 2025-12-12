// Referências aos elementos do DOM
const gameArea = document.getElementById('game-area');
const startBtn = document.getElementById('start-btn');
const scoreDisplay = document.getElementById('score-display');
const timerDisplay = document.getElementById('timer-display');

// Variáveis do Jogo
let score = 0;
let timeLeft = 30;
let gameInterval = null;
let timerInterval = null;
let isPlaying = false;
const ballColors = ['ball-red', 'ball-blue', 'ball-green', 'ball-yellow', 'ball-purple'];

// Evento para iniciar o jogo
startBtn.addEventListener('click', startGame);

/**
 * Inicia o jogo
 */
function startGame() {
    if (isPlaying) return; // Impede de clicar duas vezes

    // Reseta o estado do jogo
    isPlaying = true;
    score = 0;
    timeLeft = 30;
    scoreDisplay.textContent = score;
    timerDisplay.textContent = timeLeft;
    startBtn.disabled = true;
    startBtn.textContent = 'Jogando...';

    clearAllBalls();

    // Inicia os intervalos do jogo
    gameInterval = setInterval(createBall, 800);
    timerInterval = setInterval(updateTimer, 1000);
}

/**
 * Termina o jogo
 */
function endGame() {
    if (!isPlaying) return; // Evita chamar duas vezes

    isPlaying = false;
    clearInterval(gameInterval);
    clearInterval(timerInterval);

    startBtn.disabled = false;
    startBtn.textContent = 'Começar Jogo';

    alert(`Fim de Jogo! Sua pontuação foi: ${score}`);
    clearAllBalls();
}

/**
 * Atualiza o cronômetro
 */
function updateTimer() {
    timeLeft--;
    timerDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
        endGame();
    }
}

/**
 * Cria uma nova bolinha em local aleatório
 */
function createBall() {
    if (!isPlaying) return;

    const ball = document.createElement('div');
    ball.classList.add('ball');

    // Escolhe uma cor aleatória
    const randomColor = ballColors[Math.floor(Math.random() * ballColors.length)];
    ball.classList.add(randomColor);

    // Calcula a posição aleatória
    const ballSize = 30;
    const maxPosX = Math.max(gameArea.clientWidth - ballSize, 0);
    const maxPosY = Math.max(gameArea.clientHeight - ballSize, 0);

    const randomX = Math.floor(Math.random() * maxPosX);
    const randomY = Math.floor(Math.random() * maxPosY);

    ball.style.left = `${randomX}px`;
    ball.style.top = `${randomY}px`;

    // Adiciona o evento para "acertar" a bolinha
    ball.addEventListener('click', hitBall);

    // Guarda um timeout para remover automaticamente (e possibilitar cancelamento)
    ball._removeTimeout = setTimeout(() => {
        if (ball.parentElement) ball.remove();
    }, 2000); // Bolinha desaparece após 2 segundos

    // Adiciona a bolinha na área do jogo
    gameArea.appendChild(ball);
}

/**
 * Quando a bolinha é clicada
 */
function hitBall(event) {
    if (!isPlaying) return;

    // Use currentTarget para garantir que referenciamos o elemento com o listener
    const ball = event.currentTarget;

    // Evita duplo clique / múltiplas contagens
    if (ball.dataset.clicked === 'true') return;
    ball.dataset.clicked = 'true';

    // Aumenta pontuação
    score++;
    scoreDisplay.textContent = score;

    // Cancela o timeout que removeria a bolinha automaticamente
    if (ball._removeTimeout) {
        clearTimeout(ball._removeTimeout);
        ball._removeTimeout = null;
    }

    // Desabilita interações (evita problemas enquanto anima)
    ball.style.pointerEvents = 'none';

    // Adiciona animação de explosão (classe definida no CSS)
    ball.classList.add('ball-explode');

    // Remove a bolinha depois da animação (250ms corresponde ao CSS sugerido)
    setTimeout(() => {
        if (ball.parentElement) ball.remove();
    }, 250);
}

/**
 * Remove todas as bolinhas da tela
 */
function clearAllBalls() {
    const balls = document.querySelectorAll('.ball');
    balls.forEach(ball => {
        // limpa eventual timeout pendente
        if (ball._removeTimeout) clearTimeout(ball._removeTimeout);
        ball.remove();
    });
}

