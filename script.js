/// 🔹 Section 1: Printing & User Interaction
//1.Print your name and designation in the console.
console.log("Name: Sadik");
console.log("Designation: Associate software Engineer.");
//2.Show an alert saying "Welcome to JavaScript Session".
alert("Welcome to JavaScript Session");
//3.Ask the user: "Do you like coding?" using confirm() and print the result.
let like = confirm("Do you like coding?");
console.log(like);
//4.Take user input for favorite food using prompt() and print it.
let food = prompt("Enter your favorite food:");
console.log(food);
//5.Display "Good Evening Team" on the UI using document.writeln().
document.writeln("Good Evening Team <br><br>");


// 🔹 Section 2: Console Methods
//6.Print a number using console.log().
console.log(100);
//7.Print a warning message: "This is a warning".
console.warn("This is a warning");
//8.Print an error message: "Something went wrong!".
console.error("Something went wrong!");
//9.Clear the console after printing 3 messages.
console.clear();


// 🔹 Section 3: Data Types
//10.Create a variable with your name and print its type.
let name = "Sadik";
console.log(typeof name);
//11.Store your age and print the datatype.
let age = 22;
console.log(typeof age);
//12.Store a boolean value (true/false) and print it.
let is_Student = true;
console.log(is_Student);
//13.Declare a variable without value and print it.
let x;
console.log(x);
//14.Assign null to a variable and print it.
let y = null;
console.log(y);


// 🔹 Section 4: Arrays
//15.Create an array of 5 fruits and print it.
let fruits = ["Apple", "Banana", "Mango", "Orange", "cherry"];
console.log(fruits);
//16Print the first and last element of the array
console.log(fruits[0]);
console.log(fruits[fruits.length - 1]);
//17.Add one more fruit dynamically and print updated array.
fruits.push("Pineapple");
console.log(fruits);
//18.Remove the last element and print array.
fruits.pop();
console.log(fruits);
//19.Find the length of the array.
console.log(fruits.length);


// 🔹 Section 5: Objects
//20.Create an object for a student (name, age, course).
let student = {
    name: "Sadik",
    age: 22,
    course: "B.Tech",
    fruits: ["Apple", "Mango", "Banana"]
};
console.log(student);
//21.Print the student name.
console.log(student.name);
//22.Add a new property (college) dynamically.
student.college = "CMR Technical Campus";
console.log(student);
//23.Access nested array inside object (like your fruit example).
console.log(student.fruits[1]);
//24.Update a property value.
student.age = 23;
console.log(student);


// 🔹 Section 6: Operators

let a = 10;
let b = 5;
//25.Add two numbers and print result.
console.log(a + b);
//26.subtract two numbers.
console.log(a - b);
//27.Multiply two numbers.
console.log(a * b);
//28.Divide two numbers.
console.log(a / b);
//29.Find remainder using %.
console.log(a % b);
//30.Use exponent operator (**) to find power.
console.log(a ** b);


// 🔹 Section 7: Increment & Decrement
//31.Create a variable and use post increment.
let num = 5;
console.log(num++);
console.log(num);
//32.Create a variable and use pre increment.
let num2 = 5;
console.log(++num2);
//33.Show difference between num++ and ++num.
//num++
let num3 = 5;
console.log(num++); // post-increment
console.log(num3);   // after increment
//++num
let num4 = 5;
console.log(++num); // pre-increment
console.log(num4);   // after increment
//34.Use decrement operator and print values.
let num = 5;
console.log(num--); //post-decrement
console.log(num);  

let num = 5;
console.log(--num); //Pre-Decrement
console.log(num);  
//35.Predict output before running (important logic task 👇)
let a1 = 5;//post increment (use first, then increase)
             //b1 = 5
              //a1 becomes 6
let b1 = a1++;

let c1 = ++a1;//pre increment (increase first, then use)
                //a1 becomes 7
                  //c1 = 7

console.log(a1);
console.log(b1);
console.log(c1);


// 🔹 Section 8: Real-Time Tasks
//36.Ask user age and check if eligible to vote.
let userAge = prompt("Enter age:");
if (userAge >= 18) {
    console.log("Eligible to vote");
} else {
    console.log("Not eligible");
}
//37.Ask user name and greet: "Hello Naveen".
let userName = prompt("Enter name:");
console.log("Hello " + userName);
//38.Store marks in array and print highest value.
let marks = [85, 90, 78, 92, 88];
console.log(Math.max(...marks));
//390.Create object for fruits category (like your example) and access values.
let fruitObj = {
    category: "Tropical",
    items: ["Mango", "Pineapple", "Papaya"]
};

console.log(fruitObj.items[0]);
//40.Combine prompt + array:
    //.Ask user to enter 3 favorite fruits
    //.Store in array
   //.Print them

let f1 = prompt("Fruit 1:");
let f2 = prompt("Fruit 2:");
let f3 = prompt("Fruit 3:");

let favFruits = [f1, f2, f3];
console.log(favFruits);
