const slides = [
    "assets/photos/photo1.jpg",
    "assets/photos/photo2.jpg",
    "assets/photos/photo3.jpg",
    "assets/photos/photo4.jpg",
    "assets/photos/photo5.jpg"
];

let currentSlide = 0;

function startSlideshow() {

    document.getElementById("slideshow").style.display = "flex";

    const music = document.getElementById("bgMusic");
    music.play().catch(() => {});

    showSlide();
}

function showSlide() {

    document.getElementById("slide-image").src = slides[currentSlide];

    currentSlide++;

    if(currentSlide < slides.length){
        setTimeout(showSlide, 4000);
    }else{
        setTimeout(() => {
            document.getElementById("slideshow").style.display = "none";
document.getElementById("proposal-page").style.display = "flex";
        }, 4000);
    }
}