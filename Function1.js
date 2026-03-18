function displayStudentInfo(students) {
    if (!Array.isArray(students) || students.length === 0) {
        console.log("No student data available.");
        return;
    }

    let totalCGPA = 0;
    let passCount = 0;

    students.forEach(student => {
        console.log(`Name: ${student.name}`);
        console.log(`Age: ${student.age}`);
        console.log(`CGPA: ${student.CGPA}`);
        console.log(`Passed: ${student.isPass ? "Yes" : "No"}`);
        console.log('-------------------');

        totalCGPA += student.CGPA;
        if (student.isPass) {
            passCount++;
        }
    });

    const averageCGPA = totalCGPA / students.length;
    console.log(`Average CGPA: ${averageCGPA.toFixed(2)}`);
    console.log(`Number of students who passed: ${passCount}`);

    return {
        averageCGPA: averageCGPA,
        passingStudents: passCount
    };
}

// ...existing code...
function sendMessage(message, callback) {
    if (typeof callback !== 'function') {
        throw new TypeError("callback must be a function");
    }
    callback(message);
}

// example usage
sendMessage("Hello, world!", msg => console.log("Received:", msg));