const students = [
    { name: "Saira", age: 50, CGPA: 3.9, isPass: true },
    { name: "Ali", age: 22, CGPA: 3.5, isPass: true },
    { name: "John", age: 19, CGPA: 2.8, isPass: false },
    { name: "Maria", age: 21, CGPA: 3.7, isPass: true },
    { name: "Danyal", age: 23, CGPA: 3.2, isPass: true },
];

students.forEach(student => {
    console.log(`Name: ${student.name}`);
    console.log(`Age: ${student.age}`);
    console.log(`CGPA: ${student.CGPA}`);
    console.log(`Passed: ${student.isPass}`);
    console.log('-------------------');
});