//Variables and Data types in javascript
console.log("Welcome to javascript");
fullname = "tokky strik";
console.log(fullname);
let age = 20;
age = 21;
console.log(age);       //variable can be changed
const z = 3.14;
console.log(z);
let age1 = 2;
const price =100;
var fulname = "toky";
const Student = {      //object
    name: "Saira",
    age: 50,
    CGPA: 3.9,
    ispass: true,
};
console.log(Student["age"]);

//OPERATOR & CONDITIONAL STATEMENT

let a = 20;      //ARITHMETIC OPERATOR
let b = 10;
console.log("a+b=",a+b);
console.log("a ** b=",a**b);   //20^10
console.log("a = ", a++);    //unary operator
console.log("a = ",a);
console.log(a==b);     //Comparison operator true or false
let cond1 = a > b;    //  logical operator
let cond2 = a===b;  
console.log(cond1 && cond2);

let mode = "black";     //conditional statement
let color;
if (mode === "dark"){
    color = "black";
}
else if(mode === "blue"){
    color = "blue";
}
else{
    color = "white";
}
console.log(color);

//LOOPS
/* create a for and while loop to display count from 1 to 5 and display each number in console. */
for(let i=1; i<=5; i++){
    console.log(i);
}
// while loop
let index = 0;
while (index < items.length) {
    console.log("while: ${items[index]}");
    index++;
}

// do...while loop
let count = 0;
do {
    console.log("do...while: ${items[count]}");
    count++;
} while (count < items.length);