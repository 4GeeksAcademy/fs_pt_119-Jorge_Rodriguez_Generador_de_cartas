import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";



window.onload = function() {
  //write your code here
  let palos = ["♦", "♥", "♠", "♣"];
  let valores = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, "J", "Q", "K"]

  let palosRandom = Math.floor(Math.random() * palos.length);
  let valoresRandom = Math.floor(Math.random() * valores.length);



  let simboloSuperior = document.getElementById('paloSuperior');
  let simboloMedio = document.getElementById('valor');
  let simboloInferior = document.getElementById('paloInferior');

    if (palosRandom <= 1) {

    paloSuperior.style.color = 'red';
    paloInferior.style.color = 'red';
  }

  
  simboloSuperior.textContent = palos[palosRandom];
  simboloMedio.textContent = valores[valoresRandom];
  simboloInferior.textContent = palos[palosRandom];


};


