// const fs = require("fs");

// // Read all input from stdin
// const input = fs.readFileSync(0, "utf8").trim().split("\n");

// // Simulate your readline() calls
// function readline() {
//   return input.shift();
// }

const line = readline().split(' ');
const k = parseInt(line);

const settleRooms = function(output, k, ghorfe){
  for (i=1; i<=21; i +=7){
    if (ghorfe < k){
      if (i < 7 || i > 14){
        output += `ghorfe${++ghorfe}`;
      }else{
        output += ".......";
      }
    }else{
      output += ".......";
    }
  }
  return {ghorfe, output};
}

let output = "";
let ghorfe = 0;
for (part=1; part <= 4; part++){
  output += "########.......########\n";

  output += "#";
  ({ghorfe, output} = settleRooms(output, k, ghorfe));
  output += "#\n";
}
output += "#######################";

console.log(output);
