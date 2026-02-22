/* 
Destructuring: 
The destructuring syntax is a JavaScript syntax that makes it possible to unpack values from arrays, or properties from objects, into distinct variables. It can be used in locations that receive data (such as the left-hand side of an assignment or anywhere that creates new identifier bindings). 
*/
// let arr = [10, 20, 30, 40, 50];

// let [a, b, ...rest] = arr;

// // console.log("1st value:", a);
// // console.log("2nd value:", b);
// // console.log("Rest values:", rest);

// // if you want skip any specific value
// let [v1, , v2] = arr;

// // console.log(v1, v2);

// let [v, , , v4] = arr;
// // console.log(v, v4);

// let [var1, , ...restVars] = arr;
// // console.log(var1, restVars);

/* 
▼ De-Structuring
  • Extract Specific Information
▼ Spread Operator
  • Extract all the information into any other container (Always)
▼ Rest Operator
  • Collect all or remaining information
Rest and Destructuring Together
▸ De-Structuring and Spread Good Habits
*/

// destructuring array
let arr = [10, 20, 30, 40, 50];

//let [a, b] = arr;
// console.log(a, b);

// destructuring object
let obj = {
  name: "samar",
  age: 22,
  func() {
    console.log("He is a nice guy");
  },
};

//let { name, age } = obj;
// console.log(name, age);

// spreading object using spread operator
let obj1 = { ...obj };
// console.log(obj1);

// spreading array using spread operator
let arr1 = [...arr];
// console.log(arr1);

///////////////// Practice Problems /////////////////////
/* 
1. Array unpacking Extract firstColor and secondColor.
Given:
*/
const colors = ["red", "green", "blue"];

let [firstColor, secondColor] = colors;

// console.log(firstColor);
// console.log(secondColor);
/* 
2. Skip elements
From:

const numbers = [10, 20, 30, 40];

Extract only first and third.
*/
const numbers = [10, 20, 30, 40];

let [first, , third] = numbers;

// console.log(first);
// console.log(third);

/* 
3. Swap variables using destructuring
Swap values of a and b without using a temp variable.
*/
let a = 10;
let b = 20;

[a, b] = [b, a];

// console.log(a);
// console.log(b);

/* 
Object destructuring
From:

const user = { name: "Alex", age: 25 };

Extract name and age.
*/

let user = { name: "Alex", age: 25 };

let { name, age } = user;

// console.log(name, age);
