// 1
// var input = window.prompt("Enter input");
// document.getElementById("input").innerHTML = "output :"+ input;



// 2
// var number =Number( window.prompt("Enter a number"));
// if (number %3 === 0 && number %4 === 0) {
//     document.getElementById("num").innerHTML +=("output Yes");
// } else {
//     document.getElementById("num").innerHTML +=("output no");
    
// }



// 3

// var num1=Number(window.prompt("Enter number 1"));
// var num2=Number(window.prompt("Enter number 2"));
// if (num1 > num2) {
//     document.getElementById("numbers").innerHTML=("the max number is:")+(num1);
// } else {
//     document.getElementById("numbers").innerHTML=("the max number is:")+(num2);
    
// }


// 4
// var pos=Number(window.prompt("Enter a nubmer"));
// if (pos>0) {
//      document.getElementById("pos").innerHTML=("the number is: posative");
   
// } else {
//      document.getElementById("pos").innerHTML=("the number is: negative");
    
// }




// 5
// var num1 = Number(window.prompt("Enter the first number"));
// var num2 = Number(window.prompt("Enter the second number"));
// var num3 = Number(window.prompt("Enter the third number"));

// if (num1 > num2 && num1 > num3) {

//     document.getElementById("max").innerHTML = "The max number is: " + num1;

// } else if (num2 > num1 && num2 > num3) {

//     document.getElementById("max").innerHTML = "The max number is: " + num2;

// } else {

//     document.getElementById("max").innerHTML = "The max number is: " + num3;

// }


// if (num1 < num2 && num1 < num3) {

//     document.getElementById("min").innerHTML = "The min number is: " + num1;

// } else if (num2 < num1 && num2 < num3) {

//     document.getElementById("min").innerHTML = "The min number is: " + num2;

// } else {

//     document.getElementById("min").innerHTML = "The min number is: " + num3;

// }



// 6
// var odd= Number(window.prompt("Enter the number"));
// if (odd%2!==0) {
//        document.getElementById("odd").innerHTML = "The  number is: odd" ;
 
// } else {
//        document.getElementById("odd").innerHTML = "The  number is: even" ;
    
// }



// 7
// var speach=window.prompt("Enter word");
// if (speach=="a" || speach=="o" || speach=="e" || speach=="u" || speach=="i") {
//     document.getElementById("speach").innerHTML=" vowel"; 
// } else {
//         document.getElementById("speach").innerHTML="Consonant";

// }

// 8

// var nubmer=Number(window.prompt("Enter a number"));
// for (var i = 1; i <= nubmer; i++) {
//    document.getElementById("loop").innerHTML+=i;

// }


// 9
// var x ;
// var multiplication=Number(window.prompt("Enter a number"));
//  for (var i = 1; i <= 12; i++) {
//     x= i*multiplication;
//  document.getElementById("multiplication").innerHTML+= x + " ";

//  }   

//  10

// var number=Number(window.prompt("Enter a number"));
//  for (var i = 2; i <= number; i+=2) {

//  document.getElementById("even").innerHTML+= i + " ";

//  } 


// 11
//  var num1= Number(window.prompt("Enter the first number"));
//  var num2= Number(window.prompt("Enter the secound number"));
// result= num1**num2;
// document.getElementById("power").innerHTML=result;


// 12
//  var num1= Number(window.prompt("Enter the first number"));
//  var num2= Number(window.prompt("Enter the secound number"));
//  var num3= Number(window.prompt("Enter the thied number"));
//  var num4= Number(window.prompt("Enter the fourth number"));
//  var num5= Number(window.prompt("Enter the fifth number"));
// result=( num1+num2+num3+num4+num5)/5;
// document.getElementById("average").innerHTML=("the average is :")+result;



// 13

// var num=Number(window.prompt("Enter a number"));
// if (num===1) {
//     document.getElementById("mm").innerHTML=31
// } else if (num===2) {
//         document.getElementById("mm").innerHTML=28

// } else if (num===3) {
//         document.getElementById("mm").innerHTML=31

// } else if (num===4) {
//         document.getElementById("mm").innerHTML=30

// } else if (num===5) {
//         document.getElementById("mm").innerHTML=31

// } else if (num===6) {
//         document.getElementById("mm").innerHTML=30

// } else if (num===7) {
//         document.getElementById("mm").innerHTML=31

// } else if (num===8) {
//         document.getElementById("mm").innerHTML=31

// } else if (num===9) {
//         document.getElementById("mm").innerHTML=30

// }else if (num===10) {
//         document.getElementById("mm").innerHTML=31

// } else if (num===11) {
//         document.getElementById("mm").innerHTML=30

// } else{
//         document.getElementById("mm").innerHTML=31

// }
 


// 14

// var physics = Number(window.prompt("Enter Physics mark"));
// var chemistry = Number(window.prompt("Enter Chemistry mark"));
// var biology = Number(window.prompt("Enter Biology mark"));
// var mathematics = Number(window.prompt("Enter Mathematics mark"));
// var computer = Number(window.prompt("Enter Computer mark"));

