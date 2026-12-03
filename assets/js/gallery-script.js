
document.addEventListener("DOMContentLoaded", () => {

  // Select the gallery elements
  const galleryImages = document.querySelectorAll("[data-lightbox]");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const closeButton = document.getElementById("lightbox-close");

  // Stop if the gallery elements are not present
  if (!lightbox || !lightboxImage || !closeButton) {
    return;
  }

  // Open the lightbox when a gallery image is clicked
  galleryImages.forEach((image) => {
    image.addEventListener("click", (event) => {
      event.preventDefault();

      lightboxImage.src = image.href;
      lightboxImage.alt = image.querySelector("img")?.alt || "Enlarged gallery image";

      lightbox.classList.remove("hidden");
      lightbox.classList.add("flex");

      document.body.style.overflow = "hidden";
    });
  });

  // Close the lightbox
  function closeLightbox() {
    lightbox.classList.add("hidden");
    lightbox.classList.remove("flex");

    lightboxImage.src = "";
    document.body.style.overflow = "";
  }

  // Close using the X button
  closeButton.addEventListener("click", closeLightbox);

  // Close when clicking outside the enlarged image
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  // Close using the Escape key
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      !lightbox.classList.contains("hidden")
    ) {
      closeLightbox();
    }
  });

});
