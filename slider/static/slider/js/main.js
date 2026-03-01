$('.slider-for').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,
    asNavFor: '.slider-nav'
});

$('.slider-nav').slick({
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    asNavFor: '.slider-for',
    arrows: true,
    prevArrow:'<button class="arrow prev">←</button>',
    nextArrow:'<button class="arrow next">→</button>',
    focusOnSelect: true,
    variableWidth: false,
    responsive: [
        { 
            breakpoint:992, 
            settings:{ 
                slidesToShow:3,
                arrows: false,
                centerMode: true 
            }
        }
    ]
});

// fullscreen gallery

const images = document.querySelectorAll(".slide-image");
let currentIndex = 0;

images.forEach((img, index) => {
    img.addEventListener("click", () => {
        currentIndex = index;

        if (img.requestFullscreen) {
            img.requestFullscreen();
        }
    });
});

document.addEventListener("keydown", (e) => {

    if (!document.fullscreenElement) return;

    if (e.key === "ArrowRight") {
        currentIndex = (currentIndex + 1) % images.length;
        switchImage();
    }

    if (e.key === "ArrowLeft") {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        switchImage();
    }

    if (e.key === "Escape") {
        document.exitFullscreen();
    }
});

function switchImage(){
    const active = document.fullscreenElement;
    if (!active) return;

    const nextImg = images[currentIndex];

    active.src = nextImg.src;
}