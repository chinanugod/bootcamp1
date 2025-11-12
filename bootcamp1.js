// Full Name: Nwaohangwa Chinanu Godwin
// City: Port Harcourt
// Country: Nigeria

// QUESTIONS AND ANSWERS FOLLOWS

// 1.  Variable Declaration and Data Types
/* a. Declare and initialize one variable for each of the following JavaScript data types:
b. Use your own unique data values to represent each data type. Then, log all declared
variables and their values to the web browser console or terminal using console.log(). */
// i.  String
let greeting = "Welcome";
// ii.  Number
let staff = 5;
// iii.  Boolean
const isStudent = false;
// iv.  Undefined
let accessRight;

// Log all variables
console.log(greeting, staff, isStudent, accessRight);

// 2. Object and Array Representation
/* Create a JavaScript object and an array that represent data about one of your fellow
students.
The object should include properties such as name, age, course, and skills.
The array should contain a list of at least three of the student’s favorite JavaScript
programming language topics from Module 1.
Using the array method adds two more topics to the existing created array.
Log both the object and array to the console. */
// Object of student
const student = {
    name: "Obi King",
    age: 28,
    course: "Backend Developer",
    skills: ["Python", "Java", "Git", "AWS",
         "Node.js", "SQL", "NoSQL", "API Development"]
};

console.log(greeting, student.name);
console.log(`From our record you are a ${student.age} years old ${student.course} 
    and your core skills are in ${student.skills.join(", ")}`);
console.log(student.skills[4]);
console.log(`Current Version: ${student.age}`);


// Array of favorite topics
let studentFavoriteTopics = ["Javascript Operators", "Data Types", "Keywords in Javascript", "History of Javascript"];
console.log(studentFavoriteTopics);
// Add items to the arrays
studentFavoriteTopics.push("Type Conversion", "How Javascript Works Behind");
 console.log(studentFavoriteTopics);

// 3. (Type Conversion Practice)
// Convert a number to a string using String()
let blackCars = 27;
let carNumber = String(blackCars);
console.log(carNumber);
console.log(typeof carNumber);

// Convert a string to a number using Number()
let road = "2";
let track = Number(road);
console.log(track);
console.log(typeof track);
console.log(`The ${carNumber} vehicles will make use of the ${track} lane on Aba Road`);

// Convert a boolean to a string using String()
let isLoggedIn = true;  
let hasPaid = false;  
let loginStatus = String(isLoggedIn);
let paymentStatus = String(hasPaid);
console.log(loginStatus);    // "true" - No longer a boolean value True
console.log(paymentStatus);  // "false" - same as above.
// I FOUND THAT THERE ARE 2 OTHER METHODS OF CONVERTING BOOLEAN TO STRING
// Using .toString() - let's now log with the above variables
console.log(isLoggedIn.toString()); // gives us "true"
console.log(hasPaid.toString()); // "false"
// Using Template Literal
console.log(`User logged in: ${isLoggedIn}`); // "true" is returned
console.log(`Payment completed: ${hasPaid}`); // "false" is returned here


/* Explain the difference between Implicit and
Explicit conversion with an example. */

/* IMPLICIT CONVERSION: This is done by JS compiler or 
interpreter and automatically at runtime.
it is also called "type coercion". See example below */


let result = "5" + 2;
console.log(result); /* JS joins or coerces to return "52" (string). 
Here a number is automatically converted to a string */

// Also
let sum = "10" - 2;
console.log(sum); // 8 (number). if one of the operand(-, *, /, %, **) is a String, JS converts both to numbers

 
/* EXPLICIT CONVERSION: This conversion is manually done by the programmer
(Type Casting) from one data type to another using
built-in function like String(), Boolean(), or Number(). Example below */
let str = "42";
let num = Number(str);
console.log(num);      // 42 (number)
console.log(typeof num); // number

// So if we still
console.log(num + 3); // 45 will be returned. Here I used built-in function of Number to convert

// NOW I WANT TO CONVERT A NUMBER TO A STRING
let score = 25;
let position = String(score);
console.log(position); // This will give me "25" being a "string"
console.log(typeof position);

