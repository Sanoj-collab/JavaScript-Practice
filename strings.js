let str = {
 item : "book",
 price : 50,
} 

console.log("The price of " ,str.item ,"is",str.price);

//String interpolation
console.log(`The price of ${str.item} is ${str.price}`);
console.log(`This is literals template ${1+4+2+3}`);


let str1 = "sanojfoundation      ";
let str2 = "In India"
 
//STRING METHODS
 //String length: count the alphabet in string 
console.log(str1.length);


//String upperCase: change the string in uppercase
   str1 = str1.toUpperCase();
 console.log(str1);


// String lowerCase: change whole string in lowwercase 
 str1 = str1.toLowerCase();
 console.log(str1);

//String trim: Trim the space of the sentence (at the start and end )
console.log(str1.trim());


//String Slice: cut the string at given index number 
console.log(str1.slice(4,8));

// String Concation: join the two string 
console.log(str1.concat(str2));

//String Replacement: replace the string by search value to new value .
console.log(str1.replace("j","k"));
str1 = str1.replace("d","t");
console.log(str1);

// String char at: it give the alphabet on the given index poistion
console.log(str1.charAt(12));




//PRACTICE
// Question 1
let fullName = prompt("Enter your full name: ");
/*let userName = "@" + fullName + fullName.length;
console.log(userName);*/
/*
let str3 = "@" + fullName.concat(fullName.length);
  console.log(str3);
*/
