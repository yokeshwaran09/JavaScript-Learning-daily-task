// function greet() {
//     console.log("Welcome To Credo Systemz");
// }

// greet() // if i call function greet two times it will print output two times . practical example is it is used in auto debit options

//Without argument , Without return type

// function add(){ //() this is called parameter function or aurguments
//    a=10
//     b=5
//     console.log(a+b)
// }
// add();

//with argument without return type

// function add(a,b,c,d,e){
//     console.log(a+b+c+d+e)
// }
// add(100,90,80,100,100);

//Without arguments,With return type

// function add(){
//     a=100;
//     b=400;
//     return a+b;
// }
// console.log(add());

//with argument,with return value
// function add(a,b,c){
//     return a+b+c;
// }
// console.log(add(10,20,30)); // these are the four types of functions

// function add(a,b){
//     return a+b};
//     let answer=add(10,20);
//     console.log(answer);

// const add=function(){ //function expression-variable expression function- used without argument without return type
//     a=10;
//     b=40;
//     console.log(a+b);
// }
// add();

// const add=function(a,b,c,d,e){
//     console.log(a+b+c+d+e);
// }
// add(2,4,6,8,3);

//return type
// const add=function(){
//     a=500;
//     b=500;
//     return a+b;
// }

// console.log(add());

// const add=function(a,b,c){
//     return a+b+c;
// }
// console.log(add(1,2,3));// variable expression passing function

//arrow function techinc - ES6
// const add=()=>{
//     a=10;
//     b=20;
//     console.log(a+b);
// }
// add();

// const add=(a,b,c,d,e)=>{
//     console.log(a+b+c+d+e);
// }
// add(10,40,30,50,80);

// add=()=>{
//     a=1000;
//     b=700;
//     return a+b;
// }
// console.log(add());

// const add=(a,b,c)=>{
//     return a+b+c;
// }
// console.log(add(10,90,80));

//.......................................................................

//finding square value number

// const square=(number)=>number*number
// console.log(square(5));
// console.log(square (10));
// console.log(square (25));
// console.log(square(50));

//finding ord and even number using function

// const numbercheck=(number)=>{
//     if(number>0){
//     console.log(number,"=> +value");
// }
//     else if(number<0){
//         console.log(number,"=> - value");
//     }
//     else{
//         console.log(number,"=> Zero")
//     }
// }

// numbercheck(5);
// numbercheck(-10);
// numbercheck(30);

//default perameter function

// function greet(name = "Guest user"){
//     console.log("Welcome" , name)
// }
// greet();
// greet("sasi");
// greet("karan");
// greet();
// greet();

// function add(a=0,b=0){
//     return a+b
// }

// console.log(add());
// console.log(add(10,10));

// function square(n){
//     return n*n;
// }
// console.log(square(10));

