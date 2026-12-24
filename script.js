const galleryImages = document.querySelectorAll(".gallery img");

const lightbox = document.createElement("div");
lightbox.className = "lightbox";

lightbox.innerHTML = `
    <button class="lightbox-close" aria-label="Закрыть">&times;</button>

    <button class="lightbox-prev" aria-label="Предыдущая фотография">
        ❮
    </button>

    <img class="lightbox-image" src="" alt="">

    <button class="lightbox-next" aria-label="Следующая фотография">
        ❯
    </button>

    <p class="lightbox-counter"></p>
`;

document.body.appendChild(lightbox);

const preview = lightbox.querySelector(".lightbox-image");
const counter = lightbox.querySelector(".lightbox-counter");

let currentIndex = 0;

// Показываем выбранную фотографию

function showImage(index) {
    currentIndex = (index + galleryImages.length) % galleryImages.length;

    const selectedImage = galleryImages[currentIndex];

    preview.src = selectedImage.src;
    preview.alt = selectedImage.alt;

    counter.textContent =
        `${currentIndex + 1} / ${galleryImages.length}`;
}

// Открываем фотографию

galleryImages.forEach((image, index) => {
    image.addEventListener("click", () => {
        showImage(index);
        lightbox.classList.add("is-open");
    });
});

// Следующая фотография

function nextImage() {
    showImage(currentIndex + 1);
}

// Предыдущая фотография

function previousImage() {
    showImage(currentIndex - 1);
}

// Кнопки переключения

lightbox.querySelector(".lightbox-next")
    .addEventListener("click", nextImage);

lightbox.querySelector(".lightbox-prev")
    .addEventListener("click", previousImage);

// Закрытие просмотра

function closeLightbox() {
    lightbox.classList.remove("is-open");
}

lightbox.querySelector(".lightbox-close")
    .addEventListener("click", closeLightbox);

// Закрытие нажатием на затемнённый фон

lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

// Управление клавиатурой

document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("is-open")) return;

    if (event.key === "ArrowRight") {
        nextImage();
    }

    if (event.key === "ArrowLeft") {
        previousImage();
    }

    if (event.key === "Escape") {
        closeLightbox();
    }
});



