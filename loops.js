//FOR LOOPS
/*let N = prompt("Enter the number till u want add ");
let sum = 0;
for(let i =1; i<=N; i++){
    sum+= i;
}
console.log(sum);
*/


//WHILE LOOPS
let i = 0;
while(i<=5){
    console.log("i is =",i);
    i++;
}


// DO-WHILE LOOPS
let j = 1;
do{
    console.log("😇")
    j++;
}
while(j<6);

//FOR-of LOOPS
let str ="ILOVEJS"
let size = 0;
for(let s of str){
    console.log("s is:",s);
    size++;
}
console.log("size of string:",size)


//FOR-in LOOPS
 let student = {
    name : "Jonas",
    age : 20,
    cgpa : 9.5,
    isPass : true,
 }
 for( let i in student){
    console.log("i is:",i ,".value:",student[i])
 }

 //PRACTICE
 
 //Question 1
  let n = 100;
  for(let i =0; i<100; i++){
    if(i % 2 == 0){
        console.log("All even number between 0 to 100 are:",i)
    }
  }


  //Question 2
  let gameNum = 50;
  let userNum = prompt("Guess the gamenumber :");
  while(userNum != gameNum){
     userNum=prompt("You entred the wrong number.Guess ahain...!");
  }
  console.log("Congratulation, you entred  the right number.")