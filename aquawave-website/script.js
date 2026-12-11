

import { getCoaches, getprograms } from "/app.js";

async function displayprograms() {

    const programs = await getprograms();

    const home_programs_grid = document.querySelector(".home-programs-grid")


    programs.forEach(function (program, index) {
        if (index > 1) {
            return

        }
        const program_card = document.createElement("div")
        program_card.className = "program-card"
        const image = document.createElement("img")
        image.src = program.image
        image.alt = "Swimming"
        const program_body = document.createElement("div")
        program_body.className = "program-body"

        const info = document.createElement("div");

        // Create Title
        const title = document.createElement("h3");
        title.textContent = program.title;

        // Create Description
        const description = document.createElement("p");
        description.textContent = program.description;

        // Create Link Container
        const linkContainer = document.createElement("div");

        // Create Link
        const link = document.createElement("a");
        link.href = `program-details.html?id=${program.documentId}`;

        link.className = "btn-dark";
        link.textContent = "View Details";

        info.appendChild(title)
        info.appendChild(description)

        linkContainer.appendChild(link)

        program_body.appendChild(info)
        program_body.appendChild(linkContainer)

        program_card.appendChild(image)
        program_card.appendChild(program_body)

        home_programs_grid.appendChild(program_card)




    })
}





async function displayCoaches() {

    const coaches = await getCoaches();

    const coaches_home_grid = document.querySelector(".coaches-home-grid");

    coaches.forEach(function (coach, index) {
        if (index > 2) {
            return
        }
        // Create Div
        const div = document.createElement("div");

        div.addEventListener("click", function () {

            window.location.href = `coach-details.html?id=${coach.documentId}`;

        });

        // Create Image
        const img = document.createElement("img");
        img.src = coach.image;
        img.alt = coach.name;
        img.className = "coach-avatar";

        // Create Name
        const h4 = document.createElement("h4");
        h4.textContent = coach.name;

        // Create Position
        const p = document.createElement("p");
        p.textContent = coach.position;

        // Append Elements
        div.appendChild(img);
        div.appendChild(h4);
        div.appendChild(p);

        // Add Div to Container
        coaches_home_grid.appendChild(div);


    })

}

displayprograms()
displayCoaches()