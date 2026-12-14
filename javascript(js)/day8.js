// let students=["Yokesh","Kumar","Arun","Raj"];
// console.log(students);
// console.log(students[0]);
// console.log(students[3]);

//Array created as two types
//1.Array Literal

// let numbers=[10,20,30,40];
// console.log(numbers);

//2.using array constructor

// let numbers=new Array(10,20,30,40,50,60,70,80,90,100);
// console.log(numbers);

//Array with different data types or parameters

// let data=["Yokesh",35000,10000,true,"Yokesh@gmail.com"];
// console.log(data);

//Using Array.from()
// let letters=Array.from("Yokesh");
// console.log(letters);

//Array Index and Length

// let numbers=[10,20,30,40,50]; //index - 0, Length - 1 count
// console.log(numbers[0]);
// console.log(numbers[4]);
// console.log(numbers.length);
// console.log("Length :", numbers.length);

//Add and Remove

// let students=["Yokesh" , "Kumar" , "Raj"];
// console.log(students);
// //Add
// students.push("Yokeshwaran");
// console.log(students.push("Karthik"));
// console.log(students);

// console.log(students[0]);

// //Update
// students[0]="Sunder";
// console.log(students[0]);

// //Delete using index

// delete students[1];
// console.log(students);

// let fruits=["Apple", "Banana"];
// fruits.push("Orange");
// console.log(fruits);

// console.log(fruits.pop());
// console.log(fruits);

// let fruits=["Apple", "banana"];
// console.log(fruits);
// console.log(fruits.unshift("Mango"));
// console.log(fruits)

// console.log(fruits.shift());
// console.log(fruits);

//-----------------------------------------------------------------------------------------------------

//searching methods - 

// let numbers=[10,40,30,40,50];
// console.log(numbers.indexOf(40));
// console.log(numbers.lastIndexOf(40));
// console.log(numbers.includes(300));

//Task - find(), findIndex(), findLast(), findLastIndex()

//--------------------------------------------------------------------------------------

//Iteration and Transformation methods

// let numbers=[10,20,30,40];
// numbers.forEach(n => console.log(n*2));

// let names = ["Yokesh", "Kumar", "Bala"];
// names.forEach((name,index) =>{
//     console.log(index+1, "-",name);
// });