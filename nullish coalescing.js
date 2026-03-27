let value1 = 0;
let result1 = value1 || 100;
let result2 = value1 ?? 100;

console.log(result1); // OR operator
console.log(result2); // Nullish operator
// output: 100
// output: 0
// object + real use case

const user = {
  name: "Danyal",
  age: null
};

let age = user.age ?? 18;
console.log(age); //18 (because user.age is null, so it uses the default value 18)


