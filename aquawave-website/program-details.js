

import { getCoaches , getprograms } from "/app.js";

let program

async function displayprograms() {
    const programs = await getprograms();

    const params = new URLSearchParams(window.location.search)

    const programId = params.get("id")

     program = programs.find(function (program) {
        return `${program.documentId}` == `${programId}`
    })

    const img_coach = document.querySelector(".details-grid .details-img ")
    img_coach.src = program.image


    const title_hero = document.querySelector(".hero-details h1")
    title_hero.textContent = `${program.title}`

    const description_hero = document.querySelector(".hero-details p")
    description_hero.textContent = `${program.description}`


    const overview_card = document.querySelector(".overview-card p")
    overview_card.textContent = `${program.overview}`

    const check_list = document.querySelector(".check-list")


    program.features.forEach(function (feature) {
        const list_items = document.createElement("li")

        const icon = document.createElement("i");
        icon.className = "fa-solid fa-circle-check";
        list_items.appendChild(icon)
        list_items.append(feature)
        check_list.appendChild(list_items)

    })


    const specs_list = document.querySelectorAll(".specs-list li span")
    specs_list[0].textContent = program.ageGroup
    specs_list[1].textContent = program.level
    specs_list[2].textContent = program.duration
    specs_list[3].textContent = program.sessions

    const price_box = document.querySelectorAll(".price-box span")
    price_box[0].textContent = `$ ${program.price}`

    const learn_grid = document.querySelector(".learn-grid")
    program.learn.forEach(function (oneLearn, index) {

        const learn_item = document.createElement('div')
        const learn_circle = document.createElement('div')
        learn_circle.className = "learn-circle"
        const learn_circle_icon = document.createElement('i')
        learn_circle_icon.className = "learn-circle-icon"
        learn_circle_icon.textContent = `${index + 1}`
        learn_circle.appendChild(learn_circle_icon)
        const text = document.createElement('h4')
        text.textContent = oneLearn
        learn_item.appendChild(learn_circle)
        learn_item.appendChild(text)
        learn_grid.appendChild(learn_item)



    })

}

async function displayCoacheDetails() {

    const coaches = await getCoaches();


    const coachhes_program = coaches.filter(function (coach) {
       const coachPrograms = coach.programs.map(function(program){
            return program.name

        })
        return coachPrograms.includes(program.title)

    })
    const coaches_photos = document.querySelector(".coaches-photos")

    coachhes_program.forEach(function(coach,index){
        if(index>2){return}
        const img = document.createElement("img")
        img.src = coach.image
        img.alt = coach.name
        coaches_photos.appendChild(img)

    })


}

displayprograms()

displayCoacheDetails()













