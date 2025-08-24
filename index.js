document.addEventListener("DOMContentLoaded", () => {
    const shareButton = document.getElementById("share-button");
    const sharePopup = document.getElementById("share-popup");
    const userSection = document.getElementById("user-section");

    shareButton.addEventListener("click", () => {
        // if (userSection) {
        //     userSection.style.marginBottom = "6px";
        // }

        // userSection.classList.toggle("pb-5");
        shareButton.classList.toggle("bg-[#ecf2f8]");
        shareButton.classList.toggle("text-[#6d7f97]");
        shareButton.classList.toggle("bg-[#6d7f97]");
        shareButton.classList.toggle("text-white");
        sharePopup.classList.toggle("hidden");
    });
});
