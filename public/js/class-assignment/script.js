// Q1

let age = +prompt("Enter your age")

if (age > 17) {
    console.log("You are eligible!");
} else {
    console.log("You are not  eligible!");
}

// Q2

let name = prompt("Enter your name!")

console.log(name.toUpperCase());

console.log("Total charactrers are", name.length);

// let x = name.replace("hasan", "found")

// if (name != x) {
//     console.log("Found name \"hasan\".");
// } else {
//     console.log("The name \"hasan\" was not found.");
// }

let found = false;

for (i = 0; i < name.length; i++) {
    if (name.slice(i, i + 5) == "hasan") {
        found = true;
        break;
    }
}

if (found) {
    console.log("Found name \"hasan\".");
} else {
    console.log("The name \"hasan\" was not found.");
}
// Q3

let num = +prompt("Enter an integer")

if (num == 0) {
    console.log("The number is zero");
} else if (num > 0) {
    console.log("The number is positive");
} else if (num < 0) {
    console.log("The number is negative");
}

if (num % 2 == 0) {
    console.log("The number is even.");
} else {
    console.log("The number is odd.");
}
// Q4 

for (let i = 1; i <= 10; i++) {

    if (i % 2 != 0) {

        continue;
    } else {
        console.log(i);
    }
}

// Q5

let arr = ["Ali", "Ahmed", "Sara", "Usman"];

console.log(arr);

arr.push(prompt("Enter a name"))

arr.shift()

console.log(arr);
console.log("length is",arr.length);

// Q6

let marks = +prompt("enter your marks")

if (marks > 79) {
    console.log("A");
} else if (marks => 70) {
    console.log("B");
} else if (marks => 60) {
    console.log("C");
} else if (marks => 50) {
    console.log("D");
} else if (marks < 50) {
    console.log("Fail :(");
}

// Q7

let arr1 = [10, 25, 30, 45, 50, 65, 70];
let sum = 0;

for (j = 0; j < arr1.length; j++) {
    if (arr1[j] > 30) {
        console.log(arr1[j]);
    }
    sum += arr1[j];
}

console.log("The total sum of array is", sum);

// Q8

let str = "javascript";
let vovels = "aeiou"
count = 0
for (let k = 0; k < str.length; k++) {
    console.log(str[k]);

for (let l = 0; l < vovels.length; l++) {
 if (str[k] == vovels[l]) {
    count++
 }
    
}
}

console.log("the total vovels are", count);

// Q9

let arr2 = [12, 45, 7, 89, 34, 2, 56]
let max = arr2[0]
let min = arr2[0]
for (let m = 0; m < arr2.length; m++) {
 if (max < arr2[m]) {
    max = arr2[m]
 }

 if (min > arr2[m]) {
    min = arr2[m]
 }
}

console.log("The maximum number is",max);
console.log("The maximum number is",min);
