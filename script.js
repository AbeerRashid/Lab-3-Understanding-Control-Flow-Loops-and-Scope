// Step 2: If-else condition
let number = 5;

if (number > 0) {
    console.log("The number is positive.");
} else if (number < 0) {
    console.log("The number is negative.");
} else {
    console.log("The number is zero.");
}

// Step 3: Switch Statement
let day = 7; 

switch (day) {
    case 1:
        console.log("Sunday");
        break;
    case 2:
        console.log("Monday");
        break;
    case 3:
        console.log("Tuesday");
        break;
    case 4:
        console.log("Wednesday");
        break;
    case 5:
        console.log("Thursday");
        break;
    case 6:
        console.log("Friday");
        break;
    case 7:
        console.log("Saturday");
        break;
    default:
        console.log("Invalid day number. Please enter a number between 1 and 7.");
}

// Step 4: Loops (For, While, Do...While)
console.log("For Loop:");
for (let i = 1; i <= 5; i++) {
    console.log(i);
}


console.log("While Loop:");
let i = 1;
while (i <= 5) {
    console.log(i);
    i++;
}


// Step 4.3: Do...While Loop
console.log("Do...While Loop:");
let j = 1;
do {
    console.log(j);
    j++;
} while (j <= 5);



// Step 5: Control Flow with break and continue
console.log("Break Example:");
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        console.log("Breaking the loop at i =", i);
        break; // Exit the loop when i is 3
    }
    console.log(i);
}


// Step 5.2: Continue Example
console.log("Continue Example:");
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        console.log("Skipping i =", i);
        continue; // Skip the rest of the loop when i is 3
    }
    console.log(i);
}

// Step 6: Scope and Context

let globalVar = "I'm global!"; // Global scope

function scopeExample() {
    let localVar = "I'm local!";
    console.log("Inside function:");
    console.log(globalVar);
    console.log(localVar);  
}

scopeExample();

console.log("Outside function:");
console.log(globalVar);
