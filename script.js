let cardEl1 = document.getElementById("card1");
let cardEl2 = document.getElementById("card2");
let cardEl3 = document.getElementById("card3");

function flipCards() {
  let randomNumber1 = Math.ceil(Math.random() * 3);
  if (randomNumber1 === 1) {
    cardEl1.classList.add("animate__flipInY");
    cardEl2.classList.add("animate__flipInY");
    cardEl3.classList.add("animate__flipInY");
    cardEl1.src = "images/ace.png";
    cardEl2.src = "images/ace.png";
    cardEl3.src = "images/ace.png";
  } else if (randomNumber1 === 2) {
    cardEl1.classList.add("animate__flipInY");
    cardEl2.classList.add("animate__flipInY");
    cardEl3.classList.add("animate__flipInY");
    cardEl1.src = "images/king.png";
    cardEl2.src = "images/king.png";
    cardEl3.src = "images/king.png";
  } else if (randomNumber1 === 3) {
    cardEl1.classList.add("animate__flipInY");
    cardEl2.classList.add("animate__flipInY");
    cardEl3.classList.add("animate__flipInY");
    cardEl1.src = "images/joker.png";
    cardEl2.src = "images/joker.png";
    cardEl3.src = "images/joker.png";
  }
}