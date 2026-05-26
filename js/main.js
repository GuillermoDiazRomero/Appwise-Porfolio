import { proyectosData } from "./projects.js";
import { loadProjects } from "./cards.js";
import "./modal.js";

loadProjects(proyectosData);

const menuToggle = document.getElementById("menu-open");

menuToggle.addEventListener("click", () => {
    const navMenu = document.getElementById("nav-menu");
    navMenu.classList.toggle("active");
});