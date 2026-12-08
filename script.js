
/* Floating Hearts Animation */

const heartsContainer = document.getElementById("hearts");

function createHeart() {
    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = ["❤️", "💕", "💗", "🌸", "✨"][
        Math.floor(Math.random() * 5)
    ];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createHeart, 500);


/* Open Birthday Surprise */

function openSurprise() {

    document.getElementById("message").scrollIntoView({
        behavior: "smooth"
    });

    createCelebration();

}


/* Background Birthday Music */

const music = document.getElementById("birthdayMusic");

function toggleMusic() {

    const button = document.getElementById("musicBtn");

    if (music.paused) {

        music.play().then(() => {
            button.innerHTML = "⏸ Pause Music";
        }).catch(() => {
            button.innerHTML = "🎵 Try Again";
            alert("Please add music.mp3 to your website folder.");
        });

    } else {

        music.pause();
        button.innerHTML = "🎵 Play Music";

    }
}


/* Blow Birthday Candles */

let candlesBlown = false;

function blowCandles() {

    if (candlesBlown) {
        return;
    }

    candlesBlown = true;

    document.getElementById("flame").style.display = "none";

    document.getElementById("cakeMessage").innerHTML =
        "✨ Your wish is on its way! May all your dreams come true! ❤️";

    createCelebration();

}


/* Final Birthday Surprise */

function finalSurprise() {

    document.getElementById("finalMessage").innerHTML =
        "Happy Birthday, Sanskriti! ❤️🎂";

    createCelebration();

}


/* Celebration Effects */

function createCelebration() {

    for (let i = 0; i < 35; i++) {

        const heart = document.createElement("div");

        heart.innerHTML = ["💖", "🎉", "✨", "💕", "🌸"][
            Math.floor(Math.random() * 5)
        ];

        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = Math.random() * 100 + "vh";
        heart.style.fontSize = "25px";
        heart.style.zIndex = "100";
        heart.style.pointerEvents = "none";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 2500);

    }

}
