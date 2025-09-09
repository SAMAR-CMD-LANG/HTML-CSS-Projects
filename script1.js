
const carousel = document.querySelector(".carousel");
const wrapper = document.querySelector(".wrapper"); 
const arrowBtns = document.querySelectorAll(".wrapper i");
const firstCardWidth = carousel.querySelector(".card").offsetWidth;


let isDragging = false, startX, startScrollLeft, timeoutId;


const dragStart = (e) => {
    isDragging = true;
    carousel.classList.add("dragging");
    startX = e.pageX;
    startScrollLeft = carousel.scrollLeft;
}

const dragging = (e) => {
    if (!isDragging) return;
    carousel.classList.add("no-transition"); 
    carousel.scrollLeft = startScrollLeft - (e.pageX - startX);
}

const dragStop = () => {
    isDragging = false;
    carousel.classList.remove("no-transition"); 
    carousel.classList.remove("dragging");
}


carousel.addEventListener("mousedown", dragStart);
carousel.addEventListener("mousemove", dragging);
document.addEventListener("mouseup", dragStop);

// ===== Arrow Button Scroll =====
arrowBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        carousel.scrollBy({
            left: btn.id === "left" ? -firstCardWidth : firstCardWidth,
            behavior: "smooth" // smooth scroll instead of instant
        });
    });
});

// ===== Infinite Scroll Setup =====
const carouselChildrens = [...carousel.children];
let cardPerView = Math.round(carousel.offsetWidth / firstCardWidth);

// Insert last few cards to the beginning
carouselChildrens.slice(-cardPerView).reverse().forEach(card => {
    carousel.insertAdjacentHTML("afterbegin", card.outerHTML);
});

// Insert first few cards to the end
carouselChildrens.slice(0, cardPerView).forEach(card => {
    carousel.insertAdjacentHTML("beforeend", card.outerHTML);
});

// ===== Infinite Scroll Logic =====
const infiniteScroll = () => {
    if (carousel.scrollLeft === 0) {
        carousel.classList.add("no-transition");
        carousel.scrollLeft = carousel.scrollWidth - (2 * carousel.offsetWidth);
        setTimeout(() => carousel.classList.remove("no-transition"), 0);
    }
    else if (Math.ceil(carousel.scrollLeft) === carousel.scrollWidth - carousel.offsetWidth) {
        carousel.classList.add("no-transition");
        carousel.scrollLeft = carousel.offsetWidth;
        setTimeout(() => carousel.classList.remove("no-transition"), 0);
    }

    clearTimeout(timeoutId);

    // Restart autoplay if mouse not hovering
    if (!wrapper.matches(":hover")) {
        autoPlay();
    }
}

carousel.addEventListener("scroll", infiniteScroll);

// ===== Autoplay =====
const autoPlay = () => {
    if (window.innerWidth < 800) return; // disable autoplay for small screens
    // Autoplays the carousel every 2500 milliseconds (2.5 seconds)
    timeoutId = setTimeout(() => carousel.scrollLeft += firstCardWidth, 2500);
   
}

autoPlay();

// Pause autoplay on hover
wrapper.addEventListener("mouseenter", () => clearTimeout(timeoutId));
wrapper.addEventListener("mouseleave", autoPlay);
