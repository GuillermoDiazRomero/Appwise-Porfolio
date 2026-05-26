const projectContent = document.getElementById("proyectos");

export function loadProjects(datos) {
    let content = "";
    datos.sort((a, b) => b.anio - a.anio).forEach((p, index) => {
        content +=
            `<div class="project-card ${index % 2 === 0 ? 'project-blue' : 'project-red'}" onclick="openDescription(${p.id})">
                    <h4 class="card-title">${p.nombre} (${p.tipo})</h4>
                    <p class="card-year">${p.anio}</p>
            </div>`;
    });

    projectContent.innerHTML = content;
}

