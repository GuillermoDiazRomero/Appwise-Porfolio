import { proyectosData } from "./projects.js";

export function openDescription(id) {
    const project = proyectosData.find(p => p.id === id);

    if (!project) {
        window.alert("Error al buscar el proyecto con id: " + id);
        return;
    }

    let links = ""
    if (project.github) {
        links += `<a href="${project.github}" target="_blank" class="modal-link">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 0C4.477 0 0 4.59 0 10.253c0 4.529 2.862 8.371 6.833 9.728.507.101.687-.219.687-.492 0-.338-.012-1.442-.012-2.814 0-.956.32-1.58.679-1.898-2.227-.254-4.567-1.121-4.567-5.059 0-1.12.388-2.034 1.03-2.752-.104-.259-.447-1.302.098-2.714 0 0 .838-.275 2.747 1.051A9.41 9.41 0 0 1 10 4.958c.85.004 1.706.118 2.505.345 1.909-1.326 2.747-1.051 2.747-1.051.545 1.412.202 2.455.098 2.714.642.718 1.03 1.632 1.03 2.752 0 3.938-2.34 4.805-4.567 5.059.359.318.679.942.679 1.898 0 1.372-.012 2.476-.012 2.814 0 .273.18.593.687.492C17.138 18.624 20 14.782 20 10.253 20 4.59 15.523 0 10 0Z"/>
                </svg>
        </a>`;
    }
    if (project.url) {
        links += `<a href="${project.url}" target="_blank" class="modal-link">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M9.838 18.447c.172.322.345.613.509.87a9.024 9.024 0 0 1-4.319-2.779c.694-.39 1.582-.795 2.65-1.091.303 1.19.731 2.195 1.16 3Zm1.324-.706c-.373-.699-.746-1.571-1.015-2.605A13.06 13.06 0 0 1 12 15c.656 0 1.274.05 1.854.136-.269 1.034-.643 1.907-1.016 2.605-.299.56-.596 1.008-.838 1.335-.242-.327-.54-.775-.838-1.335ZM9.75 12c0 .584.039 1.139.109 1.662A12.65 12.65 0 0 1 12 13.5c.759 0 1.473.059 2.141.162.07-.524.109-1.078.109-1.662s-.039-1.138-.109-1.662A12.65 12.65 0 0 1 12 10.5c-.759 0-1.473-.059-2.141-.162A12.576 12.576 0 0 0 9.75 12Zm-1.363-1.971A14.3 14.3 0 0 0 8.25 12c0 .695.05 1.352.137 1.971-1.274.342-2.328.824-3.144 1.288A7.456 7.456 0 0 1 4.5 12c0-1.168.267-2.274.743-3.259.816.464 1.87.946 3.144 1.288Zm1.76-1.164A13.06 13.06 0 0 0 12 9c.656 0 1.274-.05 1.854-.136-.269-1.034-.643-1.907-1.016-2.605-.299-.56-.596-1.008-.838-1.335-.242.327-.54.775-.838 1.335-.373.699-.746 1.572-1.015 2.606Zm5.466 1.164c.087.619.137 1.277.137 1.971s-.05 1.352-.137 1.971c1.274.342 2.328.824 3.144 1.288.476-.986.743-2.091.743-3.259s-.267-2.274-.743-3.259c-.816.464-1.87.946-3.144 1.288Zm2.359-2.567c-.694.39-1.582.795-2.65 1.091-.303-1.19-.731-2.195-1.16-3-.172-.322-.345-.613-.509-.87a9.024 9.024 0 0 1 4.319 2.779ZM8.678 8.553c-1.068-.296-1.956-.701-2.65-1.091a9.024 9.024 0 0 1 4.319-2.779c-.164.257-.337.548-.509.87-.429.805-.857 1.81-1.16 3Zm6.644 6.894c-.303 1.19-.731 2.195-1.16 3-.172.322-.345.613-.509.87a9.024 9.024 0 0 0 4.319-2.779c-.694-.39-1.582-.795-2.65-1.091ZM12 21c4.971 0 9-4.029 9-9s-4.029-9-9-9-9 4.029-9 9 4.029 9 9 9Z" />
                </svg>
        </a>`;
    }

    if (project.nombre === "PhonoTuc Store") {
        document.querySelector(".modal-img").innerHTML =
            `<iframe 
                src="${project.url}" 
                class="modal-iframe"
                loading="lazy"
                allowfullscreen>
            </iframe>`
    }
    else {
        document.querySelector(".modal-img").innerHTML = `<img src="${project.imagen ? project.imagen : "assets/img/no-image.png"}" alt="Imagen de ${project.nombre}">`
    }
    const spans = project.tecnologias.map(t => `<span>${t}</span>`).join("");

    document.querySelector(".modal-type").textContent = project.tipo;
    document.querySelector(".modal-links").innerHTML = links;
    document.querySelector(".modal-title").textContent = project.nombre;
    document.querySelector(".modal-description").textContent = project.descripcion;
    document.querySelector(".modal-tech").innerHTML = spans;

    document.getElementById("modal").classList.add("active");
}

export function closeDescription() {
    document.getElementById("modal")
        .classList.remove("active");
}

window.openDescription = openDescription;
window.closeDescription = closeDescription;



