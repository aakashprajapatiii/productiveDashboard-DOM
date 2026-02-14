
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

                if(dets.target.id == 5){
                    fetchQuote();
                    renderelems.style.display = "block";
                    rendercards[dets.target.id].style.display = "block";
                }

                renderelems.style.display = "block";
                rendercards[dets.target.id].style.display = "block";

            }, 500);

        })

    })

}

openfeature();




//todo
let alltodo;
let form = document.querySelector(".addtodo form");
let taskinput = document.querySelector(".addtodo form input");
let descinput = document.querySelector(".addtodo form textarea");

currentTodo = [];

if(localStorage.getItem("currentTodo")){
    currentTodo = JSON.parse(localStorage.getItem("currentTodo"));
}

form.addEventListener("submit", function(dets){
    
    dets.preventDefault()
    currentTodo.push({title:taskinput.value,description:descinput.value,imp:false});
    localStorage.setItem("currentTodo", JSON.stringify(currentTodo));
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
            localStorage.setItem("currentTodo", JSON.stringify(currentTodo));
        }
        else{
            currentTodo[dets.target.id].imp = false;
            localStorage.setItem("currentTodo", JSON.stringify(currentTodo));
        }
        fetchTodo();
    }

    if(dets.target.classList.contains("delete")){
        currentTodo.splice(dets.target.id,1)
        localStorage.setItem("currentTodo", JSON.stringify(currentTodo));
        fetchTodo();
    }

})



//dailygoals
let goalscontainer = document.querySelector(".goalscontainer")
let goalsdata = JSON.parse(localStorage.getItem("goalsdata")) || {};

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



let goalsinputs = document.querySelectorAll(".goalscontainer input");

goalsinputs.forEach(function(goalinput){

    goalinput.addEventListener("input", function(dets){

        goalsdata[goalinput.id] = goalinput.value;
        localStorage.setItem("goalsdata", JSON.stringify(goalsdata));

    })

})


//motivational
let quote = document.querySelector(".motivationwrapper .middle h1")
let author = document.querySelector(".motivationwrapper .bottom p span")

async function fetchQuote(){

    let response = await fetch("http://api.quotable.io/random");
    let data = await response.json();

    quote.innerHTML = `<span>"</span> ${data.content} <span>"</span>`;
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
let start;
let btnindx = 0;
let totalseconds = 25*60;
let seconds = totalseconds%60;
let totalminutes = totalseconds/60;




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
            totalseconds = 25*60;
            seconds = totalseconds%60;
            totalminutes = totalseconds/60;
            btnindx = 0;
            startbtn();
            clearInterval(start);
        }
        if(dets.target.id == 1){
            totalseconds = 5*60;
            seconds = totalseconds%60;
            totalminutes = totalseconds/60;
            btnindx = 1;
            startbtn();
            clearInterval(start);
        }
        if(dets.target.id == 2){
            totalseconds = 15*60;
            seconds = totalseconds%60;
            totalminutes = totalseconds/60;
            btnindx = 2;
            startbtn();
            clearInterval(start);
        }

    })

})


function timer(){

    clearInterval(start);

    start = setInterval(() => {
        
        totalseconds--;
        seconds = totalseconds%60;
        totalminutes = Math.floor(totalseconds/60);
        allpagetime[btnindx].innerHTML = `${totalminutes}:${seconds}`;
        console.log(totalseconds)
        console.log(totalminutes)
        if(totalminutes == 0 && seconds == 0){
            clearInterval(start);
        }

    }, 1000);

}


function startbtn(){

    allstart[btnindx].addEventListener("click", function(){
        timer();
    })

}

startbtn();