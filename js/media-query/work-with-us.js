/* =========================================
   BOKKU MART - RESPONSIVE IMAGE SWITCHING
========================================= */

// SELECT WORK WITH US IMAGE

const workBannerImage = document.querySelector(".work-banner img");

// SET MOBILE BREAKPOINT

const mobileScreenn = window.matchMedia("(max-width: 768px)");

// FUNCTION TO CHANGE BANNER IMAGE

function changeWorkBannerImage() {

    if (!workBannerImage) return;

    if (mobileScreenn.matches) {
        workBannerImage.src = workBannerImage.dataset.mobile;
    } else {
        workBannerImage.src = workBannerImage.dataset.desktop;
    }
}

changeWorkBannerImage()
mobileScreenn.addEventListener("change", changeWorkBannerImage);