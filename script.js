/* ==========================================
   HAPPY BIRTHDAY BELA AMELIA
   SCRIPT PART 1
========================================== */

// =========================
// LOADING SCREEN
// =========================

window.addEventListener("load", () => {

    let percent = 0;

    const loading = document.getElementById("loading");
    const progress = document.getElementById("progress");
    const loadingText = document.getElementById("loadingText");

    const timer = setInterval(() => {

        percent++;

        progress.style.width = percent + "%";
        loadingText.textContent = percent + "%";

        if (percent >= 100) {

            clearInterval(timer);

            setTimeout(() => {

                loading.style.opacity = "0";
                loading.style.transition = "opacity .8s ease";

                setTimeout(() => {

                    loading.style.display = "none";

                }, 800);

            }, 500);

        }

    }, 25);

});

// =========================
// MUSIC PLAYER
// =========================

const music = document.getElementById("music");
const musicToggle = document.getElementById("musicToggle");

music.volume = 0.5;

musicToggle.addEventListener("click", () => {

    if (music.paused) {

        music.play();
        musicToggle.textContent = "⏸️";

    } else {

        music.pause();
        musicToggle.textContent = "🎵";

    }

});

// =========================
// POPUP
// =========================

const popup = document.getElementById("giftPopup");
const closePopup = document.getElementById("closePopup");

closePopup.addEventListener("click", () => {

    popup.style.display = "none";

});

// =========================
// OPEN GIFT
// =========================

const giftButton = document.getElementById("giftButton");
const giftBox = document.getElementById("giftBox");

function openGift() {

    giftBox.classList.add("open");

    music.play();

    musicToggle.textContent = "⏸️";

    document.getElementById("birthday").scrollIntoView({

        behavior: "smooth"

    });

}

giftButton.addEventListener("click", openGift);
giftBox.addEventListener("click", openGift);

// =========================
// SCROLL TO TOP
// =========================

const scrollTopBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        scrollTopBtn.style.display = "block";

    } else {

        scrollTopBtn.style.display = "none";

    }

});

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// =========================
// SCROLL PROGRESS
// =========================

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progressWidth = (scrollTop / scrollHeight) * 100;

    document.getElementById("scrollProgress").style.width =
        progressWidth + "%";

});

/* ==========================================
   TYPING LETTER
========================================== */

const letter = `Selamat ulang tahun yaa sayangku. 🤍

Nggak kerasa sekarang kamu udah 19 tahun.

Semoga di umur yang baru ini semua hal baik selalu dateng ke kamu.

Semoga semua yang lagi kamu perjuangin satu-satu bisa tercapai, selalu diberi kesehatan, rezeki yang lancar, dan dikelilingi orang-orang yang sayang sama kamu.

Makasih ya udah jadi bagian dari hidup aku.

Maaf kalau selama ini aku masih sering bikin kamu kesel, sedih, atau kecewa.

Aku bakal terus belajar jadi orang yang lebih baik buat kamu.

Semoga senyum kamu nggak pernah hilang.

Semoga semua hari-hari kamu dipenuhi kebahagiaan.

Aku cuma pengen kamu tahu kalau aku selalu bangga punya kamu dan aku akan selalu ada buat nemenin kamu.

Sekali lagi...

Selamat ulang tahun yang ke-19 ya cintaku.

I Love You, Always ❤️`;

const typing = document.getElementById("typing");

let letterIndex = 0;

function typeLetter() {

    if (letterIndex < letter.length) {

        const char = letter.charAt(letterIndex);

        if (char === "\n") {

            typing.innerHTML += "<br>";

        } else {

            typing.innerHTML += char;

        }

        letterIndex++;

        setTimeout(typeLetter, 35);

    }

}

setTimeout(typeLetter, 2500);

/* ==========================================
   LIGHTBOX
========================================== */

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

document.querySelectorAll(".polaroid img").forEach((img) => {
    img.addEventListener("click", () => {
        lightbox.style.display = "flex";
        lightboxImage.src = img.src;
    });
});

closeLightbox.addEventListener("click", () => {

    lightbox.style.display = "none";

});

lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {

        lightbox.style.display = "none";

    }

});

/* ==========================================
   HEART RAIN
========================================== */

function createHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "-40px";
    heart.style.fontSize = (20 + Math.random() * 20) + "px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "5";

    document.body.appendChild(heart);

    let topPos = -40;

    const fall = setInterval(() => {

        topPos += 3;

        heart.style.top = topPos + "px";
        heart.style.opacity = 1 - topPos / window.innerHeight;

        if (topPos > window.innerHeight) {

            clearInterval(fall);
            heart.remove();

        }

    }, 20);

}

setInterval(createHeart, 1500);

/* ==========================================
   STARS
========================================== */

const stars = document.getElementById("stars");

for (let i = 0; i < 120; i++) {

    const star = document.createElement("div");

    star.classList.add("star");

    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";
    star.style.animationDelay = Math.random() * 2 + "s";

    stars.appendChild(star);

}

/* ==========================================
   FIREWORKS
========================================== */

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function drawFirework() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < 80; i++) {

        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;

        ctx.beginPath();

        ctx.arc(x, y, 2, 0, Math.PI * 2);

        ctx.fillStyle = `hsl(${Math.random() * 360},100%,70%)`;

        ctx.fill();

    }

}

setInterval(drawFirework, 1200);

/* ==========================================
   SPARKLE
========================================== */

function createSparkle() {

    const sparkle = document.createElement("div");

    sparkle.className = "sparkle";

    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.top = Math.random() * 100 + "vh";

    document.body.appendChild(sparkle);

    setTimeout(() => {

        sparkle.remove();

    }, 1500);

}

setInterval(createSparkle, 250);

/* ==========================================
   SAKURA
========================================== */

function createSakura() {

    const sakura = document.createElement("div");

    sakura.innerHTML = "🌸";

    sakura.style.position = "fixed";
    sakura.style.left = Math.random() * 100 + "vw";
    sakura.style.top = "-40px";
    sakura.style.fontSize = (18 + Math.random() * 12) + "px";
    sakura.style.pointerEvents = "none";
    sakura.style.zIndex = "2";

    document.body.appendChild(sakura);

    let topPos = -40;

    const fall = setInterval(() => {

        topPos += 2;

        sakura.style.top = topPos + "px";
        sakura.style.left =
            parseFloat(sakura.style.left) + Math.sin(topPos / 40) + "px";

        if (topPos > window.innerHeight) {

            clearInterval(fall);

            sakura.remove();

        }

    }, 25);

}

setInterval(createSakura, 1800);

/* ==========================================
   BALLOON
========================================== */

function createBalloon() {

    const balloon = document.createElement("div");

    balloon.innerHTML = "🎈";

    balloon.style.position = "fixed";
    balloon.style.left = Math.random() * 100 + "vw";
    balloon.style.bottom = "-50px";
    balloon.style.fontSize = (30 + Math.random() * 15) + "px";
    balloon.style.pointerEvents = "none";
    balloon.style.zIndex = "2";

    document.body.appendChild(balloon);

    let bottomPos = -50;

    const fly = setInterval(() => {

        bottomPos += 2;

        balloon.style.bottom = bottomPos + "px";

        if (bottomPos > window.innerHeight + 100) {

            clearInterval(fly);

            balloon.remove();

        }

    }, 20);

}

setInterval(createBalloon, 3500);

/* ==========================================
   SCROLL REVEAL
========================================== */

const revealElements = document.querySelectorAll(
    "#birthday, #gallery, #letter, #ending"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("fade-up", "show");

        }

    });

}, {
    threshold: 0.2
});

revealElements.forEach(el => {

    el.classList.add("fade-up");

    observer.observe(el);

});

/* ===============================
   Reveal Animation
===============================*/

const sections = document.querySelectorAll("section");

const reveal = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

sections.forEach(sec=>reveal.observe(sec));

/* ===============================
   Mouse Glow
===============================*/

const glass=document.querySelector(".glass");

glass.addEventListener("mousemove",(e)=>{

const rect=glass.getBoundingClientRect();

glass.style.setProperty("--x",(e.clientX-rect.left)+"px");

glass.style.setProperty("--y",(e.clientY-rect.top)+"px");

});

document.querySelectorAll(".polaroid").forEach(card=>{

card.style.setProperty(

"--r",

Math.random()*10-5

);

});

document.querySelectorAll(".polaroid").forEach(card=>{

card.style.setProperty(

"--r",

Math.random()*10-5

);

});