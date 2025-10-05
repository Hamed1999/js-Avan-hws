// const fs = require("fs");

// // Read all input from stdin
// const input = fs.readFileSync(0, "utf8").trim().split("\n");

// // Simulate your readline() calls
// function readline() {
//   return input.shift();
// }


inputline = readline().split('');

let vowels = 0;

inputline.forEach(letter => {
  switch (letter){
    case "a":
    case "e":
    case "i":
    case "o":
    case "u":
      vowels++;
      break;
  }
});

console.log(2**vowels);