console.log("You are on grade " + position);
// ----------------------------------------------------

// 4. What is a concurrency model?
/* CONCURRENCY MODEEL: This is how Javascript handles multiple task at same time 
- all task start together and progress independently; 
For instance JS can use "async/await" function to "fetch" data, "save" file and "log" activity or message concurrently;
the interpreter switches between these tasks as each waits or completes. */

// 5. What do we mean by JavaScript Syntax?
/* JS SYNTAX: This is simply the computationally-accepted way of writing code in Javascript. It is a set of rules or 
structure that when followed properly, javascript interpreting machine will not find error. For instance: following 
proper way to write functions, variables, loops, conditions, boolean, etc.  */
// -------------------------------------------------------
// 6. Explain the difference between interpreted and compiled programming language.
/* COMPILED In a compiled language, the code is first translated (compiled)
 into machine code (binary) by a compiler before it runs. 
This means your computer doesn’t see your source code directly — 
it only sees the compiled version. This makes for fast execution but 
harder to debug sometimes. e.g. C, C++, SWIFT, RUST. 
Compiled language is like translating an entire book before giving it to a reader. */

/* INTERPRETED: In an interpreted language(like in Javascript, Python, PHP, Ruby), your code is 
read and executed line by line by another program called an 
interpreter.No separate compilation step — the interpreter does it as the program runs. 
This kind of portably looks easier to debug but its 
slower and has higher risk of the source code being tampered with.
Interpreted languague is like a translator reading each sentence out loud as the reader listens. */

// ------------------------------------------------------------------------
// 7. Code exercise: (Please copy code and paste on your IDE)
// Carefully analyze the code snippet below.
/* 
function multiplyNumbers(num1, num2) {
 let result = num1 * num2;
 console.log("The multiplication of " + num1 + " and " + num2 + " is: " + results);
}
multiplyNumbers(4, 5); */
// --------------------------------------
// 1.  Explain in your own words what the code is intended to do.
// 2.  Identify and correct any errors present in the code.
// 3.  Test your corrected version to confirm it works as expected.
// ANSWER
// The code is meant to multiply two numbers and print the result.
// But there’s an error: the variable name inside the console.log is "results" instead of "result".
// CORRECTED VERSION
function multiplyNumbers(num1, num2) {
  let result = num1 * num2;
  console.log("The multiplication of " + num1 + " and " + num2 + " is: " + result);
}

multiplyNumbers(4, 5);

// -------------------------------------------
// QUESTION
// 8. Study the following JavaScript code carefully and answer the questions below:
/* 
function multiply(a, b) {
return a * b;
} 
function calculateProduct(num1, num2) {
let result = multiply(num1, num2);
return ‘The product of + num1 and num2 + is result’;
}
// Calling the main function
console.log(calculateProduct(6, 4,,2));
*/

/* Instructions:
1.  Explain in your own words what the above code does, step by step.
2.  Identify which function actually performs the multiplication and which one returns the
final message.
3.  State what the output of this code will be when it runs.
4.  Modify the code so that it multiplies three numbers instead of two, while maintaining the
same structure (one function calls another). */

// Step-by-step Explanation

/* ------------------------------------------
Function multiply(a, b)
This function’s job is simple: multiply the two numbers given (a and b) and return the result.

Function calculateProduct(num1, num2)
This function calls the first one (multiply), saves its return in result,
then returns a message showing what was multiplied and the final answer.

The console.log(...)
This prints the sentence that calculateProduct() returns. 
-------------------- */
//HOWEVER, there are few errors
/* 
Wrong quote marks (‘ ’ instead of " or ')

Wrong string concatenation format

Extra comma in function call (6, 4,,2)

Also, the 3rd number to include while multiplying need to be established in the function
*/
// CORRECTED OR MODIFIED VERSION

// Function that performs the multiplication
function multiply(a, b, c) {
  return a * b * c;
}

// Function that builds and returns a message
function calculateProduct(num1, num2, num3) {
  let result = multiply(num1, num2, num3);
  return "The product of " + num1 + ", " + num2 + " and " + num3 + " is " + result;
}

