import "./styles.css";
import { initialLoad } from "./home";
import { menuLoad } from "./menu";
import { aboutLoad } from "./about";

const homeButton = document.querySelector(".home-button")
const menuButton = document.querySelector(".menu-button")
const aboutButton = document.querySelector(".about-button")
initialLoad();

homeButton.addEventListener("click", () => {
    initialLoad();
})
menuButton.addEventListener("click", () => {
    menuLoad();
})
aboutButton.addEventListener("click", () => {
    aboutLoad()
})


