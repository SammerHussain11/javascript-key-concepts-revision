async function Func() {
  return "Hello, World!";
}

Func().then(console.log);

// Note: When you mark a function async, it automatically returns a Promise.

async function fetchProducts() {
  console.log("line 1");

  const response = await fetch("https://dummyjson.com/products/20");
  let result = await response.json();
  console.log("line 2", result);
  console.log("line 3");
}
//fetchProducts();

// reading file in node js
import { readFile } from "fs/promises";

async function readFileContent() {
  let content = await readFile("index.html", "utf-8");
  console.log(content);
}
// readFileContent();
