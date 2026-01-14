"use strict";
// f1
function getUserValues(min, max, elements) {

    min = parseInt(min);
    max = parseInt(max);
    elements = parseInt(elements);
    return [min, max, elements];
}


// f2
function generateArray(min, max, elements) {

     if (elements > max - min + 1) return null;

     let arr = [];

     while(arr.length < elements){

        let number = Math.floor(Math.random() * (max - min + 1)) + min;

        if(!arr.includes(number)){
        arr.push(number);

        }
    }
    return arr;
}


// sortowanie babelkowe
function bubbleSort(A) {

    let arr = A.slice();
    let n = arr.length;


      for (let i = 1; i <= n - 1; i++) {
        for (let j = 0; j <= n - i - 1; j++) {

            if(arr[j] > arr[j+1]){
                let pom = arr[j];
                arr[j] = arr[j+1];
                arr[j + 1] = pom;
            }

        }
    }

    return arr;

}
export{ getUserValues, generateArray, bubbleSort };

