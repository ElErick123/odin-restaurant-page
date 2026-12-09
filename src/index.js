import "./styles.css";
import { loadHomePage } from "./home.js";
import { loadMenuPage } from "./menu.js";
import { loadAboutPage } from "./about.js";

(() => {
    const content = document.getElementById("content");
    const tabButtons = document.querySelectorAll(".tab-button");
    loadHomePage();

    const refreshContent = (e) => {
        content.textContent = "";
        if (e.target.textContent === "Home") loadHomePage();
        if (e.target.textContent === "Menu") loadMenuPage();
        if (e.target.textContent === "About") loadAboutPage();
    }

    tabButtons.forEach((button) => {
        button.addEventListener("click", refreshContent);
    })
})();