// var total = physics + chemistry + biology + mathematics + computer;

// var percentage = (total / 500) * 100;

// document.getElementById("grad").innerHTML = "Percentage = " + percentage + "%";

// if (percentage >= 90) {

//     document.getElementById("grade").innerHTML = "Grade A";

// } else if (percentage >= 80) {

//     document.getElementById("grade").innerHTML = "Grade B";

// } else if (percentage >= 70) {

//     document.getElementById("grade").innerHTML = "Grade C";

// } else if (percentage >= 60) {

//     document.getElementById("grade").innerHTML = "Grade D";

// } else if (percentage >= 40) {

//     document.getElementById("grade").innerHTML = "Grade E";

// } else {

//     document.getElementById("grade").innerHTML = "Grade F";

// }


// 16

//  var num= Number(window.prompt("Enter number"));
// switch (num) {
//     case 1:
//       document.getElementById("mounth").innerHTML=("the Days in this mounth  is :")+ 31;
 
//         break;
// case 2:
//       document.getElementById("mounth").innerHTML=("the Days in this mounth  is :")+ 28;
 
//         break;
// case 3:
//       document.getElementById("mounth").innerHTML=("the Days in this mounth  is :")+ 31;
 
//         break;
// case 4:
//       document.getElementById("mounth").innerHTML=("the Days in this mounth  is :")+ 30;
 
//         break;
// case 5:
//       document.getElementById("mounth").innerHTML=("the Days in this mounth  is :")+ 31;
 
//         break;
// case 6:
//       document.getElementById("mounth").innerHTML=("the Days in this mounth  is :")+ 30;
 
//         break;
// case 7:
//       document.getElementById("mounth").innerHTML=("the Days in this mounth  is :")+ 31;
 
//         break;
// case 8:
//       document.getElementById("mounth").innerHTML=("the Days in this mounth  is :")+ 31;
 
//         break;
// case 9:
//       document.getElementById("mounth").innerHTML=("the Days in this mounth  is :")+ 30;
 
//         break;
// case 10:
//       document.getElementById("mounth").innerHTML=("the Days in this mounth  is :")+ 31;
 
//         break;
// case 11:
//       document.getElementById("mounth").innerHTML=("the Days in this mounth  is :")+ 30;
 
//         break;

//     default:
//               document.getElementById("mounth").innerHTML=("the Days in this mounth  is :")+ 31;

//         break;
// }


// 16

// var con =window.prompt("Enter a character") ;

// switch (con) {
//     case "o":
//       document.getElementById("con").innerHTML=("vowel");
//         break;
// case "u":
//       document.getElementById("con").innerHTML=("vowel");
//         break;
//         case "i":
//       document.getElementById("con").innerHTML=("vowel");
//         break;
//         case "a":
//       document.getElementById("con").innerHTML=("vowel");
//         break;
//         case "e":
//       document.getElementById("con").innerHTML=("vowel");
//         break;
//     default:
//       document.getElementById("con").innerHTML=(" Consonant ");

//         break;
// }



// 17



// var num1 = Number(window.prompt("Enter the first number"));
// var num2 = Number(window.prompt("Enter the second number"));

// switch (true) {

//     case (num1 > num2):
//         document.getElementById("max").innerHTML = "Max = " + num1;
//         break;

//     case (num2 > num1):
//         document.getElementById("max").innerHTML = "Max = " + num2;
//         break;

//     default:
//         document.getElementById("max").innerHTML = "Both numbers are equal";
//         break;
// }



// 18

// var num=Number(window.prompt('Enter a number')) ;
// switch (true) {
//     case (num %2 == 0):
//        document.getElementById("odd").innerHTML = "the number is even";
//         break;

//     default:
//       document.getElementById("odd").innerHTML = "the number is odd";

//         break;
// }

// 19
// var num = Number(window.prompt("Enter a number"));

// switch (true) {

//     case (num > 0):
//         document.getElementById("pos").innerHTML = "The number is Positive";
//         break;

//     case (num < 0):
//         document.getElementById("pos").innerHTML = "The number is Negative";
//         break;

//     default:
//         document.getElementById("pos").innerHTML = "The number is Zero";
//         break;
// }



// 20
var num1 = Number(window.prompt("Enter the first number"));
var num2 = Number(window.prompt("Enter the second number"));

var operator = window.prompt("Enter operator (+, -, *, /)");

switch (operator) {

    case "+":
        document.getElementById("result").innerHTML = "Result = " + (num1 + num2);
        break;

    case "-":
        document.getElementById("result").innerHTML = "Result = " + (num1 - num2);
        break;

    case "*":
        document.getElementById("result").innerHTML = "Result = " + (num1 * num2);
        break;

    case "/":
        document.getElementById("result").innerHTML = "Result = " + (num1 / num2);
        break;

    default:
        document.getElementById("result").innerHTML = "Invalid Operator";
        break;
}