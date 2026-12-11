
import { db } from "./firebase/firebase-config.js";

import {
    collection,
    addDoc
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const programs = [

    // Program 1
    {
        id: 1,
        title: "Kids Swimming",
        description:
            "Fun & safe training for children. Build skills, gain confidence and love swimming!",

        image: "https://res.cloudinary.com/yd4fjvy3/image/upload/f_auto/q_auto/Kids_Swimming.png",

        overview:
            "Our Kids Swimming program is designed to teach children the basics of swimming in a fun and supportive environment.",

        features: [
            "Fun & engaging lessons",
            "Safe and professional training",
            "Small class sizes",
            "Progress at your own pace"
        ],

        ageGroup: "4 - 12 Years",
        level: "Beginner",
        duration: "8 Weeks",
        sessions: "3 Per Week",

        price: 99,
        currency: "$",
        pricePeriod: "Month",

        learn: [
            "Basic Techniques",
            "Breathing Skills",
            "Water Safety",
            "Confidence Building"
        ]
    },


    // Program 2
    {
        id: 2,
        title: "Adult Swimming",
        description:
            "Learn swimming with professional coaches and improve your swimming skills.",

        image: "https://res.cloudinary.com/yd4fjvy3/image/upload/f_auto/q_auto/Adult_Swimming.png",

        overview:
            "Our Adult Swimming program helps adults learn swimming from the basics or improve their existing skills.",

        features: [
            "Professional coaching",
            "Flexible training sessions",
            "Small class sizes",
            "Personalized training"
        ],

        ageGroup: "18+ Years",
        level: "All Levels",
        duration: "8 Weeks",
        sessions: "3 Per Week",

        price: 120,
        currency: "$",
        pricePeriod: "Month",

        learn: [
            "Swimming Techniques",
            "Breathing Skills",
            "Water Safety",
            "Advanced Skills"
        ]
    },


    // Program 3
    {
        id: 3,
        title: "Water Fitness",
        description:
            "Improve your fitness and health through professional water workout sessions.",

        image: "https://res.cloudinary.com/yd4fjvy3/image/upload/f_auto/q_auto/Water_Fitness.png",

        overview:
            "Our Water Fitness program combines swimming pool exercises with fitness training to improve strength, flexibility and endurance.",

        features: [
            "Full body workout",
            "Low impact exercises",
            "Professional fitness coaching",
            "Improve flexibility and endurance"
        ],

        ageGroup: "18+ Years",
        level: "Intermediate",
        duration: "6 Weeks",
        sessions: "3 Per Week",

        price: 110,
        currency: "$",
        pricePeriod: "Month",

        learn: [
            "Water Aerobics",
            "Strength Exercises",
            "Endurance Training",
            "Body Coordination"
        ]
    },


    // Program 4
    {
        id: 4,
        title: "Advanced Swimming",
        description:
            "Develop professional swimming techniques and improve your competitive performance.",

        image: "https://res.cloudinary.com/yd4fjvy3/image/upload/f_auto/q_auto/Advanced_Swimming.png",

        overview:
            "Our Advanced Swimming program is designed for experienced swimmers who want to improve speed, endurance and competitive swimming techniques.",

        features: [
            "Advanced swimming techniques",
            "Professional performance training",
            "Speed and endurance development",
            "Competitive preparation"
        ],

        ageGroup: "14+ Years",
        level: "Advanced",
        duration: "12 Weeks",
        sessions: "4 Per Week",

        price: 150,
        currency: "$",
        pricePeriod: "Month",

        learn: [
            "Advanced Swimming Strokes",
            "Speed Training",
            "Endurance Development",
            "Competition Techniques"
        ]
    }

];

const coaches = [

    // Coach 1
   
    {
    id: 1,

    name: "Ail Ahmed Soliman",
        image: "https://res.cloudinary.com/yd4fjvy3/image/upload/f_auto/q_auto/Ahmed_Mohamed.png",
    position: "Swimming Coach",

    description:
        "Ail Ahmed Soliman is a certified swimming coach with over 2 years of experience. He specializes in baby swimming, kids swimming, special needs swimming, star-level development, and competitive swimming.",

    experience: "2+",
    students: "120+",
    certification: "Certified Coach – ESF",
    specialization: "Baby, Kids, Special Needs & Competitive Swimming",

    certifications: [
        "Certified Lifeguard – IDLF",
        "First Aid & Emergency Certificate",
        "Certified Coach – ESF",
        "Certified Trainer – ESF"
    ],

    specialties: [
        "Baby Swimming",
        "Kids Swimming",
        "Special Needs Swimming",
        "Star Levels",
        "Competitive Swimming"
    ],

    programs: [
        {
            name: "Baby Swimming",
            image: "images/baby-swimming.jpg"
        },
        {
            name: "Kids Swimming",
            image: "images/kid-swimming.jpg"
        },
        {
            name: "Special Needs Swimming",
            image: "images/special-needs.jpg"
        },
        {
            name: "Rehabilitation & Physiotherapy",
            image: "images/rehabilitation.jpg"
        }
    ],

    schedule: {
        days: "Saturday - Thursday",
        time: "From 10:00 AM to 6:00 PM"
    },

    quote:
        "Every swimmer deserves the opportunity to learn, grow, and succeed."
},


    // Coach 2
    {
        id: 2,
        name: "Mohamed Ali",
        image: "https://res.cloudinary.com/yd4fjvy3/image/upload/f_auto/q_auto/Mohamed_Ali.png",
        position: "Swimming Coach",

        description:
            "Mohamed Ali is an experienced swimming coach who specializes in teaching beginners and developing swimming techniques.",

        experience: "6+",
        students: "350+",
        certification: "Certified",
        specialization: "Beginner & Intermediate",

        certifications: [
            "Swimming Coach Certification",
            "First Aid Certificate",
            "Sports Training Diploma"
        ],

        specialties: [
            "Beginner Swimming",
            "Water Fitness",
            "Water Safety"
        ],

        programs: [
            {
                name: "Beginner Swimming",
                image: "images/beginner-swimming.jpg"
            },
            {
                name: "Water Fitness",
                image: "images/water-fitness.jpg"
            }
        ],

        schedule: {
            days: "Sunday - Thursday",
            time: "From 9:00 AM to 6:00 PM"
        },

        quote:
            "Every swimmer starts with one small step."
    },


    // Coach 3
    {
        id: 3,
        name: "Sara Ahmed",
        image: "https://res.cloudinary.com/yd4fjvy3/image/upload/f_auto/q_auto/Sara_Ahmed.png",
        position: "Senior Swimming Coach",

        description:
            "Sara Ahmed specializes in teaching children and helping beginners develop swimming techniques in a safe environment.",

        experience: "5+",
        students: "300+",
        certification: "Certified",
        specialization: "Kids & Beginners",

        certifications: [
            "Swimming Instructor Certification",
            "Life Saving Certificate",
            "First Aid Certificate"
        ],

        specialties: [
            "Kids Swimming",
            "Baby Swimming",
            "Beginner Swimming",
            "Water Safety"
        ],

        programs: [
            {
                name: "Kids Swimming",
                image: "images/kid-swimming.jpg"
            },
            {
                name: "Baby Swimming",
                image: "images/baby-swimming.jpg"
            }
        ],

        schedule: {
            days: "Saturday - Wednesday",
            time: "From 10:00 AM to 5:00 PM"
        },

        quote:
            "Building confidence in water is the first step to success."
    },


    // Coach 4
    {
        id: 4,
        name: "Omar Hassan",
        image: "https://res.cloudinary.com/yd4fjvy3/image/upload/f_auto/q_auto/Omar_Hassan.png",
        position: "Fitness Swimming Coach",

        description:
            "Omar Hassan is a professional coach specializing in water fitness and advanced swimming training for adults.",

        experience: "7+",
        students: "420+",
        certification: "Certified",
        specialization: "Advanced & Fitness",

        certifications: [
            "Advanced Swimming Coach Certification",
            "Water Fitness Training Certificate",
            "First Aid Certificate"
        ],

        specialties: [
            "Water Fitness",
            "Adult Swimming",
            "Competitive Swimming",
            "Advanced Techniques"
        ],

        programs: [
            {
                name: "Water Fitness",
                image: "images/water-fitness.jpg"
            },
            {
                name: "Advanced Swimming",
                image: "images/advanced-swimming.jpg"
            }
        ],

        schedule: {
            days: "Saturday - Thursday",
            time: "From 2:00 PM to 9:00 PM"
        },

        quote:
            "Push your limits and make every movement count."
    }

];


// Get Coaches Collection
const coachesCollection = collection(db, "coaches");

const programsCollection = collection(db, "programs");


// Upload Coaches
async function uploadCoaches() {

    try {

        for (const coach of coaches) {

            const docRef = await addDoc(
                coachesCollection,
                coach
            );

            console.log(
                `${coach.name} added successfully`,
                docRef.id
            );

        }

        console.log("All coaches uploaded successfully!");

    } catch (error) {

        console.error("Upload Error:", error);

    }

}

// Upload programs
async function uploadprograms() {

    try {

        for (const program of programs) {

            const docRef = await addDoc(
                programsCollection,
                program
            );

            console.log(
                `${program.name} added successfully`,
                docRef.id
            );

        }

        console.log("All coaches uploaded successfully!");

    } catch (error) {

        console.error("Upload Error:", error);

    }

}

uploadCoaches();

uploadprograms();