// Calling the main function
console.log(calculateProduct(6, 4, 2));

//FINAL OUTPUT: The product of 6, 4 and 2 is 48
// ----------------------------------------------------------------------

// QUESTION 9
/* 9. Write a script that calculates the area and perimeter of a rectangle using arithmetic
operators. */
let length = 10;
let width = 6;

let area = length * width;
let perimeter = 2 * (length + width);

console.log("Area of rectangle: " + area); // Area of rectangle: 60
console.log("Perimeter of rectangle: " + perimeter); // Perimeter of rectangle: 32
// ---------------------------------------
// ---------------------------------------

// QUESTION 10
/* 10. Instruction:
Using your knowledge of JavaScript operators, answer the following questions and write the
appropriate code examples for each. Apply arithmetic, comparison, logical, assignment, and 
ternary operators where necessary. */

/*
1.  Arithmetic Operators:
Write a JavaScript program that calculates the sum, difference, product, quotient, and 
remainder of two numbers. Display all results in the console. */

let x = 20;
let y = 7;
// With the above variables, Calculating...........
console.log("Sum:", x + y); // HERE WILL GIVE US 27
console.log("Difference:", x - y); // 13 is the difference
console.log("Product:", x * y); // 140 when multiplied
console.log("Remainder:", x % y); // 6
console.log("Quotient:", x / y); // 2.857142857142857
// Let's round further the decimals in Quotient calculation
console.log("Quotient:", (x / y).toFixed(2)); // To 2 places, but will print to String
console.log("Quotient:", Number((x / y).toFixed(2))); // Converting back to number
console.log("Quotient:", Math.floor(x / y)); // Rounded down to just 2
console.log("Quotient:", Math.round(x / y)); // To the nearest Integer - 3. 
// Rule: If decimal ≥ 0.5 → round up. If decimal < 0.5 → round down(Math.floor)
console.log("Quotient:", Math.ceil(x / y)); // 3. Always rounds up towards infinity(+∞)
// -----------------------------------------------------
// 2.  Comparison Operators:
/* Create a program that compares two numbers and logs whether they are equal, not
equal, greater than, or less than each other. */

let a = 15;
let b = 20;

console.log(a == b);   // false
console.log(a != b);   // true
console.log(a > b);    // false
console.log(a < b);    // true
// ------------------------------------------------------

// 3.  Logical Operators:
/* Write a program that checks if a person is eligible to vote.
Conditions: Age must be 18 or above, and nationality must be “Nigerian”.
Use the logical AND (&&) and OR (||) operators. */

let age = 22;
let nationality = "Nigerian";

if (age >= 18 && nationality === "Nigerian") {
  console.log("You are eligible to vote.");
} else {
  console.log("You are NOT eligible to vote.");
}
// ------------------------------------------

/* 4.  Assignment Operators:
Declare a variable with an initial value of 10.
Then use assignment operators (+=, -=, *=, /=, %=) to modify its value with other choice
values step by step. Log the result after each operation. */

let balance = 10;

balance += 5; // add 5
console.log("After += :", balance); // 15

balance -= 3; // subtract 3
console.log("After -= :", balance); // 12

balance *= 2; // multiply by 2
console.log("After *= :", balance); // 24

balance /= 4; // divide by 4
console.log("After /= :", balance); // 6

balance %= 5; // remainder after dividing by 5
console.log("After %= :", balance); // 1
// ------------------------------------------------

/* 
5.  Ternary Operator:
Write a script that checks whether a number is even or odd using the ternary operator.
Example Output: 8 is an even number
 */
let number = 18; // 

let smallFigure = (number % 2 === 0) // Modulus % checks for remainder when 2 divides 18
  ? `${number} is an even number` // feedback if condition is true
  : `${number} is an odd number`; // feedback if condition is false

console.log(smallFigure);

// Another example
let Module = 23;

let currentPage = (Module % 2 === 0) 
? `${Module} is an even number` 
: `${Module} is an odd number`;

console.log(currentPage);