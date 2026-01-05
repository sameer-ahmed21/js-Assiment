//Question 1: Variable Declarations and Initialization
var productName ="laptop"
var price = 999.99
var instock =true
console.log(productName,price,instock );

//Question 2: Mathematical Operations

// 1. Remainder when 27 is divided by 4
let remainder = 27 % 4;
console.log( remainder);

//The square of 12 (using exponentiation operator **)
let square= 12**2;
console.log(square);

//The result of incrementing 8 by 1 using the ++ operator
let num1=8;
num1++;
console.log(num1);

//The result of decrementing 15 by 2 using the -= operator
let num2=15;
num2-=2;
console.log(num2);

//Question 3: String Concatenation and Case Conversion

var firstName= "alex";
var lastName = "smith";
let fullName =("sameer"+""+"ahmed");
console.log(fullName);
console.log(fullName.length);

//Question 4: if-else Conditional Logic
let temperature=25
if(temperature>30){

    console.log("hot day");

}
else if(temperature>=20 && temperature<=30){
    console.log("pleasent day");
    
}
else(
    console.log("cold day")
    
);

//Question 5: Comparison Operators

// 1. Checking if 15 is strictly equal to "15"
let check1 = 15 === "15";
console.log( check1);


let check2 = 20 > 15 && 20 < 25;
console.log( check2);

// 3. Check if 10 is not equal to 10 OR 5 is greater than 3
let check3 = 10 !== 10 || 5 > 3;
console.log( check3);

//Question 6: Array Manipulation - Basics
var colors=["red","green","blue"]
//adding yellow to end 
colors.push("yellow");
console.log(colors);
//NOW removing the first element
colors.shift()
//now inserting at first index
colors.splice(1, 0, "purple");
// console log final array 
console.log(colors);
console.log(colors.length);

//Question 7: Array Manipulation - splice()
fruits = ["apple", "banana", "cherry", "date", "elderberry"]
//removing cherry
fruits.splice(2,1);
fruits.splice(2,1, "Dragon fruit" );
console.log(fruits);

//extraxcting elements in new array 
var newArray =fruits.slice(0,3);
console.log(fruits);
console.log(newArray);

//Question 8: for Loop - Number Sequence
let sum = 0;
for (let i = 1; i <= 10; i++) {

  // Skiping number 5
  if (i === 5) {
    continue;
  }

  // Stoping thE loop at 8
  if (i === 8) {
    break;
  }

  console.log(i);
  sum += i;
}
console.log(sum);


//Question 9: Nested for Loop - Pattern
for (let i = 1; i <= 5; i++) {
  let stars = "";

  for (let j = 1; j <= i; j++) {
    stars += "*";
  }

  console.log(stars);
};

//Question 10: String Methods - Search and Extract
let text = "The quick brown fox jumps over the lazy dog";

// 1.  heRE FindING the position of "fox"
let position = text.indexOf("fox");

// 2. Extract "brown fox"
let extractedText = text.slice(10, 19);

// 3. Check if the text contains "dog"
let containsingDog = text.includes("dog");

// 4. Get the character at position 10
let charAtPos10 = text.charAt(10);

console.log(position);
console.log(extractedText);
console.log(containsingDog);
console.log( charAtPos10);

//Question 11: String Replacement
let sentence = "I love JavaScript and JavaScript is awesome";


let firstReplace = sentence.replace("JavaScript", "coding");


let allReplace = sentence.replaceAll("JavaScript", "JS");

// 3. Replace "awesome" with uppercase "AWESOME"
let upperReplace = sentence.replace("awesome", "AWESOME");

// Display results
console.log(firstReplace);
console.log(allReplace);
console.log(upperReplace);

//Question 12: Number Rounding and Formatting

let num = 123.456789;

// 1. Round to 2 decimal places
let round2 = num.toFixed(2);

// 2. Round to nearest integer
let nearestInt = Math.round(num);

// here is floor value
let floorValue = Math.floor(num);

//  itS ceiling value
let ceilValue = Math.ceil(num);

// 4 decimal places
let format4 = num.toFixed(4);

console.log(round2);
console.log( nearestInt);
console.log(floorValue);
console.log(ceilValue);
console.log( format4);

//Question 13: Random Number Generation
// integer between 1 and 100 (inclusive)
let random1to100 = Math.floor(Math.random() * 100) + 1;

// decimal nuMBer between 0 and 1 with 3 decimal places
let randomDecimal = Math.random().toFixed(3);

//  number between 50 and 75 
let random50to75 = Math.floor(Math.random() * (75 - 50 + 1)) + 50;

