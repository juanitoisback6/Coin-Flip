let answerO = document.getElementById("answerO");
let face = document.getElementById("face");

let tail = document.getElementById("tail");

let btnSubmit = document.getElementById("btnSubmit");

face.classList.add("hide");
tail.classList.add("hide");

let num;   

function flip () {

num = Math.random();


if (num > 0.5) {
          answerO.textContent = "Heads";
  console.log("Heads");
  face.classList.remove("hide");
   face.classList.add("appears");
tail.classList.add("hide");
} else {
  console.log("Tails");
  answerO.textContent = "Tails";
  face.classList.add("hide");
  tail.classList.add("appears");
tail.classList.remove("hide");  
}

}


btnSubmit.addEventListener("click", flip )