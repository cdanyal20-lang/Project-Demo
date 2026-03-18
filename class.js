class Teacher {
    constructor(name, subject, yearsExperience) {
        this.name = name;
        this.subject = subject;
        this.yearsExperience = yearsExperience;
    }

    info() {
        return `${this.name} teaches ${this.subject} and has ${this.yearsExperience} years experience`;
    }
}

class School {
    constructor(name, teachers = []) {
        this.name = name;
        this.teachers = teachers;
    }

addTeacher(teacher) {
        this.teachers.push(teacher);
    }

    listTeachers() {
        console.log(`School: ${this.name}`);
        this.teachers.forEach(t => console.log(t.info()));
    }
}

const msKhan = new Teacher("Ms. Khan", "Mathematics", 8);
const mrLee = new Teacher("Mr. Lee", "Physics", 12);

const cityHigh = new School("City High", [msKhan]);
cityHigh.addTeacher(mrLee);
cityHigh.listTeachers();