/*
function myfunction(msg){
    console.log("hello world");
    console.log(msg);
}
myfunction();
myfunction("Ilove js");
*/

/*
let arrowSum = (a,b) => {
    return a+b;
}
*/

//Practice
//Question 1 

//  function countVowels(str) {
//     let count = 0;
//     for(let char of str){
//         if(char == 'a' || char == 'e' ||  char == 'i' ||  char == 'o' ||  char == 'u' ){
//             count++;
//         }
//     }
//     console.log(count);
//  }
/*
 //Question 2
 let countVowels = (str) =>{
    let count = 0;
    for(let char of str){
        if (char == 'a' || char == 'e' ||  char == 'i' ||  char == 'o' ||  char == 'u'){
            count++;
        }
    }
  
    return count;
 }
*/
// Queestion 3
/*
let arr = [2,4,6,5];
arr.forEach((ar) => {
    console.log(ar*ar);
});
*/

// MAP:- It is also like forEach but create new Array with the results of some operation.
/*
let nums = [23, 21, 56, 28, 3];

 let newArr = nums.map((val) => {
    return val * 2;
});

console.log(newArr);
*/

// Filter:-It create new array of elements that gives true for conditions.
/*
let nums = [4, 6, 8, 5, 7];

let evenArr = nums.filter((val) => {
    return val % 2 == 0;
});

console.log(evenArr);
*/

//REDUCE:- It just reduce by performing some operation and return in single vale.
/*
let nums = [2, 6, 8, 9, 13];

let output = nums.reduce((prev,cur) => {
    return prev > cur ?prev : cur ;
});

console.log(output);
*/
//QUESTION 4
/*
let marks = [75, 85, 46, 90, 95, 69];

const highMarks = marks.filter((val) => {
    return val >= 90;
});

console.log(highMarks);
*/

//QUESTION 5
/*
let n = prompt("Enter a number: ");
let arr = [];

for(let i = 1; i<=n; i++){
    arr[i-1] = i; 
}
console.log(arr);

let sum = arr.reduce((prev,cur) => {
    return prev + cur;
});
console.log("sum of the given array is : ",sum);

let product = arr.reduce((prev,cur) => {
    return prev * cur;
});
console.log(" Product of the given array is : ",product);
*/


