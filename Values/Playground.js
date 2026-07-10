// TASK 13
// ==========================
// Complete the code so that result becomes 25
// and is printed to the console.

let favFruit = "Apples";
let age = 20;
let siblings = 5;
let result;

if (favFruit === "blackberry") {
    result = age * siblings;
} else if (favFruit === "Gauva") {
    result = age - siblings;
} else if (favFruit === "Apples") {
    result = age + siblings;
} else if (favFruit === "Mangoes") {
    result = age / siblings;
} else {
    console.log("I don't know my favorite fruit!!!");
}

console.log(result);



// ==========================
// TASK 14
// ==========================
// Create a variable called temperature and give it 32.
// Write an if...else if...else statement such that:
// if temperature is above 35, print "Too hot"
// else if temperature is above or equal to 25, print "Warm"
// else print "Cold"

let temperature = 32;
if(temperature > 35){
    console.log("Too hot")
}else if(temperature =25){
    console.log("Warm")
}else{
    console.log("cold")
}

// ==========================
// TASK 15
// ==========================
// Create a variable called walletBalance and give it 500.
// Write an if...else if...else statement such that:
// if walletBalance is 0, print "You are broke"
// else if walletBalance is less than 1000, print "Manage your money well"
// else print "You can breathe small"

let walletBalance = 500.
if(walletBalance ===0){
    console.log("You are broke")
}else if(walletBalance <1000){
console.log("Manage your money well")
}else{
    console.log("You can breathe small")
}


// ==========================
// TASK 16
// ==========================
// Complete the nested if statement so the final output becomes:
// "He likes the food of 14 teens"

let person = {
    name: "Ephraim",
    siblings: 4,
    isAdult: false,
    age: 14,
    favFood: "Egg sauce & yams"
};

if (person.favFood === "Egg sauce & yams") {
    if (person.age === 18) {
        console.log("He likes adult food");
    } else if (person.age === 14) {
        console.log("He likes the food of 14 teens");
    } else {
        console.log("We don't age but he likes Yamarita");
    }
} else {
    console.log("I guess he doesn't like solid food!!!");
}



// ==========================
// TASK 17
// ==========================
// Create an object called student with these keys:
// name, age, isRegistered, course

let student ={
    name: 'Riches',
    age: 19,
    isRegistered: true,
    course: "Computer Science"
    
}
if(student.isRegistered === true){
}if(student.age >=18){
    console.log("Student can write exam")
}


//
// Give it values of your choice, but use:
// age = 19
// isRegistered = true
// course = "Computer Science"
//
// Then write a nested if statement such that:
// first check if isRegistered is true
// inside that, check if age is greater than or equal to 18
// if both are true, print "Student can write exam"
// otherwise print the correct alternative message.



// ==========================
// TASK 18
// ==========================
// Fill the gap so the nested condition prints:
// "Eligible for hostel"

let user = {
    isStudent: true,
    level: 2
};

if (user.isStudent === true) {
    if (user.isStudent===true || level ===2) {
        console.log("Eligible for hostel");
    } else {
        console.log("Not eligible for hostel");
    }
} else {
    console.log("This person is not a student");
}



// ==========================
// TASK 19
// ==========================
// Create a variable called crayonColor and give it "blue".
// Write a switch statement such that:
// "red" prints A
// "blue" prints B
// "green" prints C
// default prints "I don't know which crayon to use"
 let crayonColor = "blue";

switch (crayonColor) {
    case "red":
        console.log("A");
        break;
    case "blue":
        console.log("B");
        break;
    case "green":
        console.log("C");
        break;
    default:
        console.log("I don't know which crayon to use");
}



// ==========================
// TASK 20
// ==========================
// Complete the switch statement so the output becomes:
// "B"

// let crayonColor = "blue";

// switch (crayonColor) {
//     case "red":
//         console.log("A");
//         break;
//     case "blue":
//         console.log("B");
//         break;
//     case "green":
//         console.log("C");
//         break;
//     default:
//         console.log("I don't know which crayon to use");
// }



// ==========================
// TASK 21
// ==========================
// Convert this if...else if...else statement into a switch statement.

let subject = "Math";

// if (subject === "English") {
//     console.log("E");
// } else if (subject === "Math") {
//     console.log("M");
// } else if (subject === "Biology") {
//     console.log("B");
// } else {
//     console.log("Unknown subject");
// }

switch (subject){
    case "English":
    console.log("E");
    break;
    case "Math":
        console.log("M");
        break;
        case "Biology":
            console.log("B");
            default:
                console.log("UnKnown subject");
}


// ==========================
// TASK 22
// ==========================
// Convert this switch statement into an if...else if...else statement.

let transport = "bike";

if(transport=== "car"){
    console.log("4 wheels")
}if(transport=== "bike"){
    console.log("2 wheels")
}if(transport=== "plane"){
    console.log("Many wheels")
}else{
    console.log("UnKnown transport")
}

// switch (transport) {
//     case "car":
//         console.log("4 wheels");
//         break;
//     case "bike":
//         console.log("2 wheels");
//         break;
//     case "plane":
//         console.log("Many wheels");
//         break;
//     default:
//         console.log("Unknown transport");
// }



// ==========================
// TASK 23
// ==========================
// Create a variable called username and give it "admin".
// Create another variable called password and give it 1234.
//
// Write an if statement using AND (&&) such that:
// if username is "admin" and password is 1234,
// print "Login successful"
// otherwise print "Login failed"

let username = "admin";
let passWord = 1234.
if(username ==="admin" && passWord=== 1234){
    console.log("Login successful")
}else{
    console.log("Login failed")
}



// ==========================
// TASK 24
// ==========================
// Final challenge:
//
// Create an object called person with these keys:
// name: "Frank"
// age: 20
// isAdult: true
// favColor: "green"
//
// Then write code that does ALL of these:
//
// 1. First check if person.isAdult is true
// 2. Inside that, use a switch statement on person.favColor
// 3. If the color is "red", print "Stop"
// 4. If the color is "yellow", print "Ready"
// 5. If the color is "green", print "Go"
// 6. For anything else, print "Unknown color"
// 7. If person.isAdult is false, print "Person is underage"

// Create the object called person
 person = {
    name: "Frank",
    age: 20,
    isAdult: true,
    favColor: "green"
};

// 1. First check if person.isAdult is true
if (person.isAdult === true) {
    
    // 2. Inside that, use a switch statement on person.favColor
    switch (person.favColor) {
        case "red":
            console.log("Stop"); // 3.
            break;
        case "yellow":
            console.log("Ready"); // 4.
            break;
        case "green":
            console.log("Go"); // 5.
            break;
        default:
            console.log("Unknown color"); // 6.
            break;
    }

} else {
    // 7. If person.isAdult is false
    console.log("Person is underage");
}
