
"use strict";

let input = document.getElementById('screen');

function toScreen(x){
  input.value += x;
  if(x ==='C'){
    input.value = " ";
  }
}
console.log(toScreen(''));

// function powertwo(){
//   let inputValue = input.value;
//   let square = inputValue * inputValue;
//   input.value = square;
// }

// function powerthree(){
//   let inputValues = input.value;
//   let square = inputValues * inputValues * inputValues;
//   input.value = square;
// }

function deleteOne(){
  let inputValue = input.value;
  let removeOne= inputValue.slice(0, inputValue.length -1);
  input.value = removeOne;
}

function deleteTwo(){
  let inputValue = input.value;
  let removeTwo = inputValue.slice(0,inputValue.length -2);
  input.value =removeTwo;
}


function cos(){
  let inputValue = input.value;
  let EvalCos = Math.cos(inputValue * Math.PI/180);
  let EvalCosToString = EvalCos + " ";
  let slicedCosResult =EvalCosToString.slice(0,12);
  input.value = slicedCosResult;
}

function sin(){
  let inputValue = input.value;
  let EvalSin = Math.sin(inputValue * Math.PI/180);
  let EvalSinToString = EvalSin + " ";
  let slicedSinResult = EvalSinToString.slice(0,12);
  input.value = slicedSinResult;
}