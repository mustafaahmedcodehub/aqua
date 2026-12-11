// import { app, db } from "./firebase/firebase-config.js";

// // Test Firebase connection
// console.log("Firebase App:", app);
// console.log("Firestore Database:", db);

// console.log("AquaWave connected to Firebase successfully!");



// import { db } from "./firebase/firebase-config.js";

// import {
//     collection,
//     getDocs
// } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";


// // 1. Load Coaches from Firebase
// async function loadCoaches() {

//     try {

//         console.log("Loading coaches from Firebase...");

//         const coachesCollection = collection(db, "coaches");

//         const snapshot = await getDocs(coachesCollection);

//         const coaches = snapshot.docs.map(function(doc) {

//             return {
//                 ...doc.data(),
//                 documentId: doc.id
//             };

//         });

//         // Save data locally
//         sessionStorage.setItem(
//             "coaches",
//             JSON.stringify(coaches)
//         );

//         console.log("Coaches loaded successfully!");

//         return coaches;

//     } catch(error) {

//         console.error("Error loading coaches:", error);

//         return [];

//     }

// }


// // 2. Get Coaches from Local Storage or Firebase
// export async function getCoaches() {

//     // Check Local Storage
//     const localCoaches = sessionStorage.getItem("coaches");

//     // If data exists
//     if(localCoaches) {

//         console.log("Getting coaches from Session Storage");

//         return JSON.parse(localCoaches);

//     }

//     // If data doesn't exist
//     console.log("No local coaches found");

//     return await loadCoaches();

// }

// // 1. Load programs from Firebase
// async function loadprograms() {

//     try {

//         console.log("Loading coaches from Firebase...");

//         const programsCollection = collection(db, "programs");

//         const snapshot = await getDocs(programsCollection);

//         const programs = snapshot.docs.map(function(doc) {

//             return {
//                 ...doc.data(),
//                 documentId: doc.id
//             };

//         });

//         // Save data locally
//         sessionStorage.setItem(
//             "programs",
//             JSON.stringify(programs)
//         );

//         console.log("programs loaded successfully!");

//         return programs;

//     } catch(error) {

//         console.error("Error loading programs:", error);

//         return [];

//     }

// }

// // 2. Get programs from Local Storage or Firebase
// export async function getprograms() {

//     // Check Local Storage
//     const localprograms = sessionStorage.getItem("programs");

//     // If data exists
//     if(localprograms) {

//         console.log("Getting programs from Session Storage");

//         return JSON.parse(localprograms);

//     }

//     // If data doesn't exist
//     console.log("No local programs found");

//     return await loadprograms();

// }



// // 3. Execute
// getCoaches()

// getprograms()





import { db } from "./firebase/firebase-config.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";


// 1. Load Coaches from Firebase
async function loadCoaches() {

    try {

        console.log("Loading coaches from Firebase...");

        const coachesCollection = collection(db, "coaches");

        const snapshot = await getDocs(coachesCollection);

        const coaches = snapshot.docs.map(function(doc) {

            return {
                ...doc.data(),
                documentId: doc.id
            };

        });

        sessionStorage.setItem("coaches", JSON.stringify(coaches));

        sessionStorage.setItem("coachesLastUpdate", Date.now());

        console.log("Coaches loaded successfully!");

        return coaches;

    } catch(error) {

        console.error("Error loading coaches:", error);

        return [];

    }

}


// 2. Get Coaches from Session Storage or Firebase
export async function getCoaches() {

    const localCoaches = sessionStorage.getItem("coaches");

    const lastUpdate = sessionStorage.getItem("coachesLastUpdate");

    if(localCoaches && lastUpdate) {

        const elapsedTime = Date.now() - Number(lastUpdate);

        if(elapsedTime < 60 * 1000) {

            console.log("Getting coaches from Session Storage");

            return JSON.parse(localCoaches);

        }

    }

    console.log("Loading coaches from Firebase");

    return await loadCoaches();

}


// 3. Load Programs from Firebase
async function loadprograms() {

    try {

        console.log("Loading programs from Firebase...");

        const programsCollection = collection(db, "programs");

        const snapshot = await getDocs(programsCollection);

        const programs = snapshot.docs.map(function(doc) {

            return {
                ...doc.data(),
                documentId: doc.id
            };

        });

        sessionStorage.setItem("programs", JSON.stringify(programs));

        sessionStorage.setItem("programsLastUpdate", Date.now());

        console.log("Programs loaded successfully!");

        return programs;

    } catch(error) {

        console.error("Error loading programs:", error);

        return [];

    }

}


// 4. Get Programs from Session Storage or Firebase
export async function getprograms() {

    const localprograms = sessionStorage.getItem("programs");

    const lastUpdate = sessionStorage.getItem("programsLastUpdate");

    if(localprograms && lastUpdate) {

        const elapsedTime = Date.now() - Number(lastUpdate);

        if(elapsedTime < 60 * 1000) {

            console.log("Getting programs from Session Storage");

            return JSON.parse(localprograms);

        }

    }

    console.log("Loading programs from Firebase");

    return await loadprograms();

}


// 5. Execute
getCoaches();

getprograms();


// 6. Refresh Every Minute
setInterval(function() {

    loadCoaches();

    loadprograms();

}, 60 * 1000);
