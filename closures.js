// definition:
// A closure is the combination of a function bundled together (enclosed) with references to its surrounding state (the lexical environment). In other words, a closure gives a function access to its outer scope. In JavaScript, closures are created every time a function is created, at function creation time.

function init() {
  var name = "Samar";

  // displayName() is the inner function, that forms a closure
  function displayName() {
    // console.log(name);
  }
  displayName();
}
init();
// this is an example of lexical scoping

function makeFunc() {
  const name = "JS";

  function displayName() {
    // console.log(name);
  }
  return displayName;
}

const myFunc = makeFunc();

myFunc();

function makeAdder(x) {
  return function (y) {
    return x + y;
  };
}

const add5 = makeAdder(5);
const add10 = makeAdder(10);

// console.log(add5(2));
// console.log(add10(2));

function outer() {
  let count = 0;
  function inner() {
    count++;
    console.log(count);
  }
  return inner;
}

const counter = outer();
// counter();
// counter();
// counter();

/*
🧩 Why closures exist (not optional)

JavaScript needs closures because:

functions are first-class values

functions can be returned

functions can run later

async code exists

Without closures, callbacks and async programming would break.
*/

//// 🚀 Real practical use cases (the ones that matter) ////

// 1️⃣ Private variables (data hiding)
// Closures let you simulate private state.

function createBankAccount() {
  let balance = 0;

  return {
    deposit(amount) {
      balance += amount;
    },
    getBalance() {
      return balance;
    },
  };
}

const account = createBankAccount();
account.deposit(100);
//console.log(account.getBalance());

/* 
👉 Nobody can access balance directly
👉 Only through provided functions

This is used in:

libraries

modules

encapsulation patterns
*/

/* 
2️⃣ Function factories (custom behavior)

Functions that generate other functions.
*/
function multiplyBy(num) {
  return function (num2) {
    return num * num2;
  };
}
const double = multiplyBy(2);
const triple = multiplyBy(3);

// console.log(double(2));
// console.log(triple(3));

/* 
Used in:

configuration functions

reusable utilities

functional programming
*/

// 3️⃣ Maintaining state without global variables
function createCounter() {
  let counter = 0;

  return () => counter++;
}
const c = createCounter();

// c();
// c();

/* 
Used in:

UI state

caching

tracking events
*/
