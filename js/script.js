const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuToggle.innerHTML = "X";
    } else {
        menuToggle.innerHTML = "☰";
    }
});

navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.innerHTML = "☰";
    });
});


// Back to top button
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function(){
    if (window.scrollY > 100)
         {
            topBtn.classList.add("show");
         }
         else{
            topBtn.classList.remove("show");
         }
});

topBtn.addEventListener("click", function(){
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

const navLinkItems = document.querySelectorAll(".nav-links a");

function setActiveLink() {
    const currentHash = window.location.hash || "#home";

    navLinkItems.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === currentHash) {
            link.classList.add("active");
        }
    });
}

setActiveLink();

window.addEventListener("hashchange", setActiveLink);

//hero section slideshow
const hero = document.querySelector(".hero");
const heroBackgroundCurrent = document.querySelector(".hero-background--current");
const heroBackgroundNext = document.querySelector(".hero-background--next");
const prevButton = document.querySelector(".hero-control.prev");
const nextButton = document.querySelector(".hero-control.next");

const heroImages = [
    "images/hero1.jpg.jpeg",
    "images/hero2.jpg.jpeg",
    "images/hero3.jpg.jpeg",
    "images/hero4.jpg.jpeg",
    "images/hero5.jpg.jpeg",
    "images/hero6.jpg.jpeg",
    "images/hero7.jpg.jpeg",
    "images/hero8.jpg.jpeg",
    "images/hero9.jpg.jpeg",
    "images/hero10.jpg.jpeg"
];

let currentHeroIndex = 0;
let heroTimer = null;
let heroTransitionTimeout = null;

function getHeroPosition(index) {
    // Keep faces/heads cleanly framed on tighter portrait/group shots
    if (index === 6 || index === 8) {
        return "center 16%";
    }
    return "center 22%";
}

function applyHeroBackground(el, index) {
    if (!el) return;
    el.style.backgroundImage = `url('${heroImages[index]}')`;
    el.style.backgroundPosition = getHeroPosition(index);
}

function showHeroSlide(targetIndex) {
    if (!heroBackgroundCurrent || !heroBackgroundNext) return;

    const nextIndex = ((targetIndex % heroImages.length) + heroImages.length) % heroImages.length;
    if (nextIndex === currentHeroIndex) return;

    if (heroTransitionTimeout) {
        clearTimeout(heroTransitionTimeout);
        heroTransitionTimeout = null;
        applyHeroBackground(heroBackgroundCurrent, currentHeroIndex);
        heroBackgroundCurrent.style.opacity = 1;
        heroBackgroundNext.style.opacity = 0;
    }

    applyHeroBackground(heroBackgroundNext, nextIndex);
    heroBackgroundNext.style.opacity = 0;

    window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
            heroBackgroundCurrent.style.opacity = 0;
            heroBackgroundNext.style.opacity = 1;
        });
    });

    currentHeroIndex = nextIndex;
    heroTransitionTimeout = setTimeout(() => {
        applyHeroBackground(heroBackgroundCurrent, currentHeroIndex);
        heroBackgroundCurrent.style.opacity = 1;
        heroBackgroundNext.style.opacity = 0;
        heroTransitionTimeout = null;
    }, 900);
}

function nextHeroSlide() {
    showHeroSlide(currentHeroIndex + 1);
}

function prevHeroSlide() {
    showHeroSlide(currentHeroIndex - 1);
}

function resetHeroTimer() {
    if (heroTimer) {
        clearInterval(heroTimer);
    }
    heroTimer = setInterval(nextHeroSlide, 5000);
}

if (hero && heroBackgroundCurrent && heroBackgroundNext) {
    heroImages.forEach((src) => {
        const img = new Image();
        img.src = src;
    });

    applyHeroBackground(heroBackgroundCurrent, 0);
    heroBackgroundCurrent.style.opacity = 1;
    heroBackgroundNext.style.opacity = 0;

    if (nextButton) {
        nextButton.addEventListener("click", () => {
            nextHeroSlide();
            resetHeroTimer();
        });
    }

    if (prevButton) {
        prevButton.addEventListener("click", () => {
            prevHeroSlide();
            resetHeroTimer();
        });
    }
}
resetHeroTimer();





// GOOGLE CALENDAR EVENTS

const calendarId =
"d5297eded667a86e97b8ad85e8ecbd30fcf729ae6f60aee4ad66d0c8f2668515@group.calendar.google.com";

const apiKey = "AIzaSyB9eH2XpStKRfjyZc6xRLrr9fWxqu41k10";

const maxEvents = 2;

async function loadUpcomingEvents(){

    const today = new Date().toISOString();

    const url =
`https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events?key=${apiKey}&timeMin=${today}&singleEvents=true&orderBy=startTime&maxResults=${maxEvents}`;

    try{

        const response = await fetch(url);

        const data = await response.json();

        const container =
            document.getElementById("google-events");

        container.innerHTML = "";

        if(!data.items || data.items.length===0){

            container.innerHTML =
            "<p>No upcoming events.</p>";

            return;

        }

        data.items.forEach(event=>{

            const date =
            new Date(event.start.dateTime || event.start.date);

            const day =
            date.getDate();

            const month =
            date.toLocaleString('default',
            {month:'short'}).toUpperCase();

            const time =
            date.toLocaleTimeString([],{
                hour:'2-digit',
                minute:'2-digit'
            });

            container.innerHTML += `

            <div class="event-card">

                <div class="event-date">

                    <span class="day">${day}</span>

                    <span class="month">${month}</span>

                </div>

                <div class="event-details">

                    <h4>${event.summary}</h4>

                    <p>🕒 ${time}</p>

                    <p>📍 ${event.location || "Venue To Be Announced"}</p>

                </div>

            </div>

            `;

        });

    }

    catch(error){

        console.error(error);

    }

}

loadUpcomingEvents();
