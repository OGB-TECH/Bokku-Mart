/* =========================================
   BOKKU MART - RESPONSIVE IMAGE SWITCHING
========================================= */

// SELECT ALL HERO SLIDER IMAGES

const heroImages = document.querySelectorAll(".hero-slide img");

// SET MOBILE BREAKPOINT

const mobileScreen = window.matchMedia("(max-width: 768px)");


// FUNCTION TO CHANGE HERO IMAGES

function changeHeroImages() {

    heroImages.forEach((image) => {

        const desktopImage = image.dataset.desktop;
        const mobileImage = image.dataset.mobile;

        if (mobileScreen.matches) {
            image.src = mobileImage;
        } else {
            image.src = desktopImage;
        }

    });

}


// RUN WHEN THE PAGE LOADS

changeHeroImages();


// RUN WHEN THE SCREEN SIZE CHANGES

mobileScreen.addEventListener("change", changeHeroImages);