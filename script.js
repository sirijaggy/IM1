// =============================
// 1. Farbmodus (Hell/dunkel)
// 2. Mobile Menu
// 3. Infoboxen auf der Startseite
// 4. Nummern auf dem Schläger
// =============================

// 1. Farbmodus
// Beim laden, wurde der darkmodus gespeichert? dann einschalten
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

// wechselt zwischen hell und dunkel und merkt sich die wahl
function toggleTheme() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}

// alle farbmodus buttons (desktop, mobile-icon, mobile-menu)
const themeButtons = document.querySelectorAll(".theme-button");

themeButtons.forEach(function (button) {
    button.addEventListener("click", toggleTheme);
});

// 2. Mobile Menü

const header = document.querySelector(".header");
const menuButton = document.querySelector(".menu-button");

menuButton.addEventListener("click", function () {
    header.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", header.classList.contains("open"));
});

// 3. Infoboxen
// klick auf die infobox öffnet sie, nochmals klicken schliesst sie
const infoboxes = document.querySelectorAll(".infobox");
infoboxes.forEach(function (infobox) {
    infobox.addEventListener("click", function () {
        infobox.classList.toggle("open");
        infobox.setAttribute("aria-expanded", infobox.classList.contains("open"));
    });
});

// 4. Nummern auf dem Schläger
// Klick auf eine Nummer und es öffnet die passende infobox und scrollt hin

const numbers = document.querySelectorAll(".number");

numbers.forEach(function (number){
    number.addEventListener("click", function (event) {
        //den normalen sprung des links verhindern
        event.preventDefault();

        // die passende infobox suchen (z.B. href=#frame -> id=frame)
        const box = document.querySelector (number.getAttribute("href"));

        // die infobox öffnen
        box.classList.add("open");
        box.setAttribute("aria-expanded", "true");

        //warten bis die box aufgegangen ist 0.3s
        //dann weich in die mitte des bildschirms scrollen
        setTimeout(function () {
            box.scrollIntoView({ behavior: "smooth", block: "center"});
            }, 300);
        });
    });

