/* ==========================================
   PAGE 4 - BLACK & PINK THEME
========================================== */

const message = `

Happy Birthday, Panda 💖

Today is all about celebrating YOU.

I hope this year brings you...

✨ endless happiness

🌸 beautiful memories

💖 lots of laughter

🌙 peaceful nights

🎀 exciting adventures

and dreams that come true.

Never forget how amazing,
kind and beautiful you are.

Keep smiling.
Keep shining.
Keep believing in yourself.

The world becomes brighter
because you're in it.

Thank you for every smile,
every laugh,
and every memory.

May your heart always be filled
with love and happiness.

Happy Birthday once again.

Love you forever ❤️

`;

const typingText = document.getElementById("typingText");
const cursor = document.getElementById("cursor");
const button = document.getElementById("surpriseBtn");

let index = 0;

function typeWriter() {

    if (index < message.length) {

        typingText.innerHTML += message.charAt(index);

        index++;

        let speed = 35;

        if (message.charAt(index) === "\n") {
            speed = 120;
        }

        setTimeout(typeWriter, speed);

    } else {

        cursor.style.display = "none";

        button.style.opacity = "1";

    }

}

window.addEventListener("load", () => {

    setTimeout(typeWriter, 800);

});


/* ==========================================
   Continue Button
========================================== */

button.addEventListener("click", () => {

    window.location.href = "page5.html";

});


/* ==========================================
   Random Sparkle Effect
========================================== */

document.addEventListener("click", (e) => {

    const sparkle = document.createElement("span");

    sparkle.innerHTML = "✨";

    sparkle.style.position = "fixed";

    sparkle.style.left = e.clientX + "px";

    sparkle.style.top = e.clientY + "px";

    sparkle.style.fontSize = "20px";

    sparkle.style.pointerEvents = "none";

    sparkle.style.transition = "1s ease";

    sparkle.style.zIndex = "999";

    document.body.appendChild(sparkle);

    setTimeout(() => {

        sparkle.style.transform = "translateY(-40px) scale(2)";
        sparkle.style.opacity = "0";

    }, 10);

    setTimeout(() => {

        sparkle.remove();

    }, 1000);

});


/* ==========================================
   Floating Items Animation
========================================== */

const floating = document.querySelectorAll(".floating");

setInterval(() => {

    floating.forEach(item => {

        const x = Math.random() * 8 - 4;
        const y = Math.random() * 8 - 4;

        item.style.transform =
            `translate(${x}px, ${y}px)`;

    });

}, 1000);


/* ==========================================
   Button Glow
========================================== */

setInterval(() => {

    button.style.boxShadow =
        "0 0 35px hotpink";

    setTimeout(() => {

        button.style.boxShadow =
            "0 0 20px hotpink";

    }, 500);

}, 2500);