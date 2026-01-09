const gallery = document.getElementById("gallery");
let images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const uploadInput = document.getElementById("uploadInput");

let currentIndex = 0;

/* Lightbox */
function openLightbox(index) {
    images = document.querySelectorAll(".gallery img");
    currentIndex = index;
    lightbox.style.display = "flex";
    lightboxImg.src = images[index].src;
}

function closeLightbox() {
    lightbox.style.display = "none";
}

function changeImage(step) {
    currentIndex += step;
    if (currentIndex < 0) currentIndex = images.length - 1;
    if (currentIndex >= images.length) currentIndex = 0;
    lightboxImg.src = images[currentIndex].src;
}

/* Filter */
function filterImages(category) {
    images = document.querySelectorAll(".gallery img");
    images.forEach(img => {
        if (category === "all" || img.classList.contains(category)) {
            img.style.display = "block";
        } else {
            img.style.display = "none";
        }
    });
}

/* Upload Image */
uploadInput.addEventListener("change", function () {
    const file = this.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        const img = document.createElement("img");
        img.src = e.target.result;
        img.className = "image user";
        img.onclick = () => openLightbox(images.length);

        gallery.appendChild(img);
        images = document.querySelectorAll(".gallery img");
    };
    reader.readAsDataURL(file);
});
