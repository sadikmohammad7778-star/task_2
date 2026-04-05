/// 🔹 Section 1: Printing & User Interaction
console.log("Name: Sadik");
console.log("Designation: Fresher");

alert("Welcome to JavaScript Session");

let like = confirm("Do you like coding?");
console.log(like);

let food = prompt("Enter your favorite food:");
console.log(food);

document.writeln("Good Evening Team <br><br>");


// 🔹 Section 2: Console Methods
console.log(100);
console.warn("This is a warning");
console.error("Something went wrong!");
console.clear();


// 🔹 Section 3: Data Types
let name = "Sadik";
console.log(typeof name);

let age = 22;
console.log(typeof age);

let isStudent = true;
console.log(isStudent);

let x;
console.log(x);

let y = null;
console.log(y);


// 🔹 Section 4: Arrays
let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
console.log(fruits);

console.log(fruits[0]);
console.log(fruits[fruits.length - 1]);

fruits.push("Pineapple");
console.log(fruits);

fruits.pop();
console.log(fruits);

console.log(fruits.length);


// 🔹 Section 5: Objects
let student = {
    name: "Sadik",
    age: 22,
    course: "B.Com",
    fruits: ["Apple", "Mango", "Banana"]
};

console.log(student.name);

student.college = "ABC College";
console.log(student);

console.log(student.fruits[1]);

student.age = 23;
console.log(student);


// 🔹 Section 6: Operators
let a = 10;
let b = 5;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);
console.log(a ** b);


// 🔹 Section 7: Increment & Decrement
let num = 5;
console.log(num++);
console.log(num);

let num2 = 5;
console.log(++num2);

let a1 = 5;
let b1 = a1++;
let c1 = ++a1;

console.log(a1);
console.log(b1);
console.log(c1);


// 🔹 Section 8: Real-Time Tasks

let userAge = prompt("Enter age:");
if (userAge >= 18) {
    console.log("Eligible to vote");
} else {
    console.log("Not eligible");
}

let userName = prompt("Enter name:");
console.log("Hello " + userName);

let marks = [85, 90, 78, 92, 88];
console.log(Math.max(...marks));

let fruitObj = {
    category: "Tropical",
    items: ["Mango", "Pineapple", "Papaya"]
};

console.log(fruitObj.items[0]);

let f1 = prompt("Fruit 1:");
let f2 = prompt("Fruit 2:");
let f3 = prompt("Fruit 3:");

let favFruits = [f1, f2, f3];
console.log(favFruits);