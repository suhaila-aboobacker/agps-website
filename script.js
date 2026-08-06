// =========================================
// MOBILE MENU
// =========================================

const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".nav-menu");

menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});


// =========================================
// STICKY NAVBAR + PREMIUM EFFECT
// =========================================

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");
    const header = document.querySelector("header");

    // Sticky Class
    if (window.scrollY > 40) {
        navbar.classList.add("sticky");
    } else {
        navbar.classList.remove("sticky");
    }

    // Premium Transition
    header.style.transition = "top .4s cubic-bezier(.25,1,.5,1)";
    navbar.style.transition = "all .4s cubic-bezier(.25,1,.5,1)";

    if (window.scrollY > 40) {

        header.style.top = "0";

        navbar.style.height = "70px";

        navbar.style.background = "rgba(15,15,15,.88)";

        navbar.style.backdropFilter = "blur(12px)";
        navbar.style.webkitBackdropFilter = "blur(12px)";

        navbar.style.boxShadow =
            "0 4px 20px rgba(212,175,55,.15),0 1px 0 rgba(212,175,55,.3)";

    } else {

        header.style.top = "45px";

        navbar.style.height = "85px";

        navbar.style.background = "transparent";

        navbar.style.backdropFilter = "blur(0px)";
        navbar.style.webkitBackdropFilter = "blur(0px)";

        navbar.style.boxShadow = "none";
    }

});


// =========================================
// HERO FADE EFFECT
// =========================================

const hero = document.querySelector(".hero-content");

window.addEventListener("scroll", () => {

    if(hero){

        hero.style.opacity = 1 - window.scrollY / 700;

    }

});



// =========================================
// COUNTER (RUN ONLY ONCE)
// =========================================

const statsSection = document.querySelector(".stats");
const counters = document.querySelectorAll(".counter");

let counterStarted = false;

function startCounter() {

    if (counterStarted) return;

    counterStarted = true;

    counters.forEach(counter => {

        const target = Number(counter.dataset.target);
        const suffix = counter.dataset.suffix || "";

        let count = 0;
        const increment = target / 180;

        function updateCounter() {

            count += increment;

            if (count < target) {

                counter.innerHTML = Math.ceil(count) + suffix;

                setTimeout(updateCounter, 10);

            } else {

                counter.innerHTML = target + suffix;

            }

        }

        updateCounter();

    });

}

if (statsSection) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                startCounter();

                observer.unobserve(entry.target);

            }

        });

    }, {

        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"

    });

    // THIS WAS MISSING
    observer.observe(statsSection);

}


// =========================================
// PRODUCT IMAGE SLIDER
// =========================================

document.querySelectorAll(".product-slider").forEach(slider=>{

    const images = slider.querySelectorAll("img");

    let current = 0;

    setInterval(()=>{

        images[current].classList.remove("active");

        current = (current + 1) % images.length;

        images[current].classList.add("active");

    },2000);

});