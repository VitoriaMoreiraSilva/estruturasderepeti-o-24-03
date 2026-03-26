let original = [1, 2, 3, 4, 5];
let invertido = [];

let i = original.length - 1;

while (i >= 0) {
  invertido.push(original[i]);
  i--;
}

console.log(invertido);