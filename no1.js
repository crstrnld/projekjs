let x = 10;
let y = 20;

let temp = x; // simpan nilai x
x = y;        // tukar x dengan y
y = temp;     // tukar y dengan nilai awal x

console.log("x =", x); // 20
console.log("y =", y); // 10
