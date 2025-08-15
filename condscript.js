// Terniary operator
/*let age = 18;
let result = age >= 18 ? "adult" : "not adult";
console.log(result)
*/

//IF ELSE CONDITION 
/* let mode ="light";
 let color;

 if(mode == "dark"){
     color = "black"
}

else{
     color =" white";
 } 
 console.log(color);*/


 //ELSE-IF CONDITION
/*let marks=19;
let grade;

if(marks > 80){
    grade ="Excellent";
}
else if(marks >=60){
    grade ="Good ";
}
else if (marks >50){
    grade =" Average"
}
else if(marks >40){
    grade ="Poor";
}
else{
    grade ="Need to hard work."
}
console.log(grade);
*/

//PRACTICE 
//QUESTION 1

/*let num = prompt("Enter  a number :");
if(num % 5 === 0){
    console.log("The number is given is multiple of 5")
}
else {
    console.log("The given number is not multiple of 5.")
}
*/

//Question 2
let scores = prompt("Enter your score:");
let grade;
if(scores >100){
    console.log("The score is Invalid.")
}
else if (scores >=80){
    console.log(grade ="A")
}
else if (scores >=70 && scores < 79){
    console.log( grade = "B")
}
else if ( scores >=60 &&  scores < 69){
    console.log(grade ="C")
}
else if( scores >=50 && scores < 59){
    console.og(grade ="D")
}
else if ( scores <50){
    console.log(grade ="F")
}


