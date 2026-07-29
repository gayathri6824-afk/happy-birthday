// ===========================
// TYPEWRITER
// ===========================

const text =
"Ordinary people deserve birthday wishes... But someone as wonderful as you deserves a little universe made with love ❤";

const typingText = document.getElementById("typingText");

let index = 0;

function typeWriter() {

    if (index < text.length) {
        typingText.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 45);
    }

}

typeWriter();


// ===========================
// CREATE STARS
// ===========================

const stars = document.getElementById("stars");

for (let i = 0; i < 120; i++) {

    const star = document.createElement("div");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDuration =
        (2 + Math.random() * 4) + "s";

    star.style.animationDelay =
        Math.random() * 3 + "s";

    stars.appendChild(star);

}


// ===========================
// FLOATING HEARTS
// ===========================

const hearts = document.getElementById("hearts");

setInterval(() => {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.bottom = "-30px";

    heart.style.animationDuration =
        (8 + Math.random() * 5) + "s";

    heart.style.fontSize =
        (15 + Math.random() * 15) + "px";

    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 13000);

}, 900);


// ===========================
// PARTICLES
// ===========================

const particles = document.getElementById("particles");

for (let i = 0; i < 70; i++) {

    const p = document.createElement("div");

    p.className = "particle";

    p.style.left = Math.random() * 100 + "%";
    p.style.top = Math.random() * 100 + "%";

    p.style.animationDuration =
        (15 + Math.random() * 10) + "s";

    particles.appendChild(p);

}


// ===========================
// BEGIN JOURNEY
// ===========================

document.getElementById("journeyButton").onclick = () => {

    const music = document.getElementById("bgMusic");

    music.play().catch(() => {});

    document.getElementById("landing").style.opacity = "0";

    setTimeout(() => {

        document.getElementById("landing").style.display = "none";

        document.getElementById("page2").style.opacity = "1";

        document.getElementById("page2").style.pointerEvents = "auto";

    }, 1500);

};