

import { getCoaches } from "/app.js";

async function displayCoaches() {

    const coaches = await getCoaches();


    const coaches_page_grid = document.querySelector(".coaches-page-grid")

    coaches.forEach(function (coach) {

        // Create Coach Card
        const card = document.createElement("div");
        card.className = "coach-card";

        // Create Image
        const img = document.createElement("img");
        img.src = coach.image;
        img.alt = coach.name;

        // Create Name
        const name = document.createElement("h3");
        name.textContent = coach.name;

        // Create Position
        const position = document.createElement("p");
        position.textContent = coach.position;

        // Create Coach Meta
        const meta = document.createElement("div");
        meta.className = "coach-meta";

        // Create Experience
        const experience = document.createElement("span");

        const trophyIcon = document.createElement("i");
        trophyIcon.className = "fa-solid fa-trophy";
        trophyIcon.style.color = "#0096c7";

        experience.appendChild(trophyIcon);
        experience.append("  " + coach.experience + " Years Experience");

        // Create Rating
        // const rating = document.createElement("span");
        // rating.textContent = `★ ${coach.rating.toFixed(1)}`;

        // Create Link
        const link = document.createElement("a");
        link.href = `coach-details.html?id=${coach.documentId}`;
        link.className = "btn-dark";
        link.textContent = "View Profile ";

        // Create Arrow Icon
        const arrowIcon = document.createElement("i");
        arrowIcon.className = "fa-solid fa-arrow-right";

        link.appendChild(arrowIcon);

        // Append Elements
        meta.appendChild(experience);
        // meta.appendChild(rating);

        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(position);
        card.appendChild(meta);
        card.appendChild(link);

        // Add Card to Container
        coaches_page_grid.appendChild(card);

    });

    // Create Coach Card Here



}

displayCoaches();



// const coaches_page_grid = document.querySelector(".coaches-page-grid")

// coaches.forEach(function (coach) {

//     // Create Coach Card
//     const card = document.createElement("div");
//     card.className = "coach-card";

//     // Create Image
//     const img = document.createElement("img");
//     img.src = coach.image;
//     img.alt = coach.name;

//     // Create Name
//     const name = document.createElement("h3");
//     name.textContent = coach.name;

//     // Create Position
//     const position = document.createElement("p");
//     position.textContent = coach.position;

//     // Create Coach Meta
//     const meta = document.createElement("div");
//     meta.className = "coach-meta";

//     // Create Experience
//     const experience = document.createElement("span");

//     const trophyIcon = document.createElement("i");
//     trophyIcon.className = "fa-solid fa-trophy";
//     trophyIcon.style.color = "#0096c7";

//     experience.appendChild(trophyIcon);
//     experience.append("  " + coach.experience + " Years Experience");

//     // Create Rating
//     // const rating = document.createElement("span");
//     // rating.textContent = `★ ${coach.rating.toFixed(1)}`;

//     // Create Link
//     const link = document.createElement("a");
//     link.href = `coach-details.html?id=${coach.id}`;
//     link.className = "btn-dark";
//     link.textContent = "View Profile ";

//     // Create Arrow Icon
//     const arrowIcon = document.createElement("i");
//     arrowIcon.className = "fa-solid fa-arrow-right";

//     link.appendChild(arrowIcon);

//     // Append Elements
//     meta.appendChild(experience);
//     // meta.appendChild(rating);

//     card.appendChild(img);
//     card.appendChild(name);
//     card.appendChild(position);
//     card.appendChild(meta);
//     card.appendChild(link);

//     // Add Card to Container
//     coaches_page_grid.appendChild(card);

// });