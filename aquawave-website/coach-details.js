

import { getCoaches, getprograms } from "/app.js";

let coach

async function displayCoacheDetails() {

    const coaches = await getCoaches();

    const params = new URLSearchParams(window.location.search)

    const coachId = params.get("id")

    coach = coaches.find(function (coach) {
        return `${coach.documentId}` == `${coachId}`
    })



    // const coach = coaches[coachId - 1]

    const coach_profile_top = document.querySelector(".coach-profile-top")
    const coach_main_photo = document.querySelector("img.coach-main-photo")
    coach_main_photo.src = coach.image
    coach_main_photo.alt = coach.name

    const coachName = document.querySelector(".coach-profile-top #name")
    coachName.textContent = coach.name

    const coachPosition = document.querySelector(".coach-profile-top #position")
    coachPosition.textContent = coach.position

    const coachDescription = document.querySelector(".coach-profile-top #description")
    coachDescription.textContent = coach.description

    const coach_highlights = document.querySelector('.coach-highlights')

    const yearsExperience = document.querySelector('.coach-highlights #years-Experience')
    yearsExperience.textContent = coach.experience

    const students_Trained = document.querySelector('.coach-highlights #students-Trained')
    students_Trained.textContent = coach.students

    const certified = document.querySelector('.coach-highlights #certified')
    certified.textContent = coach.certification

    const level = document.querySelector('.coach-highlights #level')
    level.textContent = coach.specialization

    const certifications_list = document.querySelector("#certifications-list")


    coach.certifications.forEach(function (certification) {
        const list_items = document.createElement("li")

        const icon = document.createElement("i");
        icon.className = "fa-solid fa-circle-check";
        list_items.appendChild(icon)
        list_items.append(certification)
        certifications_list.appendChild(list_items)

    })

    const Specialties_list = document.querySelector("#Specialties-list")


    coach.specialties.forEach(function (specialtie) {
        const list_items = document.createElement("li")

        const icon = document.createElement("i");
        icon.className = "fa-solid fa-circle-check";
        list_items.appendChild(icon)
        list_items.append(specialtie)
        Specialties_list.appendChild(list_items)

    })

    const schedule_day = document.querySelector("#schedule-day")
    schedule_day.textContent = coach.schedule.days

    const schedule_time = document.querySelector("#schedule-time")
    schedule_time.textContent = coach.schedule.time

    const qoute = document.querySelector("#qoute")
    qoute.textContent = coach.quote

    const qoute_name = document.querySelector("#qoute-name")
    qoute_name.textContent = coach.name





}

async function displayCoacheProgram() {


    const programs = await getprograms();

    const coachPrograms = programs.filter(function (program) {

        return coach.programs.some(function (coachProgram) {

            return coachProgram.name === program.title;

        });

    });

    const container = document.querySelector(".trained-programs-grid");

    coachPrograms.forEach(function (program) {

       

        const div = document.createElement("div");

        const img = document.createElement("img");
        img.src = program.image;
        img.alt = program.title;

        const h4 = document.createElement("h4");
        h4.textContent = program.title;

         div.addEventListener("click", function () {

            window.location.href = `program-details.html?id=${program.documentId}`;

        });

        div.appendChild(img);
        div.appendChild(h4);

        container.appendChild(div);

    });


}

displayCoacheDetails()

displayCoacheProgram()

