//PRACTICE
//QUESTION 1
let marks = [85,97,44,37.76,60];
let sum = 0;
// FOR-OF loop
for(let val of marks ){
    sum += val;
}
let avg = sum / marks.length;
console.log(`the average marks of the entire class is ${avg}`);

//FOR loop
for( let i =0;i<marks.length;i++){
    sum += i;
} 
let average = sum / marks.length;
console.log("The average marks  of the entire class: ",average);

//FOR each loop
//QUESTION2
// for of loops 
let prices = [250,645,300,900,50];
let i =0;
for(let val of prices){
    console.log(`valuen at index ${i} = ${val}`);
    let offer = val / 10;
    prices[i] = prices[i]-offer;
    console.log(`Prices after offer = ${prices[i]}`);
    i++; 
}

// for loop 
for( let j =0 ;j < prices.length; j++){
    offer = prices[j] /10;
    prices[j] = prices[j] - offer;
}
console.log(`The price of items after offer : ${prices}`);
console.log("The price of items after offer", prices);


//Question 3
let companies = ["Bloomberg","Microsoft","Uber","Google","IBM","Netflix"];
console.log(companies);
//A.console.log("Removed:",companies.shift());
//console.log("After removal of first company from the array list : " ,companies)
// B. console.log(companies.splice(2,1,"ola"));
//console.log(companies);
console.group(companies.push("Amazon"));
console.log(companies);