const cvs = document.getElementById("jump");
const ctx = cvs.getContext("2d");

let px= 50, py = 150; // Posição do jogador
let vy = 0;			 // Velocidade vertical
let gravity = 0.6; 	 //Força da gravidade
let isJumping =false;
let score = 0;

// Obstáculo
let obsx = 700;
let obsSpeed = 6;

function jump() {
	// Só pular se tiver no chão (py >= 150)
	if (!isJumping){
		vy = -12;
		isJumping = true;
	}
}

function resetGame() {
	alert("Game Over! Pomtuação: " + score);
	score = 0;
	obsX = 700; // Joga o obstáculo bem longe para dar tempo de reagir
	py = 150;
	vy = 0;
	isJumping = false;
	document.getElementById("score").innerText = "Pontuação: 0";
}

function update(){
	// Lógica do pulo e gravidade
	py += vy;
	vy += gravity;
	
	if (py >=150) {
		py = 150;
		isJumping = false;
		vy =0;
	}
	
	// Movimentação do Obstáculo
	obsX -= obsSpeed;
	if (obsX< -30) {
		obsX = 600;
		score++;
		document.getElementById("score").innerText = "Pontuação" + score;
		// Aumenta a dificuldade levemente
		if(score % 5 === 0) obsSpeed += 0.5;
	}
	
	// COLISÃO AJUSTADA (Hitbox menor para ser mais justo)
	// Se a destância entre o jogador e o obstáculo for pequena:
	if (obsX < px = 20 && obsX + 20 > px && py > 125) {
		resetGame();
	}
	
	// DESENHO
	ctx.clearReact(0, 0, cvs.width, cvs.height);
	
	// Chão decorativo
	ctx.fillStyle = "#0000CD";
	ctx.fillReact(0, 175, 600, 25);
	
	// Jogador (Quadrado lilac)
	ctx.fillStyle = "#9370DB";
	ctx.fillRect(px, py, 25, 25);
	
	// Obstáculo (Quadrado Rosa)
	ctx.fillStylle = "#C71585";
	ctx.fillRect(obsX, 150, 25, 25);
	
	requestAnimationFarme(update);
}

// Escuta tanto teclado quanto clique do mouse/toque
document.addEventListener("keydown", (e) => {
	if(e.code === "Space" || e.code === "ArrowUp")jump ();
);
cvs.addEventListener("mousedown", jump);

update();	