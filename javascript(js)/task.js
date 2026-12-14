// 1. Swap two numbers without using a third variable

// let a = 10;
// let b = 20;

// a = a + b;
// b = a - b;
// a = a - b;

// console.log("1. Swap Numbers:", a, b);


// 2. Total, Average and Percentage of five subjects

// let sub1 = 80;
// let sub2 = 75;
// let sub3 = 90;
// let sub4 = 85;
// let sub5 = 70;

// let total = sub1 + sub2 + sub3 + sub4 + sub5;
// let average = total / 5;
// let percentage = (total / 500) * 100;

// console.log("2. Total:", total);
// console.log("Average:", average);
// console.log("Percentage:", percentage + "%");


// 3. Convert string into number and add 100

// let num = "250";
// let result = Number(num) + 100;

// console.log("3. String Conversion:", result);


// 4. Compare two values using ==, ===, !=, !==

// let x = 10;
// let y = "10";

// console.log("4. == :", x == y);
// console.log("=== :", x === y);
// console.log("!= :", x != y);
// console.log("!== :", x !== y);


// 5. Calculate Gross Salary

// let basicSalary = 25000;
// let hra = 5000;
// let da = 3000;

// let grossSalary = basicSalary + hra + da;

// console.log("5. Gross Salary:", grossSalary);


// 6. Product price after two successive discounts

// let price = 1000;
// let discount1 = 10;
// let discount2 = 20;

// let afterFirstDiscount = price - (price * discount1 / 100);
// let finalPrice = afterFirstDiscount -
//                  (afterFirstDiscount * discount2 / 100);

// console.log("6. Final Price:", finalPrice);


// 7. Check eligibility based on age and experience

// let age = 25;
// let experience = 2;

// let eligible = age >= 21 && experience >= 1;

// console.log("7. Eligible:", eligible);


// 8. Demonstrate x++, ++x, x--, --x

// let p = 5;

// console.log("8. x++ :", p++);
// console.log("After x++ :", p);

// console.log("++x :", ++p);

// console.log("x-- :", p--);
// console.log("After x-- :", p);

// console.log("--x :", --p);


// 9. Use ?? to provide default username and city

// let username = null;
// let city = undefined;

// let defaultUsername = username ?? "Guest";
// let defaultCity = city ?? "Chennai";

// console.log("9. Username:", defaultUsername);
// console.log("City:", defaultCity);


// 10. Student result summary using logical operators

let tamil = 80;
let english = 75;
let maths = 90;

let pass = tamil >= 35 &&
           english >= 35 &&
           maths >= 35;

let distinction = pass &&
                  (tamil + english + maths) / 3 >= 75;

console.log("10. Tamil:", tamil);
console.log("English:", english);
console.log("Maths:", maths);

console.log("Total:", tamil + english + maths);
console.log("Average:", (tamil + english + maths) / 3);
console.log("Pass:", pass);
console.log("Distinction:", distinction);