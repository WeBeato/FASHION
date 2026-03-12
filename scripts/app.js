let icon = document.querySelector(".header-icon");
let menu = document.querySelector(".header-menu");

icon.addEventListener("click", function () {
    if (icon.classList.contains("fa-bars")) {
        menu.style.left = 0;
        icon.classList = "fa-solid fa-xmark header-icon";
    } else {
        menu.style.left = "-16rem";
        icon.classList = "fa-solid fa-bars header-icon";
    }
});

