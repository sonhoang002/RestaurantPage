import "./css/index-style.css";
import "./css/transition-btn.css"
import "./css/transition-content.css";
import firstBoot from "./function/first-time-open";
import homePage from "./page/home";
import menuPage from "./page/menu";
import aboutPage from "./page/about";
import clearDiv from "./function/clearDiv";
import animationOrder from "./function/animation-order";

const homeContent = document.querySelector("#content");
const transitionDoor = document.createElement("div");
transitionDoor.classList.add("transition-door");
homeContent.appendChild(transitionDoor);

const homeBtn = document.querySelector("#homeBtn");
const menuBtn = document.querySelector("#menuBtn");
const aboutBtn = document.querySelector("#aboutBtn");

firstBoot.render(homeBtn, transitionDoor);

homeBtn.addEventListener("click", () => {
    animationOrder.declareOrder(homeBtn, transitionDoor);
    setTimeout(() => {
        clearDiv.unrender();
        homePage.render();
    }, 600);
});

menuBtn.addEventListener("click", () => {
    animationOrder.declareOrder(menuBtn, transitionDoor);
    setTimeout(() => {
        clearDiv.unrender();
        menuPage.render();
    }, 600);
});

aboutBtn.addEventListener("click", () => {
    animationOrder.declareOrder(aboutBtn, transitionDoor);
    setTimeout(() => {
        clearDiv.unrender();
        aboutPage.render();
    }, 600);
});
