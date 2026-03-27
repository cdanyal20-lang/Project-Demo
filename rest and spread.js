//Spread operator (...)
const arr1 = [1, 2, 3];
const arr2 = [4, 5];

// Merge arrays
const merged = [...arr1, ...arr2];

// Copy array
const copy = [...arr1];

console.log(merged);
console.log(copy)

// object copy & merge

const user1 = {
  name: "Danyal",
  age: 22
};

// Copy + update
const updatedUser1 = {
  ...user,
  age: 23,
  city: "Gujrat"
};

console.log(updatedUser1);
//rest operatoor
//function rest parameter
function total(...nums) {
  let sum = 0;

  for (let num of nums) {
    sum += num;
  }

  return sum;
}

console.log(total(10, 20, 30, 40));//100
// object rest

const student = {
  name: "Ali",
  age: 20,
  city: "Lahore"
};

const { name, ...rest } = student;

console.log(name);
console.log(rest);