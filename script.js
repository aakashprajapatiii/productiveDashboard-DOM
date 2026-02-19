
let main = document.querySelector("main");
let allcards = document.querySelectorAll(".allcards");
let rendercards = document.querySelectorAll(".rendercards");
let renderelems = document.querySelector(".renderelems");
let closebtn = document.querySelectorAll(".close");

//closebtn
closebtn.forEach(function(btn){

    btn.addEventListener("click", function(dets){

        renderelems.style.display = "none";
        rendercards[dets.target.id].style.display = "none";

    })

})

//openallfeature
function openfeature(){

        allcards.forEach(function(cards){

        cards.addEventListener("click", function(dets){

            setTimeout(() => {

                if(dets.target.id == 2){
                    renderelems.style.display = "none";
                    rendercards[dets.target.id].style.display = "none";
                    window.open("https://pianoverse.netlify.app", "_blank");
                }

                if(dets.target.id == 5){
                    fetchQuote();
                    renderelems.style.display = "block";
                    rendercards[dets.target.id].style.display = "block";
                }

                if(dets.target.id == 3 || dets.target.id == 4 || dets.target.id == 6 || dets.target.id == 7){
                    renderelems.style.display = "block";
                    rendercards[dets.target.id].style.display = "block";
                }

            }, 500);

        })

    })

}

openfeature();


//user change
let changeuserbtn = document.querySelector(".changeuserbtn");
let rendername = document.querySelector(".name");
let username;
let user;

function refetchuser(){

    user = JSON.parse(localStorage.getItem("user")) || "";
    rendername.innerHTML = user;

}

refetchuser();

//One Time User prompt for name 
if(user){
    console.log(`Hello ${user}`);
}
else{

    username = prompt("Enter Your Name : ");

    if(username == "" || username == null){
        username = "Guest";
        localStorage.setItem("user", JSON.stringify(username));
        rendername.innerHTML = username;
    }
    else{
        username = username.trim();
        localStorage.setItem("user", JSON.stringify(username));
        rendername.innerHTML = username;
    }

    refetchuser();

}


//changing user from button
changeuserbtn.addEventListener("click", function(){

    username = prompt("Enter Your Name : ");
    
    if(username == "" || username == null){
        username = "Guest";
        localStorage.setItem("user", JSON.stringify(username));
        rendername.innerHTML = username;
    }
    else{
        username = username.trim();
        localStorage.setItem("user", JSON.stringify(username));
        rendername.innerHTML = username;
    }

    refetchuser();
    refetchtododata();
    fetchTodo();
    refetchtgoalsdata();
    fetchDailyGoals();
    inputgoals();

})



//todo
let alltodo;
let form = document.querySelector(".addtodo form");
let taskinput = document.querySelector(".addtodo form input");
let descinput = document.querySelector(".addtodo form textarea");


function refetchtododata(){

    currentTodo = [];
    
    if(localStorage.getItem(`${user}currentTodo`)){
        currentTodo = JSON.parse(localStorage.getItem(`${user}currentTodo`));
    }

}

refetchtododata();


form.addEventListener("submit", function(dets){
    
    dets.preventDefault()
    currentTodo.push({title:taskinput.value,description:descinput.value,imp:false});
    localStorage.setItem(`${user}currentTodo`, JSON.stringify(currentTodo));
    taskinput.value = "";
    descinput.value = "";
    fetchTodo();
    
})



