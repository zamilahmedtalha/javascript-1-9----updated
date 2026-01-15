 
 //write a script to greet user
alert("Error please enter a valid password")   

//write a script to display a following message on your web to the user
alert("welcome to JS land.......\n       happy coding")

//write a script to display following message in sequence

alert("welcome to JS land")

alert("Happy Coding \n  prevent this page from creating additional dialogs")

 //generate the following message through console 

 var a ="Hello..... I can run JS through developer console"

 console.log(alert(a))


 //chapter 2

 //declare a varible called username 
 var username ="ahmed"
 //declare a variable called my name 
 var myname ="john"
 //assign hello world to variable message 
 var message ="hello world"
 //display mesage in alert box
 alert(message)
//write a script to save student data in JS variables and show the details in alert box 

var studentName ="john"
var studentAge =20
var studentGrade ="modern web mobile app development"

//show the message in alert box through developer console

console.log(alert( "NAME::" + studentName))

console.log(alert( "Age::" + studentAge))

console.log(alert( "GRADE::" + studentGrade))

//write a script to declare a message in one single variable 

var PIZZA ="PIZZA\nPIZZ\nPIZ\nPI\nP"
alert(PIZZA)

//declare a varaible to show your email

var email ="my email example@WMA-506669.com"
alert(email)

var book = "im trying to learn javascript through 'A SMARTER WAY TO LEARN JAVASCRIPT'  book."
alert(book)

//chapter 3

//declare a variable  clallee age and assssign it to alert box

var age = "im 15 years old"
alert(age)

//declare a variable to asisgn the number of times user has visisted the website and show it in alert box

var usertime = "you have visited this website 28334837934 times "
alert(usertime)

//chapter 5


//make a program that takes two numbers and make a sum and show it in alert box

//task 1
// a. Declare a variable
var myVar;

//  Show value after declaration
console.log("Value after variable declaration is: " + myVar);

// Initialize with a number
myVar = 5;

// Show initial value
console.log("Initial value: " + myVar);

//  Increment the variable
myVar++;

//  Show value after increment
console.log("Value after increment is: " + myVar);

// g. Add 7 to the variable
myVar = myVar + 7;

//  Show value after addition and before after
console.log("Value after addition is: " + myVar);

// Decrement the variable (Standard continuation of this task)
myVar--;
console.log("Value after decrement is: " + myVar);

// Show the remainder after dividing by 3
var remainder = myVar % 3;
console.log("The remainder is: " + remainder);
//task 2
var num = 4;

console.log(num + " x 1 = " + (num * 1));

console.log(num + " x 2 = " + (num * 2));

console.log(num + " x 3 = " + (num * 3));

console.log(num + " x 4 = " + (num * 4));

console.log(num + " x 5 = " + (num * 5));

console.log(num + " x 6 = " + (num * 6));

console.log(num + " x 7 = " + (num * 7));

console.log(num + " x 8 = " + (num * 8));

console.log(num + " x 9 = " + (num * 9));

console.log(num + " x 10 = " + (num * 10));



//task 3
var num1 = Number(prompt("Enter first number:"));
var num2 = Number(prompt("Enter second number:"));

var sub = num1 - num2;
var mult = num1 * num2;
var div = num1 / num2;
var mod = num1 % num2;

alert("minus: " + sub);
alert("Multiplicatoin: " + mult);
alert("Divide: " + div);
alert("remnder: " + mod);
//task 4

//task 5


var fahrenheit = prompt("Enter temperature in Fahrenheit:");
var celsius = (fahrenheit - 32) * 5 / 9;
alert(fahrenheit + "°F is " + celsius.toFixed(2) + "°C");
console.log("Conversion complete: ", celsius);

