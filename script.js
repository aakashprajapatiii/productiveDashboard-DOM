
let main = document.querySelector("main");
let allcards = document.querySelectorAll(".allcards");
let rendercards = document.querySelectorAll(".rendercards");
let renderelems = document.querySelector(".renderelems");


function openfeature(){

        allcards.forEach(function(cards){

        cards.addEventListener("click", function(dets){

            setTimeout(() => {
                renderelems.style.display = "block";
                rendercards[dets.target.id].style.display = "block";
                main.style.display = "none";
            }, 500);

        })

    })

}

openfeature();


let alltodo = document.querySelector(".alltodo");

currentTodo = [
    {
        title: "Gym jao",
        description: "cardio or chest workout with target 90kg bench press."
    },
    {
        title: "Study DSA",
        description: "solve atleat 5 question."
    },
    {
        title: "Make project React development",
        description: "make productive dashboard for tracking all growth"
    }
]

function fetchTodo(){

    let sumAllTodo = "";

    currentTodo.forEach(function(elem){

        sumAllTodo = sumAllTodo + `<div class="todo">
                                    
                                    <div class="top">

                                        <h3>${elem.title}</h3>
                                        <div class="allbtn">
                                            <button class="important">Mark as Important</button>
                                            <button class="delete">Delete</button>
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