// Display results
console.log(random1to100);
console.log( randomDecimal);
console.log(random50to75);

//Question 14: Type Conversion
// 1. Converting string "123" to number
let number1 = Number("123");

// 2. Convert string "45.67" to decimal (float)
let number2 = parseFloat("45.67");

// Converting number to 789 to string
let str1 = String(789);

// checking type
let boolValue = Boolean("true");
let typeOfBool = typeof boolValue;

console.log(number1, typeof number1);
console.log(number2, typeof number2);
console.log(str1, typeof str1);
console.log(boolValue, typeOfBool);

//Question 15: Date and Time Operations
//  Date current time
let now = new Date();

// 1. Extract year, month (0-11), and day
let year = now.getFullYear();
let month = now.getMonth();       
let day = now.getDate();

//  hours in 24-hour format
let hours = now.getHours();

// 3. Format date in "YYYY-MM-DD"
let formattedDate =
  year + "-" +
  String(month + 1).padStart(2, "0") + "-" +
  String(day).padStart(2, "0");

// 4. Create a specific date: December 25, 2024
let christmas = new Date(2024, 11, 25); 

// Display results
console.log(year);
console.log(month);
console.log(day);
console.log(hours);
console.log(formattedDate);
console.log(christmas);

//Question 16: Function - Basic Calculator

function calculate(num1, num2, operator) {
  if (operator === "/" && num2 === 0) {
    return ;
  }

  if (operator === "+") {
    return num1 + num2;
  } 
  else if (operator === "-") {
    return num1 - num2;
  } 
  else if (operator === "*") {
    return num1 * num2;
  }
   else if (operator === "/") {
    return num1 / num2;
  }
   else {
    return ;
  }
}

//Question 17: Function - Local vs Global Variables

// Global variable
let globalCounter = 0;

function incrementCounter() {
  let globalCounter = 0;
  globalCounter++
  window.globalCounter++;
console.log(globalCounter);
console.log( window.globalCounter);
}

incrementCounter();
incrementCounter();


console.log(globalCounter);


//Question 18: switch Statement - Day of Week
function getDayName(dayNumber) {
  let day;

  switch (dayNumber) {
    case 0:
      day = "Sunday";
      break;
    case 1:
      day = "Monday";
      break;
    case 2:
      day = "Tuesday";
      break;
    case 3:
      day = "Wednesday";
      break;
    case 4:
      day = "Thursday";
      break;
    case 5:
      day = "Friday";
      break;
    case 6:
      day = "Saturday";
      break;
    default:
      day = "Invalid day number";
  }

  return day;
}

//Question 19: while Loop - Countdown
let count = 10;

while (count >= 1) {
  console.log(count);
  count--;
}

console.log("Blast off!");


//Question 20: do...while Loop - User Input Simulation
let enteredPassword = "";
let attempts = 0;

do {
  attempts++;

  if (attempts === 3) {
    enteredPassword = "secret123"; 
  } else {
    enteredPassword = "wrongPassword";
  }

  console.log("Attempt:", attempts, "Entered:", enteredPassword);

} while (enteredPassword !== "secret123" && attempts < 5);

if (enteredPassword === "secret123") {
  console.log("Access granted");
} else {
  console.log("Access denied. Too many attempts");
}

//Question 21: Array Methods with for Loop
let numbers = [12, 45, 78, 23, 56, 89, 34];
let max = numbers[0];

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > max) {
    max = numbers[i];
  }
}

console.log( max);

//Question 22: Event Handling Simulation
function handleClick() {
  let usernameInput = document.getElementById("username");
  let username = usernameInput.value.trim();

  if (username === "") {
    alert("Please enter a username");
  } else {

    document.getElementById("greeting").textContent =
      "Welcome, " + username + "!";

    usernameInput.value = "";
  }
};

//Question 23: Form Validation Function
function validateForm(email, password) {
  if (!email.includes("@")) {
    return "Error: Email must contain @";
  }

  if (password.length < 8) {
    return "Error: Password must be at least 8 characters long";
  }

  return true;
};

//Question 24: Temperature Converter
function convertTemperature(temp, unit) {
  let result;

  if (unit === "C") {

  result = (temp * 9 / 5) + 32;
  } else if (unit === "F") {
    result = (temp - 32) * 5 / 9;
  } else {
    return "Error: Invalid unit (use 'C' or 'F')";
  }
  return result.toFixed(1);
  }
  
  //Question 25: Shopping Cart Array Operations
  let cart = [];
function addItem(name, price) {
  cart.push({ name: name, price: price });
}





