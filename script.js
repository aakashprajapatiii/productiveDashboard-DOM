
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