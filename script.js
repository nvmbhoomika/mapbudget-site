// ===============================
// MapBudget - script.js
// ===============================

// Budget Slider
const budget = document.getElementById("budget");
const budgetValue = document.getElementById("budgetValue");

if (budget) {
    budget.addEventListener("input", () => {
        budgetValue.innerText = "₹ " + budget.value;
    });
}

// ----------------------------
// Smooth Scroll
// ----------------------------

document.querySelectorAll("a[href^='#']").forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

// ----------------------------
// Reveal Animation
// ----------------------------

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll("section,.trip-card,.feature,.activity-card,.package-card").forEach(el=>{

el.classList.add("hidden");

observer.observe(el);

});

// ----------------------------
// Find Trip Button
// ----------------------------

const tripBtn=document.getElementById("findTrip");

if(tripBtn){

tripBtn.addEventListener("click", async ()=>{

const city=document.getElementById("city").value;

const people=document.getElementById("people").value;

const days=document.getElementById("days").value;

const budget=document.getElementById("budget").value;

const activity=document.querySelector("input[name='activity']:checked");

const package=document.querySelector("input[name='package']:checked");

if(city==="" || people==="" || days==="" || !activity || !package){

alert("Please complete all details 😊");

return;

}

let packageCost=0;

switch(package.value){

case "Budget":

packageCost=12000;

break;

case "Comfort":

packageCost=20000;

break;

case "Luxury":

packageCost=35000;

break;

}

let perPerson = Math.round(packageCost / people);

const tripData = {
    city,
    people: Number(people),
    days,
    activity: activity.value,
    package: package.value,
    groupCost: packageCost,
    perPerson
};

// Always keep a local copy so pages still work if the API is unreachable
localStorage.setItem("city", tripData.city);
localStorage.setItem("people", tripData.people);
localStorage.setItem("days", tripData.days);
localStorage.setItem("activity", tripData.activity);
localStorage.setItem("package", tripData.package);
localStorage.setItem("groupCost", tripData.groupCost);
localStorage.setItem("perPerson", tripData.perPerson);

tripBtn.disabled = true;
tripBtn.innerText = "Finding your trip... ⏳";

try{

    // Save the trip to the backend so it has a permanent shareable id
    const response = await fetch(`${API_BASE_URL}/api/trips`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tripData)
    });

    if(!response.ok){
        throw new Error("Backend responded with an error");
    }

    const savedTrip = await response.json();

    // Remember the id so trip-summary.html can fetch fresh data from the backend
    localStorage.setItem("tripId", savedTrip._id);

}catch(err){

    console.warn("Could not reach the backend, continuing with local data only:", err);
    localStorage.removeItem("tripId");

}

// Open the summary page either way
window.location.href = "trip-summary.html";

});

}


// ----------------------------
// Floating Hero Animation
// ----------------------------

const hero=document.querySelector(".hero-content");

window.addEventListener("mousemove",(e)=>{

let x=(window.innerWidth/2-e.pageX)/40;

let y=(window.innerHeight/2-e.pageY)/40;

if(hero){

hero.style.transform=`translate(${x}px,${y}px)`;

}

});

// ----------------------------
// Card Hover Effect
// ----------------------------

document.querySelectorAll(".trip-card").forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-12px) scale(1.03)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px) scale(1)";

});

});

// ----------------------------
// Loading Screen
// ----------------------------

window.addEventListener("load",()=>{

const loader=document.createElement("div");

loader.innerHTML="🌍";

loader.style.position="fixed";
loader.style.inset="0";
loader.style.background="#081120";
loader.style.display="flex";
loader.style.alignItems="center";
loader.style.justifyContent="center";
loader.style.fontSize="60px";
loader.style.zIndex="99999";
loader.style.transition="1s";

document.body.appendChild(loader);

setTimeout(()=>{

loader.style.opacity="0";

setTimeout(()=>{

loader.remove();

},1000);

},1200);

});

// ----------------------------
// Random Student Quotes
// ----------------------------

const quotes=[

"✨ Travel Smart. Split the Bill. Make Memories.",

"🏔 Mountains are calling!",

"🎒 Backpack. Explore. Repeat.",

"☕ Collect Moments, Not Expenses.",

"🌄 Every Trip Starts With One Click."

];

setInterval(()=>{

const heroText=document.querySelector(".hero p");

if(heroText){

heroText.innerHTML=quotes[Math.floor(Math.random()*quotes.length)];

}

},5000);

// ----------------------------
// Hidden Animation CSS
// ----------------------------

const style=document.createElement("style");

style.innerHTML=`

.hidden{

opacity:0;

transform:translateY(60px);

transition:1s;

}

.show{

opacity:1;

transform:translateY(0);

}

`;

document.head.appendChild(style);


// ===============================
// End
// ===============================

