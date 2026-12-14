// ladder of if else

// let number=-10

// if(number>0){
//     console.log("+ve Value")
// }
// else if(number<0){
//     console.log("-ve Value")
// }
// else if(number==0){
//     console.log("Zero")
// }
// else{
//     console.log("Invalid Number")
// }

//nested of if else

    // let a=50;
    // let b=100;
    // let c=15;

    // if(a>b){
    //     if(a>c){
    //         console.log("A is Biggest Value");
    //     }
    //     else{
    //         console.log("B is the Biggest Value");
    //     }
    // }
    // else{
    //     if(b>c){
    //         console.log("B is the biggest Value");
    //     }
    //     else{
    //         console.log("C is the Biggest Value");
    //     }
    // }

    //switch case

    // let a=10;
    // let b=2;

    // let process="+";
    // switch(process){
    //     case "+":
    //     console.log(a+b);
    //     break;
    //     case"-":
    //     console.log(a-b);
    //     break;
    //     case "*":
    //         console.log(a*b);
    //         break;
    //         case "/":
    //             console.log(a/b);
    //             break;
    //             default:
    //                 console.log("Invalid Proces - Please Enter +,-,*,/");
    //                 break;

    // }

    //ternary operator - if...else
        //condition ? expressioniftrue : expressioniffalse

    // let mark=34;
    // let answer=(mark>=35) ? "Pass" : "Fail"
    // console.log(answer);

    // let number=9;
    // let answer=(number%2==0) ? "Even Number" : "Odd Number"
    // console.log(answer);

    // let year=2028;
    // let answer=(year%4==0) ? "Leep Year" : "Not a Leep Year"
    // console.log(answer);

    //nested ternary operation

    // let age=14;

    // let category=(age>=18) ? "Adult" : (age>=13) ? "Teenager" : "Child";
    // console.log(category);

    // let number=0
    // let answer=(number==0) ? "Zero" : (number>0) ? "+ve Value" : "-ve Value";
    // console.log(answer);

    // let a=500;
    // let b=100;
    // let c=20;
    // let answer=(a>b) ? "A is the Biggest Value" :
    // (b>c) ? "B is the Biggest Value" : "C is the Biggest value"

    // console.log(answer);

    // let a=100;
    // let b=1000;

    // let answer=(a>b) ? "A is greater" : (b>a) ? "B is greater" : "Both are Equal"
    // console.log(answer);

    //task nested if - login validation
    //Electricity Bill Calculator
    //Employee Bonus Calculator
    //Discount calculator based on purchase amount
    //ATM withdraw validation
    //Student scholarship eligiblity calcultor

    //Looping Statement(while loop)-checks test condition first
//Prime Numbers from 1 to 5

// let i=1;
// while(i<=5){
//     console.log(i);
//     i++;
// }

//do while - it checks test condition last

// let i=1;
// do{
//     console.log(i);
//     // console.log("Welcome to Credo Systemz");
//     i++;

// }while(i<=5);

//for loop

// for(let i=1;i<=5;i<=1+i++){
//     // console.log(i);
//     console.log("Welcome to Credo Systemz - Java Script Session")
// }

//print the even number  using while

// let i=1;
// while(i<=10){
//     if(i%2==0){
//         console.log(i);
//     }
//     i++
// }


//odd number

// let i=1;
// while(i<=10){
//     if(i%2!=0){
//         console.log(i);

//     }
//     i++;
// }

// let i=1
// while(i<=10){
//     if(i%2==0){
//         console.log(i+"- Even Number");
//     }
//     else{
//         console.log(i-"Odd Number");
//     }
//     i++
// }


// for(let i=1;i<=10;i++){
//     if(i%2==0){
//         console.log(i)
//     }
// }

// for(let i=1;i<=10;i++){
//     if(i%2!=0){
//         console.log(i);
//     }
// }

// for(let i=1;i<=10;i++){
//     console.log(i+ " * 5 = "+i*5 );
// }

//break

// for(let i=1;i<=10;i++){
// if(i==5){
//     // break;
//     continue;
// }
// console.log(i);
// }

// for(let i=10;i>=1;i--){
//     console.log(i);
// }

//sum of numbers from 1 to 10

// let sum=0;
// for(let i=1;i<=10;i++){
//     sum+=i;
//     console.log("sum=" +sum);
// }
// console.log("Answer -",sum);

//factorial of number

// let number=5;
// let factorial=1;

// for(let i=1;i<=number;i++){
//     factorial*=i;
//     // factorial=factorial*i;
//     console.log("i = "+i+ "factorial=" +factorial);
// }
// console.log("Answer=",factorial);