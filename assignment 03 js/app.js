// CHAPTER 6-9

//QUESTION NO 01
console.log("Result:")
var a = 10;
console.log("The value of a is:", a)
console.log("............................")

console.log("The value of ++a is:", ++a)
console.log("Now the value of a is:", a)

console.log("The value of a++ is:", a++)
console.log("Now the value of a is:", a)

console.log("The value of --a is:", --a)
console.log("Now the value of a is:", a)

console.log("The value of a-- is:", a--)
console.log("Now the value of a is:", a)

console.log("\n")

//QUESTION NO 02

var a = 2, b = 1;

// Expression:
// result = --a - --b + ++b + b--
//
// Step-by-step explanation:
//
// --a   → pre-decrement: a becomes 1
// --b   → pre-decrement: b becomes 0
// ++b   → pre-increment: b becomes 1
// b--   → post-decrement: value used = 1, then b becomes 0 
//
// So the expression becomes:
// result = 1 - 0 + 1 + 1 = 3

var result = --a - --b + ++b + b--;

console.log("a is:", a)         // 1
console.log("b is:", b)         // 0
console.log("result is:", result) // 3  

console.log("\n")

//QUESTION NO 03

var userName = prompt("Enter your name")
console.log("hello,",userName, "Enjoy your day!")

console.log("\n")

//QUESTION NO 05

var num = prompt("Enter any number:");
num = num || 5;

console.log(num + " x 1 = " + (num * 1) )
console.log(num + " x 2 = " + (num * 2) )
console.log(num + " x 3 = " + (num * 3) )
console.log(num + " x 4 = " + (num * 4) )
console.log(num + " x 5 = " + (num * 5) )
console.log(num + " x 6 = " + (num * 6) )
console.log(num + " x 7 = " + (num * 7) )
console.log(num + " x 8 = " + (num * 8) )
console.log(num + " x 9 = " + (num * 9) )
console.log(num + " x 10 = " + (num * 10) )

console.log("\n")

//QUESTION NO 06

// a) Take three subject names from user
var subject1 = prompt("Enter name of Subject 1")
var subject2 = prompt("Enter name of Subject 2")
var subject3 = prompt("Enter name of Subject 3")

// b) Total marks for each subject
var totalMarks = 100;

// c) Obtained marks for first subject
var marks1 = Number(prompt("Enter obtained marks for " + subject1 ))

// d) Obtained marks for remaining subjects
var marks2 = Number(prompt("Enter obtained marks for " + subject2 ))
var marks3 = Number(prompt("Enter obtained marks for " + subject3 ))

// e) Calculate totals and percentage
var obtainedTotal = marks1 + marks2 + marks3;
var totalMaximum = totalMarks * 3;
var percentage = (obtainedTotal / totalMaximum) * 100;

// Printing result 
console.log("----- MARKS SHEET -----");
console.log(subject1 + " => " + marks1 + " / " + totalMarks)
console.log(subject2 + " => " + marks2 + " / " + totalMarks)
console.log(subject3 + " => " + marks3 + " / " + totalMarks)

console.log("------------------------")
console.log("Total Marks: " + totalMaximum)
console.log("Obtained Marks: " + obtainedTotal)
console.log("Percentage: " + percentage.toFixed(2) + "%")

console.log("\n")
console.log("\n")




//CHAPTER 9-11

//QUESTION N0 01
var city = prompt("Enter your city name")
if(city === "karachi")
    console.log("Welcome to city of lights")
 else {
    console.log("Welcome to",city)
 } 
 console.log("\n")

 //QUESTION NO 02
 var gender = prompt("Enter your gender")
 if(gender == "male")
    console.log("Good Morning Sir")
else {
    console.log("Good Morning Ma'am")
}
console.log("\n")

 //QUESTION NO 03
 var colour = prompt("Enter the color of road traffic signal")
 if(colour == "red")
    console.log("Must stop")
else if(colour == "yellow")
    console.log("Ready to move")
else if(colour == "green")
    console.log("Move Now")
else {
    console.log("Enter valid color of road traffic signal")
}
console.log("\n")

//QUESTION NO 04
var fuel = prompt("Enter remaining fuel in car (in litres):")
fuel = Number(fuel);
if (fuel < 0.25) {
    console.log("Please refill the fuel in your car")
} else {
    console.log("Fuel level is OK")
}
console.log("\n")

//QUESTION NO 05
var a = 4;
if (++a === 5){
  alert("given condition for variable a is true")
}

var b = 82;
if (b++ === 83){
  alert("given condition for variable b is true")
}

var c = 12;

if (c++ === 13){
  alert("condition 1 is true")
}

if (c === 13){
  alert("condition 2 is true")
}

if (++c < 14){
  alert("condition 3 is true")
}

if(c === 14){
  alert("condition 4 is true")
}

var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;

if (totalCost === laborCost + materialCost){
  alert("The cost equals")
}
 if (true){
  alert("True")
}
if (false){
  alert("False")
}

//QUESTION NO 06
var sub1 = prompt("Enter marks of Subject 1:")
var sub2 = prompt("Enter marks of Subject 2:")
var sub3 = prompt("Enter marks of Subject 3:")

var totalMarks = prompt("Enter total marks")

var obtained = sub1 + sub2 + sub3;

var percentage = (obtained / totalMarks) * 100;

var grade;
var remarks;


if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
}
else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
}
else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
}
else {
    grade = "Fail";
    remarks = "Sorry";
}

console.log("Total Marks: " ,totalMarks)
console.log("Marks Obtained: " , obtained)
console.log("Percentage: " , percentage.toFixed(2) + "%")
console.log("Grade: " , grade)
console.log("Remarks: " , remarks)

console.log("\n")

//QUESTION NO 07
var secretNumber = 7; 
var guess = +prompt("Guess the secret number (1 to 10)")

if (guess === secretNumber) {
    console.log("Bingo! Correct answer");
}
else if (guess + 1 === secretNumber) {
    console.log("Close enough to the correct answer");
}
else {
    console.log("Try again!");
}
console.log("\n")

//QUESTION NO 08
var num = prompt("Enter a number")

if (num % 3 === 0) {
    console.log("The number is divisible by 3")
} else {
    console.log("The number is not divisible by 3")
}
console.log("\n")

//QUESTION NO 09
var num = prompt("Enter a number")
if (num % 2 === 0) {
    console.log("The number is Even")
} else {
    console.log("The number is Odd")
}
console.log("\n")

//QUESTION NO 10
var temperature = +prompt("Enter the temperature")
if (temperature > 40) {
    console.log("It is too hot outside.")
}
else if (temperature > 30) {
    console.log("The Weather today is Normal.")
}
else if (temperature > 20) {
    console.log("Today’s Weather is cool.")
}
else if (temperature > 10) {
    console.log("OMG! Today’s weather is so Cool.")
}
else {
    console.log("It's very cold today!")
}

console.log("\n")

//QUESTION NO 11

var num1 = +prompt("Enter first number")
var num2 = +prompt("Enter second number")
var operation = prompt("Enter operation (+, -, *, /, %)")

var result;

if (operation === "+") {
    result = num1 + num2;
}
else if (operation === "-") {
    result = num1 - num2;
}
else if (operation === "*") {
    result = num1 * num2;
}
else if (operation === "/") {
    result = num1 / num2;
}
else if (operation === "%") {
    result = num1 % num2;
}
else {
    console.log("Invalid operation")
}
console.log("Result: " , result)








