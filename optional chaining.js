const user = {
  name: "Danyal",
  address: {
    city: "Gujrat",
    country: "Pakistan"
  }
};

// Normal access
console.log(user.address.city); // Gujrat

// Optional chaining
console.log(user?.address?.city); // Gujrat

// Property missing case
console.log(user?.contact?.phone); // undefined (NO ERROR)


const students = [
  {
    name: "Ali",
    marks: {
      math: 85
    },
    getResult: function () {
      return "Pass";
    }
  },
  {
    name: "Ahmed"
  }
];

// Access existing data
console.log(students[0]?.marks?.math); // 85

// Access missing nested property
console.log(students[1]?.marks?.math); // undefined

// Optional function call
console.log(students[0]?.getResult?.()); // Pass
console.log(students[1]?.getResult?.()); // undefined


