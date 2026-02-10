// DROP DOWN
const submitButton = document.querySelector("#submit");
const dropDown = document.querySelector(".dropdownBox");
const ddchest =document.querySelector(".chestDd");
const bdarms = document.querySelector(".armsBd");
const ddback = document.querySelector(".backDd");
const search = document.querySelector("#exercise");
const legs = document.querySelector("#leg");
const body = document.querySelectorAll(".dropdownBox");

console.log(legs)
// WORKOUT ROUTINE
const workOut = document.querySelector("#workOut");
const quads = document.querySelector("#quads");
const muscle = document.querySelectorAll(".muscle")
const workoutPlan = (e) => {
    const dropDown = e.target.value.toLowerCase();
    muscle.forEach(muscles => muscles.classList.add('hidden'));
    console.log(dropDown)
    if(dropDown == "quads") {
        document.querySelector("#quads").classList.remove("hidden");
    }
    else if (dropDown == "glutes") {
        document.querySelector("#glutes").classList.remove("hidden");
    }
    else if (dropDown == "hamstrings") {
        document.querySelector("#hamstrings").classList.remove("hidden");
    }
    else if (dropDown == "fullleg") {
        document.querySelector("#fullLeg").classList.remove("hidden");
    }
};
// CHEST
const workoutPlanb = (e) => {
    const ddchest = e.target.value.toLowerCase();
    muscle.forEach(muscles => muscles.classList.add('hidden'));
    console.log(ddchest)
    if(ddchest == "upper") {
        document.querySelector("#upper").classList.remove("hidden");
    }
    else if (ddchest == "middle"){
        document.querySelector("#middle").classList.remove("hidden");
    }
    else if (ddchest == "lower") {
        document.querySelector("#lower").classList. remove("hidden"); 
    }
    else if (ddchest == "full") {
        document.querySelector("#full").classList. remove("hidden"); 
    }

};
// ARMS
const workoutPlanc = (e) => {
    const bdarms = e.target.value.toLowerCase();
    muscle.forEach(muscles => muscles.classList.add('hidden'));
    console.log(bdarms)
    if(bdarms == "biceps") {
        document.querySelector("#biceps").classList.remove("hidden");
    }
    else if (bdarms == "triceps"){
        document.querySelector("#triceps").classList.remove("hidden");
    }
    else if (bdarms == "fullarm") {
        document.querySelector("#fullarm").classList. remove("hidden"); 
    }
};
// UPPER BODY
const workoutPland = (e) => {
    const ddback = e.target.value.toLowerCase();
    muscle.forEach(muscles => muscles.classList.add('hidden'));
    console.log(ddback)
    if(ddback == "back") {
        document.querySelector("#back").classList.remove("hidden");
    }
    else if (ddback == "shoulders"){
        document.querySelector("#shoulders").classList.remove("hidden");
    }
    else if (ddback == "fullup") {
        document.querySelector("#fullup").classList. remove("hidden"); 
    }
};

// DROP DOWN
const muscleGroup = (e) => {
    muscle.forEach(muscles => muscles.classList.add('hidden'));
    const name = e.target.value.toLowerCase();
    body.forEach(box => box.classList.add('hidden'));
    console.log(legs)
    if(name == "legs") {
        document.querySelector("#leg").classList.remove("hidden");
        console.log(legs)
    } 
    
    else if(name == "chest") {
        document.querySelector("#chest").classList.remove("hidden");
    } 
    else if (name == "arms") {
        document.querySelector("#arms").classList.remove("hidden");
    }
    else if (name == "upper body") {
        document.querySelector("#upperBody").classList.remove("hidden");
    }
    document.querySelector("#workOut").classList.remove("hidden");
    workoutPlan()
}

const remove = (e) => {
    muscle.forEach(muscles => muscles.classList.add('hidden'));
    body.forEach(box => box.classList.add('hidden'));
}

search.addEventListener('focus', remove);

search.addEventListener('change', muscleGroup);



dropDown.addEventListener('change', workoutPlan);

ddchest.addEventListener('change', workoutPlanb);

bdarms.addEventListener('change', workoutPlanc);

ddback.addEventListener('change', workoutPland);