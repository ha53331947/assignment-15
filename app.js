// chap 9 to 11
// Q no 1)
var a=prompt("enter your city");
if ("karachi") {
    alert("welcome to the city of light");
}
// Qno 2)
var gender=prompt("enter your gender");
if (gender ==="male"){
    alert("Good Morning Sir");
} if (gender ==="female") {
    alert("Good Morning Mam");
} 
// Q no 3)
var signalcolor=prompt("enter traffic signal color");
if (signalcolor ==="Red"){
    alert("Must Stop");
}
else if (signalcolor ==="Yellow"){
    alert("Ready to move");
}
else if (signalcolor ==="Green"){
    alert("Move Now");
}
// Q no 4)
let fuel = prompt("Enter remaining fuel in your car (in litres):");

    // Convert input to a number
    fuel = parseFloat(fuel);

    // Check if valid number
    if (isNaN(fuel)) {
      alert("Please enter a valid number!");
    } else
      if (fuel < 0.25) {
        alert("Please refill the fuel in your car");
      } else {
        alert("You have enough fuel: " + fuel + " litres");
      }
  //Q no 5)
var a = 4;
if (++a === 5){
alert("given condition for variable a is true");
}
var b = 82;
if (b++ === 83){
alert("given condition for variable b is true");
}
var c = 12;
if (c++ === 13){
alert("condition 1 is true");
}
if (c === 13){
alert("condition 2 is true");
}
if (++c < 14){
alert("condition 3 is true");
}
if(c === 14){
alert("condition 4 is true");
}
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost){
alert("The cost equals");
}
if (true){
alert("True");
}
if (false){
alert("False");
}
// Q no 6)
    let computer= parseFloat(prompt("Enter marks obtained in computer:"));
    let math = parseFloat(prompt("Enter marks obtained in math:"));
    let physics = parseFloat(prompt("Enter marks obtained in physics:"));
    let totalMarks =300;

    // Calculate obtained marks
    let obtainedMarks = computer + math + physics;

    // Calculate percentage
    let percentage = (obtainedMarks / totalMarks) * 100;

    // Determine grade  
    if (percentage >= 80) {
      alert ("your grade is A-one");
    } 
    else if (percentage >= 70) {
      alert("your grade is A");
    } 
    else if (percentage >= 60) {
      alert("your grade is B");
    } 
     else {
      alert("Fail");
    }
 // Q no 7) 
        let secretNumber = Math.floor(Math.random() * 10) + 1; 
    
    // Prompt user to guess
    let guess = parseInt(prompt("Guess the secret number (1-10):"));

    if (guess === secretNumber) {
      alert("Bingo! Correct answer");
    } else if (guess + 1 === secretNumber) {
      alert("Close enough to the correct answer ");
    } else {
      alert("Sorry, wrong guess. The secret number was " + secretNumber + ".");
    }
    
// Q no 8)
 let num = parseInt(prompt("Enter a number:"));

    // Check if divisible by 3
    if (num % 3 === 0) {
      alert( + num + " is divisible by 3");
    } else {
      alert(+ num + " is not divisible by 3");
    }
  // Q no 9)
  let number= parseInt(prompt("Enter a number:"));

    // Check even or odd
    if (number % 2 === 0) {
      alert(number + " is an Even number");
    }
    else {
      alert(number + " is an Odd number");
    }
  // Q no 10)
    let temp = parseInt(prompt("Enter the temperature:"));

    // Check conditions
    if (temp > 40) {
      alert("It is too hot outside.");
    } else if (temp > 30) {
      alert("The Weather today is Normal.");
    } else if (temp > 20) {
      alert("Today’s Weather is cool.");
    } else if (temp > 10) {
      alert("OMG! Today’s weather is so Cool.");
    } else {
      alert("It's very cold outside!");
    }
  // Q no 11) 
  let num1 = parseFloat(prompt("Enter first number:"));
    let num2 = parseFloat(prompt("Enter second number:"));
    let operation = prompt("Enter operation (+, -, *, /, %):");

    let result;

    // Perform operation using if statements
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
      if (num2 !== 0) {
        result = num1 / num2;
      } else {
        alert("Error: Division by zero is not allowed!");
      }
    } 
    else if (operation === "%") {
      result = num1 % num2;
    } 
    else {
      alert("Invalid operation entered!");
    }

    // Show result if valid
    if (result !== undefined) {
      alert("Result: " + result);
    }
    // Chap 12-13
    // Q no 1)
    let char = prompt("Enter a single character (number or letter):");

    // Get ASCII code of character
    let ascii = char.charCodeAt(0);

    // Check conditions
    if (ascii >= 48 && ascii <= 57) {
      alert("The input is a Number.");
    } 
    else if (ascii >= 65 && ascii <= 90) {
      alert("The input is an Uppercase Letter.");
    } 
    else if (ascii >= 97 && ascii <= 122) {
      alert("The input is a Lowercase Letter.");
    } 
    else {
      alert("The input is not a number or letter.");
    }
    // Q no 2)
    let number1= parseInt(prompt("Enter the first integer:"));
    let number2= parseInt(prompt("Enter the second integer:"));

    // Compare numbers
    if (number1 > number2) {
      alert(number1 + " is larger than " + number2);
    } 
    else if (number2 > number1) {
      alert(number2 + " is larger than " + number1);
    } 
    else {
      alert("Both numbers are equal.");
    }
  //Q no 3)
    let number3= parseFloat(prompt("Enter a number:"));

    // Check conditions
    if (number3> 0) {
      alert(number3 + " is a Positive number");
    } 
    else if (number3 < 0) {
      alert(number3 + " is a Negative number");
    } 
    else {
      alert("The number is Zero (0).");
    }
  // Q no 4)
  var character= prompt("Enter a single character:").toLowerCase();

    // Check if it's a vowel
    var isVowel = (character=== "a" || character=== "e" || character=== "i" || character=== "o" || character=== "u");

    // Show result
    alert(isVowel); 
  // Q no 5)
   var correctPassword = "12345";  

    // b. Ask user to enter password
    var userPassword = prompt("Enter your password:");

    // c. Validate the password
    if (!userPassword) {
      alert("Please enter your password");
    } 
    else if (userPassword === correctPassword) {
      alert("Correct! The password you entered matches the original password.");
    } 
    else {
      alert("Incorrect password");
    }
  // Q no 6)
   var greeting;
    var hour = 13;

    if (hour < 18) {
      greeting = "Good day";
    } else {
      greeting = "Good evening";
    }

    alert(greeting);
  // Q no 7)
   var time = parseInt(prompt("Enter time in 24-hour format (e.g., 1900 for 7PM):"));

    if (time >= 0 && time < 1200) {
      alert("Good Morning!");
    } 
    else if (time >= 1200 && time < 1700) {
      alert("Good Afternoon!");
    } 
    else if (time >= 1700 && time < 2100) {
      alert("Good Evening!");
    } 
    else if (time >= 2100 && time <= 2359) {
      alert("Good Night!");
    } 
    else {
      alert("Invalid time entered! Please enter between 0000 and 2359.");
    }