function fetchTodo(){

    alltodo = document.querySelector(".alltodo");

    let sumAllTodo = "";

    currentTodo.forEach(function(elem,idx){

        sumAllTodo = sumAllTodo + `<div id="${idx}" style="background-color: ${elem.imp ? `#3b83f65f` : `transparent`}" class="todo">
                                    
                                    <div class="top">

                                        <h3>${elem.title}</h3>
                                        <div class="allbtn">
                                            <button id="${idx}" class="important">Mark as Important</button>
                                            <button id="${idx}" class="delete">Delete</button>
                                        </div>
                                        
                                    </div>

                                    <div class="bottom">

                                        <p>${elem.description}</p>

                                    </div>

                                    <div class="effect"></div>

                                </div>`


    })

alltodo.innerHTML = sumAllTodo;

}

fetchTodo();

alltodo.addEventListener("click", function(dets){

    if(dets.target.classList.contains("important")){
        if(currentTodo[dets.target.id].imp == false){
            currentTodo[dets.target.id].imp = true;
            localStorage.setItem(`${user}currentTodo`, JSON.stringify(currentTodo));
        }
        else{
            currentTodo[dets.target.id].imp = false;
            localStorage.setItem(`${user}currentTodo`, JSON.stringify(currentTodo));
        }
        fetchTodo();
    }

    if(dets.target.classList.contains("delete")){
        currentTodo.splice(dets.target.id,1)
        localStorage.setItem(`${user}currentTodo`, JSON.stringify(currentTodo));
        fetchTodo();
    }

})



//dailygoals
let goalscontainer = document.querySelector(".goalscontainer");

let goalsdata;

function refetchtgoalsdata(){

    goalsdata = JSON.parse(localStorage.getItem(`${user}goalsdata`)) || {};

}

refetchtgoalsdata();


let hours = Array.from({length:18},function(elem,idx){

    return `${6+idx}:00 - ${7+idx}:00`;

})


function fetchDailyGoals(){

    let sumDailyGoals = "";

    hours.forEach(function(elem,idx){

        savedata = goalsdata[idx] || "";

        sumDailyGoals = sumDailyGoals + `<div id="${idx}" class="goal">
                                <p>${elem}</p>
                                <input id="${idx}" value="${savedata}" type="text" placeholder="--">
                            </div>`

    })

    goalscontainer.innerHTML = sumDailyGoals;

}

fetchDailyGoals();



function inputgoals(){

    let goalsinputs = document.querySelectorAll(".goalscontainer input");

    goalsinputs.forEach(function(goalinput){

        goalinput.addEventListener("input", function(dets){

            goalsdata[goalinput.id] = goalinput.value;
            localStorage.setItem(`${user}goalsdata`, JSON.stringify(goalsdata));

        })

    })

}

inputgoals();


//motivational
let quote = document.querySelector(".motivationwrapper .middle h1")
let author = document.querySelector(".motivationwrapper .bottom p span")

async function fetchQuote(){

    let response = await fetch("https://dummyjson.com/quotes/random");
    let data = await response.json();

    quote.innerHTML = `<span>"</span> ${data.quote} <span>"</span>`;
    author.innerHTML = data.author;

}

fetchQuote();



//pomodoro
let alltimebtn = document.querySelectorAll(".timebtn");
let allrendertimer = document.querySelectorAll(".rendertimer");
let allpagetime = document.querySelectorAll(".rendertimer p");
let allstart = document.querySelectorAll(".start");
let allpause = document.querySelectorAll(".pause");
let allreset = document.querySelectorAll(".reset");
let start0;
let start1;
let start2;
let btnindx = 0;
let totalseconds0 = 25*60;
let seconds0 = totalseconds0%60;
let totalminutes0 = totalseconds0/60;
let totalseconds1 = 5*60;
let seconds1 = totalseconds1%60;
let totalminutes1 = totalseconds1/60;
let totalseconds2 = 15*60;
let seconds2 = totalseconds2%60;
let totalminutes2 = totalseconds2/60;



//select active page and pages button
alltimebtn.forEach(function(timebtn){

    timebtn.addEventListener("click", function(dets){

        alltimebtn.forEach(function(timebtn){
            timebtn.classList.remove("active");
        })

        timebtn.classList.add("active");

        allrendertimer.forEach(function(rendertimer){
            rendertimer.style.display = "none";
        })

        allrendertimer[dets.target.id].style.display = "block";

        if(dets.target.id == 0){
            btnindx = 0;
            allstart[btnindx].style.pointerEvents = "auto";
            startbtn();
            pausebtn();
            resetbtn();
            clearInterval(start0);
            clearInterval(start1);
            clearInterval(start2);
        }
        if(dets.target.id == 1){
            btnindx = 1;
            allstart[btnindx].style.pointerEvents = "auto";
            startbtn();
            pausebtn();
            resetbtn();
            clearInterval(start0);
            clearInterval(start1);
            clearInterval(start2);
        }
        if(dets.target.id == 2){
            btnindx = 2;
            allstart[btnindx].style.pointerEvents = "auto";
            startbtn();
            pausebtn();
            resetbtn();
            clearInterval(start0);
            clearInterval(start1);
            clearInterval(start2);
        }

    })

})


//timer0
function timer0(){

    clearInterval(start0);

    start0 = setInterval(() => {
        
        totalseconds0--;
        seconds0 = totalseconds0%60;
        totalminutes0 = Math.floor(totalseconds0/60);
        allpagetime[btnindx].innerHTML = `${String(totalminutes0).padStart("2","0")}:${String(seconds0).padStart("2","0")}`;
        if(totalminutes0 == 0 && seconds0 == 0){
            clearInterval(start0);
        }

    }, 1000);

}

//timer1
function timer1(){

    clearInterval(start1);

    start1 = setInterval(() => {
        
        totalseconds1--;
        seconds1 = totalseconds1%60;
        totalminutes1 = Math.floor(totalseconds1/60);
        allpagetime[btnindx].innerHTML = `${String(totalminutes1).padStart("2","0")}:${String(seconds1).padStart("2","0")}`;
        if(totalminutes1 == 0 && seconds1 == 0){
            clearInterval(start1);
        }

    }, 1000);

}

//timer2
function timer2(){

    clearInterval(start2);

    start2 = setInterval(() => {
        
        totalseconds2--;
        seconds2 = totalseconds2%60;
        totalminutes2 = Math.floor(totalseconds2/60);
        allpagetime[btnindx].innerHTML = `${String(totalminutes2).padStart("2","0")}:${String(seconds2).padStart("2","0")}`;
        if(totalminutes2 == 0 && seconds2 == 0){
            clearInterval(start2);
        }

    }, 1000);

}


//allstartbtn
function startbtn(){

    allstart[btnindx].addEventListener("click", function(){
        
        if(btnindx == 0){
            timer0();
            allstart[btnindx].style.pointerEvents = "none";
        }

        if(btnindx == 1){
            timer1();
            allstart[btnindx].style.pointerEvents = "none";
        }

        if(btnindx == 2){
            timer2();
            allstart[btnindx].style.pointerEvents = "none";
        }

    })

}

startbtn();

//allpausebtn
function pausebtn(){

    allpause[btnindx].addEventListener("click", function(){
        
        if(btnindx == 0){
            allstart[btnindx].style.pointerEvents = "auto";
            clearInterval(start0);
        }

        if(btnindx == 1){
            allstart[btnindx].style.pointerEvents = "auto";
            clearInterval(start1);
        }

        if(btnindx == 2){
            allstart[btnindx].style.pointerEvents = "auto";
            clearInterval(start2);
        }

    })

}

pausebtn();

//allresetbtn
function resetbtn(){

    allreset[btnindx].addEventListener("click", function(){
        
        if(btnindx == 0){
            clearInterval(start0);
            allstart[btnindx].style.pointerEvents = "auto";
            totalseconds0 = 25*60;
            let seconds0 = totalseconds0%60;
            let totalminutes0 = totalseconds0/60;
            allpagetime[btnindx].innerHTML = `${String(totalminutes0).padStart("2","0")}:${String(seconds0).padStart("2","0")}`;
        }

        if(btnindx == 1){
            clearInterval(start1)
            allstart[btnindx].style.pointerEvents = "auto";
            totalseconds1 = 5*60;
            let seconds1 = totalseconds1%60;
            let totalminutes1 = totalseconds1/60;
            allpagetime[btnindx].innerHTML = `${String(totalminutes1).padStart("2","0")}:${String(seconds1).padStart("2","0")}`;
        }

        if(btnindx == 2){
            clearInterval(start2)
            allstart[btnindx].style.pointerEvents = "auto";
            totalseconds2 = 15*60;
            let seconds2 = totalseconds2%60;
            let totalminutes2 = totalseconds2/60;
            allpagetime[btnindx].innerHTML = `${String(totalminutes2).padStart("2","0")}:${String(seconds2).padStart("2","0")}`;
        }

    })

}

resetbtn();



//weather
let apikey = `33597118508b4cbda0b181951261502`;
let temp = document.querySelector(".temp");
let condition = document.querySelector(".condition");
let feeltemp = document.querySelector(".feelstemp");
let region = document.querySelector(".weatherwrapper h1");
let humidity = document.querySelector(".humidity h1");
let heatidx = document.querySelector(".heatidx h1");
let uv = document.querySelector(".uv h1");
let pressure = document.querySelector(".pressure h1");
let precipi = document.querySelector(".precipi h1");
let dew = document.querySelector(".dew h1");
let statusuv = "low";
let cityform = document.querySelector(".searchcity form");
let cityinput = document.querySelector(".searchcity input");
let city = "New Delhi";


//input city from user
cityform.addEventListener("submit", function(dets){

    dets.preventDefault();
    city = cityinput.value;
    fetchweather();
    cityinput.value = "";

})


//status checking
if(uv<2){
    statusuv = "low";
}
else if(uv<5){
    statusuv = "moderate";
}
else if(uv<7){
    statusuv = "high";
}
else if(uv<10){
    statusuv = "very high";
}
else if(uv>10){
    statusuv = "extreme";
}



//data update
async function fetchweather(){

    let response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apikey}&q=${city}`)
    let data = await response.json();
    
    temp.innerHTML = `${data.current.temp_c}<span>°C</span>`;
    condition.innerHTML = `${data.current.condition.text}`;
    condition.innerHTML = `${data.current.condition.text}`;
    feeltemp.innerHTML = `Feels like  ${data.current.feelslike_c}°C`;

    region.innerHTML = `${data.location.name}, ${data.location.region}`;
    
    humidity.innerHTML = `${data.current.humidity} <span>%</span>`;
    heatidx.innerHTML = `${data.current.heatindex_c} <span>°C</span>`;
    uv.innerHTML = `${data.current.uv} <span>${statusuv}</span>`;
    pressure.innerHTML = `${data.current.pressure_mb} <span>mBar</span>`;
    precipi.innerHTML = `${data.current.precip_mm} <span>mm</span>`;
    dew.innerHTML = `${data.current.dewpoint_c} <span>°C</span>`;

}

fetchweather();



//time and date
let time = document.querySelector(".timecontainer .time");
let date = document.querySelector(".timecontainer .date");
let day = document.querySelector(".timecontainer .day");


function fetchdateandtime(){

    const months = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
    ];
    const week = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
    ];

    var data = new Date();
    var tarik = data.getDate();
    var month = months[data.getMonth()];
    var year = data.getFullYear();
    var din = week[data.getDay()];
    var hours = data.getHours();
    var min = data.getMinutes();
    var sec= data.getSeconds();

    
    if(hours>12){
        time.innerHTML = `${String(hours-12).padStart("2","0")}:${String(min).padStart("2","0")}:${String(sec).padStart("2","0")} PM`;
    }
    else{
        time.innerHTML = `${String(hours).padStart("2","0")}:${String(min).padStart("2","0")}:${String(sec).padStart("2","0")} AM`;
    }
    
    date.innerHTML = `${tarik} ${month}, ${year}`;
    day.innerHTML = `${din}`;

}


setInterval(() => {
    
    fetchdateandtime();

}, 1000);



//mode change
let modetype = "dark";
let mode = document.querySelector(".mode");
let modebtn = document.querySelector(".modebtn");
let rootelem = document.documentElement;


modebtn.addEventListener("click", function(){

    if(modetype == "dark"){

        rootelem.style.setProperty("--bg", "#9aa3ad");
        rootelem.style.setProperty("--card", "#a5adb7");
        rootelem.style.setProperty("--primary", "#3b82f6");
        rootelem.style.setProperty("--text", "#111827");
        rootelem.style.setProperty("--muted", "#3f4a59");

        modetype = "light";
        mode.innerHTML = "Light Mode";

    }
    else{

        rootelem.style.setProperty("--bg", "#0f172a");
        rootelem.style.setProperty("--card", "#1e293b");
        rootelem.style.setProperty("--primary", "#3b82f6");
        rootelem.style.setProperty("--text", "#e5e7eb");
        rootelem.style.setProperty("--muted", "#94a3b8");

        modetype = "dark";
        mode.innerHTML = "Dark Mode";

    }

})