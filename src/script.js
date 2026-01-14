"use strict";

import {  getUserValues, generateArray, bubbleSort  } from "./utilities.js";

let elInputMin = document.getElementById("minimum");
let elInputMax = document.getElementById("maximum");
let elInputElements = document.getElementById("elements");

let btnCreate = document.getElementById("createArray");
let btnSort = document.getElementById("sortArray");
//let btnReset = document.getElementById("reset");

let img = document.getElementById("imageSort");
let rightSide = document.querySelector(".right");

let isSorted = false;
let newArray = null;



function hiddenImage(){

    img.style.display = "none";

}


// f3
function displayUnsortedArray(arr){

    newArray = arr;

     rightSide.innerHTML = "<h4>Tablica nieposortowana: " + arr.join(", ") + "</h4>";

     isSorted = true;

     hiddenImage();

}

//f4

function executeBubbleSort(e){

    e.preventDefault();

    if(!isSorted || newArray === null){
        return;
    }

    let A = bubbleSort(newArray);

    rightSide.innerHTML = "<h4>Tablica posortowana: " + A.join(", ") + "</h4>";

    isSorted = true; // tak jakby F5
}

/*
// f6
function reset(){


    isSorted = false;
    newArray = null;

    rightSide.innerHTML = "";
    
    img.style.display = "block";

    NIEPOTRZEBNE BO RESET ODSWIEZA STRONE
}
*/

// ----- EventListenery czyli polaczenie calosci -------------
btnCreate.addEventListener("click", function(e) {

    e.preventDefault();

    let [min, max, elements] = getUserValues(elInputMin.value, elInputMax.value, elInputElements.value);
    let arr = generateArray(min, max, elements);

    if (arr === null) {
        rightSide.innerHTML = "<h4>Zmien liczbe elementow lub zmien zakres liczb.</h4>";
        return;
    }


    displayUnsortedArray(arr);
});

btnSort.addEventListener("click", executeBubbleSort);
//btnReset.addEventListener("click", reset);