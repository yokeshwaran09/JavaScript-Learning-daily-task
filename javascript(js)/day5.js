//what is string - it is data type used to store text,charecters ,words and sentences

// let Name="Yokesh";
// let course='java script';
// console.log(Name);
// console.log(course);
// //backtick technical name is template literal//
// let Message=`included DOM`;
// console.log(Message);

//length  - Return the string length
//in index value - count start from 0, in length start from 1
// let Name="Yokesh Raj R";
// console.log(Name.length);

// console.log("Welcome to 'credo systemz' ") // with in double courts we can use single courts
// console.log('Welcome to "credo systemz" '); //with in single courts we can use double courts

//template literal

// let studentName="Yokesh";
// let course="FullStack Developer";
// let fees = 30000

// console.log (`Welcome ${studentName} your course - ${course} your course Fees - ${fees}`); //with backtick
// console.log("Welcome "+ studentName +  " your course - "+ course + "your Fees - "+ fees); //without backtick

//index - partucular Character at an index

// let text="Java Script";
// console.log(text.length);
// console.log(text[3]);
// console.log(text[text.length-1]);//reading back -length counts UTF-16 code units,so it reepts last word
// console.log(text.toUpperCase() );
// console.log(text.toLowerCase());

//identify charecters -ChatAt() - get Charecters at an index
// console.log(text.charAt(0));

//Task- charCodeAt(), codePointAt(), at().

//to search perticular method - //indexOf() - first matching value
// console.log(text.indexOf("a"));

// //lastIndexOf()- Last Matching Index

// console.log(text.lastIndexOf("a"))

//includes() - Check whether data is exist(it checks there or not)
// let text = "Programming";
// console.log(text.includes("ing"));

//start with() - it checks in begining
// console.log(text.startsWith("Pro"));

//Ends with()- it checks at the last(End)
// console.log(text.endsWith("ings"));

//task - search() , match() , matchAll()

//slice() - Extract the value // it is older techniqe
// console.log("JavaScript".slice(0,7));

//subString - Extract the value based on start and end // it is current technique(New)

// console.log("JavaScript".substring(0,4));

//concodinate - conCat() it joins the string
// console.log("Welcome".concat("Credo Systemz"));

// let FName = "Yokesh";
// let LName = "Raj";
// console.log(FName.concat(" ", LName));

//Replace - replace() first matching value

// let check="Cat Call";
// console.log(check.replaceAll("C" , "B"));

// //repeat()- Repeat the string
// console.log("Welcome to Credo Systemz".repeat(5));

//trim() - Remove the white spaces at both ends
// let Name="        Yokesh         ";
// // console.log(Name);
// console.log(Name.trim());

// //trim start() - remove the whitespaces at the start
// console.log(Name.trimStart())
// // trimEnd()- Remove white spces at the end
// console.log(Name.trimEnd());

//Split()- Split into an array

// let check="Java ,Python,Java Script ,Sql";
// console.log(check.split(","));//we can also aplit by space

//task - iswellFormed(),towellFormed(),normLize().


// let text="Java Script";
// console.log(text.at(-1));
// console.log(text.at(1));

// let check=["SQL", "MYSQL", "POSTGRE SQL", "ORACLE", "MS SQL SERVER"];
// console.log(check.join("-"));
// let number="638";
// console.log(number.padEnd(10,"*"));

//math

// let a=5;
// let b=4;
// // console.log(Math.sqrt(a));
// // console.log(Math.sqrt(b));
// // console.log(Math.max(a,b));
// // console.log(Math.min(a,b));
// console.log(Math.pow(a,b));

//java Script math properties

//math.PI-Mathematical constant PI
// console.log(Math.PI);

//Math.E-Eule's number
// console.log(Math.E);

//Math.SQRT2 - Square Root of 2
// console.log(Math.SQRT2);

//Math .SQRT_2-square root of 1/2
// console.log(Math.SQRT1_2);

//Math.LN2-Noturallogrithem of 2
// console.log(Math.LN2);
// console.log(Math.LN10);

//10 power of E
// console.log(Math.LOG2E);
// console.log(Math.LOG10E);