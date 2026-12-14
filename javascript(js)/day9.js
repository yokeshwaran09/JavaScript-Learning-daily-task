// let numbers=[1,2,3,4,5,6,7,8,9,10]; //map
// let answers=numbers.map(n=>n*5);
// console.log(answers);

// let even=numbers.filter(n=>n%2==0);//filter
// console.log(even);

// let odd=numbers.filter(n=>n%2!=0);
// console.log(odd);

//reducer
// let total=numbers.reduce((sum,n)=>sum+n,0);
// console.log(total);

//sorting and reverse methods

//sort(),reverse(),toSorted(),toReversal()

//-------------------------------------------------------------------------------
//copy and Extracting methods
//Slice(),conCat(),toSpliced(),copyWithin()

// let numbers=[10,20,30,40,50];
// // console.log(numbers.slice(1,4));
// //1<4 - 1,2,3

// //conCat - joining Data
// console.log(numbers.concat([60,70,80]));
// console.log(numbers);
//---------------------------------------------------------------------------------------

//checking and Joining Methods

//join(),tostring(),every(),some(),flat(),isArray()

// let numbers=[10,20,30,40,50];
// // console.log(numbers.join(" - "));
// console.log(typeof(numbers.toString()));

//Array  Creations and Static methods

//Array.isArray(),Array.from(),Array.of(),Array.fromAsync().

// let fruits=["Apple","Banana","Orange","Mango",];
// console.log([...fruits.keys()]);
// console.log([...fruits.values()]);
// console.log([...fruits.entries()]);

//interview program

// let numbers=[1,2,3,4,5];
// let answer=numbers.map(n=>n*2);
// console.log("Original : ", numbers);
// console.log("New : ", answer);

//Display all array elements

// let numbers=[10,20,30,40,50];
// for(let i=0;i<numbers.length;i++){
//     console.log(numbers[i]);
// }

//find the array length

// let students=["Ravi","Kumar","Priya","Sai","Arun"];
// console.log("Total Students : " , students.length);

//Add Elements using push method(),remove the last element using pop()

// let fruits=["Apple" , "Banana"];
// fruits.push("Orange");
// fruits.push("Mango");
// console.log(fruits);
// fruits.pop();
// console.log(fruits);

//Add elements at begining, Remove first element
// let numbers=[10,20,30];
// numbers.unshift(1);
// console.log(numbers);
// numbers.shift();
// console.log(numbers);

//Find sum of array elements

// let numbers=[10,20,30,40,50];
// let sum=0;
// for(let num of numbers){
//     sum+=num;//sum=sum+num
//     console.log("steps : " , sum);
// }


//find largest numbers

// let numbers=[10,100,50,40,900];

// let largest=numbers[0];

// for (let num of numbers){
//     if (num >largest){
//         largest=num;
//         console.log("Steps -  ",largest);
//     }
// }
// console.log("Largest : " , largest);

