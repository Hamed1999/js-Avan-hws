// const fs = require("fs");

// // Read all input from stdin
// const input = fs.readFileSync(0, "utf8").trim().split("\n");

// // Simulate your readline() calls
// function readline() {
//   return input.shift();
// }



headphone1 = readline().split(' ');
headphone2 = readline().split(' ');

let result = "NO";

if (headphone1[0] === headphone2[1] || headphone1[0] === headphone1[1] ||
    headphone1[1] === headphone2[0] || headphone2[0] === headphone2[1]){
  result = "YES";
}

console.log(result);