   const slides = document.querySelectorAll(".slides img");
let slideIndex = 0;

// slides.forEach((tab) {
   
// })
// console.log(slides)
// console.log(slides.length)
// console.log(slides[slideIndex]);

let intervalId = null

document.addEventListener("DOMContentLoaded", initializeSlider)


function initializeSlider () {

    if (slides.length > 0) {
        slides[slideIndex].classList.add("displaySlide"); 

    intervalId = setInterval(nextSlide, 5000);
    }

}

function showSlider (index) {

    if (index  >= slides.length) {
        slideIndex = 0;
    }
    else if (index < 0){
        slideIndex = slides.length
    }
    slides.forEach (function(slide) {
        slide.classList.remove("displaySlide")
    });
    slides[slideIndex].classList.add("displaySlide"); 
}


function previousSlide () {
    slideIndex = slideIndex - 1;
    showSlider (slideIndex);
} 


function nextSlide () {
    slideIndex = slideIndex + 1;
    showSlider (slideIndex);
}