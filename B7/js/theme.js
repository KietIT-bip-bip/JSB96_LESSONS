// lay phim de bat su kien chuyen mau nen
const theme_btn = document.getElementById("theme-btn");

// bat su kien click cho nut chuyen mau nen
theme_btn.addEventListener("click", function () {
    // chuyen theme
    // NOTE: document.documentElement: lay toan bo tag trong html de tim kieems
    const current_theme = document.documentElement.getAttribute("data-bs-theme");
            
    // kiem tra mau hien tai
    if (current_theme === "light") {
        // chuyen sang dark
        document.documentElement.setAttribute("data-bs-theme", "dark");
        theme_btn.innerText = "Dark";
    } else {
        // chuyen sang light
        document.documentElement.setAttribute("data-bs-theme", "light");
        theme_btn.innerText = "Light";
    }
})