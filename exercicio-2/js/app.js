// AOS

AOS.init({
    duration: 1000,
    once: true
});



gsap.from(".hero-title", {

    y: 80,
    opacity: 0,
    duration: 1.2

});

gsap.from(".caption", {

    y: 50,
    opacity: 0,
    duration: 1.2,
    delay: .3

});

gsap.from(".btn-custom", {

    scale: .5,
    opacity: 0,
    duration: 1,
    delay: .6

});

gsap.from(".hero-img", {

    x: 100,
    opacity: 0,
    duration: 1.3

});



const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.boxShadow =
            "0 5px 20px rgba(0,0,0,.2)";

    } else {

        navbar.style.boxShadow = "none";
    }

});



const form = document.querySelector(".contact-form");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    alert("Mensaje enviado correctamente");

    form.reset();

});

const cursor = document.querySelector(".cursor");
const follower = document.querySelector(".cursor-follower");

window.addEventListener("mousemove", (e) => {

    gsap.to(cursor, {
        x: e.clientX - 6,
        y: e.clientY - 6,
        duration: 0.1
    });

    gsap.to(follower, {
        x: e.clientX - 20,
        y: e.clientY - 20,
        duration: 0.4
    });

});

gsap.from(".contact-card", {

    scrollTrigger: ".contact-card",

    y: 100,
    opacity: 0,

    duration: 1.2

});
gsap.registerPlugin(ScrollTrigger);