const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const messageDiv = document.getElementById("message");
const buttonsDiv = document.querySelector(".buttons");

function moveButton() {
    const maxWidth = window.innerWidth - noBtn.offsetWidth;
    const maxHeight = window.innerHeight - noBtn.offsetHeight;

    const randomX = Math.floor(Math.random() * maxWidth);
    const randomY = Math.floor(Math.random() * maxHeight);

    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}

noBtn.addEventListener("mouseover", moveButton);
noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moveButton();
});
noBtn.addEventListener("click", moveButton);

function showLove() {
    messageDiv.classList.remove("hidden");
    buttonsDiv.style.display = "none";
    createMoreHearts();
}

function showValentine() {
    messageDiv.classList.add("hidden");
    document.getElementById("valentineScreen").classList.remove("hidden");
    document.querySelector(".gallery-title").style.display = "none";
    document.querySelector(".gallery").style.display = "none";
    document.querySelector(".timeline").style.display = "none";
}

function revealMemory(num) {
    const boxes = document.querySelectorAll('.memory-box');
    const box = boxes[num - 1];
    const front = box.querySelector('.box-front');
    const back = box.querySelector('.box-back');
    
    front.classList.add('hidden');
    back.classList.remove('hidden');
    box.style.transform = 'scale(1.05)';
    
    setTimeout(() => {
        box.style.transform = 'scale(1)';
    }, 300);
}

function showFinalQuestion() {
    document.getElementById("valentineScreen").classList.add("hidden");
    document.getElementById("finalScreen").classList.remove("hidden");
}

function showConfirmation() {
    document.querySelector(".final-buttons").style.display = "none";
    document.getElementById("confirmation").classList.remove("hidden");
}

function noNotAllowed() {
    alert("😊 It's not allowed! You already made the best choice! ❤️");
}

function finalYes() {
    document.getElementById("confirmation").classList.add("hidden");
    document.getElementById("finalMessage").classList.remove("hidden");
    createMoreHearts();
}

function createMoreHearts() {
    const container = document.querySelector('.hearts-container');
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = "💖";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = Math.random() * 2 + 3 + "s";
        container.appendChild(heart);
    }
}