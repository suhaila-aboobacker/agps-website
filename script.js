// ==========================
// MOBILE MENU
// ==========================

const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".nav-menu");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("active");

});


// ==========================
// STICKY NAVBAR
// ==========================

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if(window.scrollY > 100){

        navbar.classList.add("sticky");

    }else{

        navbar.classList.remove("sticky");

    }

});


// ==========================
// HERO FADE EFFECT
// ==========================

window.addEventListener("scroll",()=>{

    const hero=document.querySelector(".hero-content");

    hero.style.opacity=1-window.scrollY/700;

});

window.addEventListener("scroll", function () {

    const header = document.querySelector("header");
    const navbar = document.querySelector(".navbar");

  // Setup smooth, premium transitions directly on your elements
header.style.transition = "top 0.4s cubic-bezier(0.25, 1, 0.5, 1)";
navbar.style.transition = "all 0.4s cubic-bezier(0.25, 1, 0.5, 1)";
navbar.style.backdropFilter = "blur(0px)"; // Initialize blur
navbar.style.webkitBackdropFilter = "blur(0px)";

if (window.scrollY > 40) {
    // --- SCROLLED STATE (Industrial Gold Glow + Dark Translucency) ---
    header.style.top = "0px";
    navbar.style.height = "70px"; /* Slightly slimmer for a modern look */
    
    // Premium dark tint that lets background images peek through slightly
    navbar.style.background = "rgba(15, 15, 15, 0.85)"; 
    
    // Modern Frosted Glass effect 
    navbar.style.backdropFilter = "blur(12px)";
    navbar.style.webkitBackdropFilter = "blur(12px)";
    
    // Industrial Metallic Gold Box Shadow (Deep, sharp, luxury glow)
    navbar.style.boxShadow = "0px 4px 20px rgba(212, 175, 55, 0.15), 0px 1px 0px rgba(212, 175, 55, 0.3)";
    
} else {
    // --- DEFAULT STATE (Fully Transparent at Top) ---
    header.style.top = "45px";
    navbar.style.height = "85px";
    
    // Completely transparent background so your hero image/video shines through
    navbar.style.background = "rgba(0, 0, 0, 0)"; 
    
    // Remove blur and shadows when at the very top
    navbar.style.backdropFilter = "blur(0px)";
    navbar.style.webkitBackdropFilter = "blur(0px)";
    navbar.style.boxShadow = "none";
}
// ==========================
// MOBILE MENU
// ==========================

const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".nav-menu");

menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

// ==========================
// NAVBAR
// ==========================

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if(window.scrollY > 40){

        navbar.classList.add("sticky");

    }else{

        navbar.classList.remove("sticky");

    }

});

// ==========================
// COUNTER
// ==========================

const counters=document.querySelectorAll(".counter");

const speed=150;

counters.forEach(counter=>{

const update=()=>{

const target=+counter.getAttribute("data-target");

const count=+counter.innerText;

const inc=target/speed;

if(count<target){

counter.innerText=Math.ceil(count+inc);

setTimeout(update,10);

}else{

counter.innerText=target;

}

};

update();

});


});