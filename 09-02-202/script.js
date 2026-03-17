// let students = {
//     name:"Mahesh",
//     age:20,
//     marks:[90,60,80,99,55]
// }

//  displayDetails.function(params)
//     {
//     return students

// }

// my Object is students and attributes are name, age marks, and i want to show in my terminal using displayDetails function and if i click set average marks it show my avergae marks in terminal.Object
// 6

// class Student {

//   // constructor
//   constructor(name, age, marks) {
//     this.name = name;
//     this.age = age;
//     this.marks = marks;
//   }

//   displayDetails() {
//     console.log("Student Details");
//     console.log("Name :", this.name);
//     console.log("Age  :", this.age);
//     console.log("Marks:", this.marks);
//   }

//   // calculate average marks
//   setAverageMarks() {
//     let total = 0;

//     for (let i = 0; i < this.marks.length; i++) {
//       total += this.marks[i];
//     }

//     let average = total / this.marks.length;
//     console.log("Average Marks :", average);
//   }
// }

// // creating object
// let student1 = new Student("Mahesh", 18, [80, 75, 90, 85]);

// // calling functions
// student1.displayDetails();
// student1.setAverageMarks();

let student = {
  name: "Mahesh MAX",
  age: 18,
  marks: [80, 75, 90, 85],

  // display function
  displayDetails: function () {
    console.log("Student Details");
    console.log("Name :", student.name);
    console.log("Age  :", student.age);
    console.log("Marks:", student.marks);
  },

  // average function
  setAverageMarks: function () {
    let total = 0;

    for (let i = 0; i < student.marks.length; i = i + 1) {
      total += student.marks[i];
    }

    let average = total / student.marks.length;
    console.log("Average Marks :", average);
  },
};

student.displayDetails();
student.setAverageMarks();








