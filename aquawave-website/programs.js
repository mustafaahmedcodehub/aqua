
import { getprograms } from "/app.js";

async function displayprograms() {

    const programs = await getprograms();

    
const programs_grid = document.querySelector(".programs-grid")

programs.forEach(function (program) {
    const program_card = document.createElement("div")
    program_card.className = "program-card"
    const image = document.createElement("img")
    image.src = program.image
    image.alt = program.title
    const program_body = document.createElement("div")
    program_body.className = "program-body"

    const info = document.createElement("div");

    // Create Title
    const title = document.createElement("h3");
    title.textContent = program.title;

    // Create Description
    const description = document.createElement("p");
    description.textContent = program.description;

    // Create Program Meta
    const programMeta = document.createElement("div");
    programMeta.className = "program-meta";

    // Create Age Span
    const ageSpan = document.createElement("span");

    const ageIcon = document.createElement("i");
    ageIcon.className = "fa-solid fa-users";

    ageSpan.appendChild(ageIcon);
    ageSpan.append(" " + program.ageGroup);

    // Create Level Span
    const levelSpan = document.createElement("span");

    const levelIcon = document.createElement("i");
    levelIcon.className = "fa-solid fa-signal";

    levelSpan.appendChild(levelIcon);
    levelSpan.append(" " + program.level);

    // Add Spans to Meta
    programMeta.appendChild(ageSpan);
    programMeta.appendChild(levelSpan);

    // Add Meta to Info

    // Create Link Container
    const linkContainer = document.createElement("div");

    // Create Link
    const link = document.createElement("a");
    link.href = `program-details.html?id=${program.documentId}`;
    link.className = "btn-dark";
    // link.textContent = "View Details";
    const link_icon = document.createElement("i");
    link_icon.className = "fa-solid fa-users";

    link.append("View Details ")
    link.appendChild(link_icon)

    info.appendChild(title)
    info.appendChild(description)
    info.appendChild(programMeta);


    linkContainer.appendChild(link)


    program_body.appendChild(info)
    program_body.appendChild(linkContainer)

    program_card.appendChild(image)
    program_card.appendChild(program_body)

    programs_grid.appendChild(program_card)



})




}

displayprograms()