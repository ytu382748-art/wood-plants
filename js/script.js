// ====================
// Hamburger Menu
// ====================

const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector(".nav");


// ハンバーガーボタンをクリック
hamburger.addEventListener("click", () => {

    nav.classList.toggle("active");

});


// ナビゲーションをクリックしたらメニューを閉じる

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

    });

});

// ==============================
// GREEN WOOD JavaScript
// ==============================


// ==============================
// Hamburger Menu
// ==============================

const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector(".nav");

if (hamburger && nav) {

    hamburger.addEventListener("click", () => {

        nav.classList.toggle("active");
        hamburger.classList.toggle("active");

    });

}


// ==============================
// Navigation Close
// ==============================

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        if (nav) {
            nav.classList.remove("active");
        }

        if (hamburger) {
            hamburger.classList.remove("active");
        }

    });

});


// ==============================
// Scroll Animation
// ==============================

const fadeElements = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);


fadeElements.forEach((element) => {

    observer.observe(element);

    // ==============================
// Plant Detail
// ==============================

const plantData = {

    monstera: {
        name: "MONSTERA",
        japanese: "モンステラ",
        image: "images/plant01.jpg",
        description:
            "大きな葉と特徴的な切れ込みが魅力のモンステラ。室内でも育てやすく、インテリアグリーンとして人気の植物です。",
        light: "明るい日陰",
        water: "土が乾いたらたっぷり",
        size: "50 - 120cm"
    },

    umbellata: {
        name: "FICUS",
        japanese: "ウンベラータ",
        image: "images/plant02.jpg",
        description:
            "ハート型の大きな葉が美しいウンベラータ。ナチュラルなインテリアとの相性が良い植物です。",
        light: "明るい場所",
        water: "土が乾いたらたっぷり",
        size: "80 - 150cm"
    },

    olive: {
        name: "OLIVE",
        japanese: "オリーブ",
        image: "images/plant03.jpg",
        description:
            "細かな葉と落ち着いた色合いが魅力のオリーブ。空間に爽やかな印象を与えてくれます。",
        light: "日当たりの良い場所",
        water: "土が乾いたらたっぷり",
        size: "60 - 150cm"
    },

    pothos: {
        name: "POTHOS",
        japanese: "ポトス",
        image: "images/plant04.jpg",
        description:
            "丈夫で育てやすく、初めて植物を育てる方にもおすすめのポトス。明るい葉色が空間を彩ります。",
        light: "明るい日陰",
        water: "土が乾いたらたっぷり",
        size: "20 - 80cm"
    }

};


const params = new URLSearchParams(window.location.search);

const plantType = params.get("plant");

const selectedPlant = plantData[plantType];


if (selectedPlant) {

    const name = document.querySelector("#plant-name");
    const japanese = document.querySelector("#plant-japanese");
    const image = document.querySelector("#plant-image");
    const description = document.querySelector("#plant-description");
    const light = document.querySelector("#plant-light");
    const water = document.querySelector("#plant-water");
    const size = document.querySelector("#plant-size");


    if (name) {
        name.textContent = selectedPlant.name;
    }

    if (japanese) {
        japanese.textContent = selectedPlant.japanese;
    }

    if (image) {
        image.src = selectedPlant.image;
        image.alt = selectedPlant.japanese;
    }

    if (description) {
        description.textContent = selectedPlant.description;
    }

    if (light) {
        light.textContent = selectedPlant.light;
    }

    if (water) {
        water.textContent = selectedPlant.water;
    }

    if (size) {
        size.textContent = selectedPlant.size;
    }

}

});