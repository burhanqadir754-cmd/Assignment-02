// Chapter 12 to 13
// var ch =prompt("Enter any number")

// if (ch >= "0" && ch <= "9") {
//   console.log("Number");
// } else if (ch >= "A" && ch <= "Z") {
//   console.log("Uppercase letter");
// } else if (ch >= "a" && ch <= "z") {
//   console.log("Lowercase letter");
// }

// var a =prompt("Enter you first number")
// var b =prompt("Enter you second number")
// if (a>b) {
//     console.log("A is greter than...")
// }
// else if(b>a){
//     console.log("B is greater than...")
// }
// else{
//     console.log("A and B are Equal...")
// }

// var num=prompt("Enter your number")
// if (num>0) {
//     console.log("Number is positive...")
// }
// else if(num<0){
//     console.log("Number is negative...")
// }
// else{
//     console.log("number is zero")
// }

// var vow=prompt("Enter any five vowel")
// if (vow=="a" || vow=="e" || vow=="i" || vow=="0" || vow=="u") {
//     console.log("True")
// }
// else{
//     console.log("False")
// }

// var correctPassword = "Hibu_Hamz";
// var userPassword = prompt("Enter your password");

// if (userPassword === "" || userPassword === null) {
//   console.log("Please enter your password");
// } else if (userPassword === correctPassword) {
//   console.log("Correct! The password you entered matches the original password");
// } else {
//   console.log("Incorrect password");
// }

// var greeting; 
// var hour =prompt("Enter the hour")
// if (hour < 18) { 
// console.log("Good Day!..")
// }
// else {
// console.log("Good Evening!..")
// } 

var time = prompt("Enter time (6am, 12pm, 6pm):");

if (time == "6am") {
  console.log("Good Morning!");
} else if (time == "12pm") {
  console.log("Good Afternoon!");
} else if (time == "6pm") {
  console.log("Good Evening!");
} else {
  console.log("Good Night!");
}