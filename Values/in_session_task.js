


// 6
// Using a function expression, define a function calculateVolume that takes length, width, and height as parameters and returns their product.

let calculateVolume = function(length, width, height){
return length * width * height
}
console.log(calculateVolume(50, 50, 40));

// 7
// Using an arrow function, define a function calculateCircleArea that takes a radius as a parameter and returns the area of a circle (area=π∗radius2).

let calculateCircleArea = radius => (radius,2);

console.log(calculateCircleArea(150, 2));
// 8
// construct an IIFE that takes 3 parameter, multiples the first two by themselves and substract the last param from the result, loggin the result to the console.
// REST PARAMETERS, DEFAULT PARAMETERS, SPREAD OPERATOR:

(function(REST, DEFAULT, SPREAD){
console.log(20*10 -15);
})()
// 9. Write a function called sumAll that takes any number of arguments and returns their sum.



// 10. Write a function called greet that takes a name and an optional greeting. If no greeting is provided, it should default to "Hello". The function should return a string combining the greeting and the name 

function greet(name='Riches', greeting = 'Hello'){
 return `${greeting} ${name}`;
}
console.log(greet("FRANK"));