/*
function calculator(a,b,operator){
    if(operator==="+"){
        return a+b;
    }else if(operator==="-"){
        return a-b;
    }
    else if(operator==="*"){
        return a*b;
    }else if(operator==="/"){
        return a/b;
    }else if(operator==="%"){
        return a%b;
    }else{
        return "invalid operator";
    }
}
console.log(calculator(20,5,"+")) */
 
/*
function calculator(a,b,operator){
    if(typeof a !=="number" || typeof b !=="number"){
        return "Error:a and b must be number"
    }
    switch(operator){
        case "+":
            return a+b;
        case "-":
            return a-b;
        case "*":
            return a*b;
        case "/":
            return a/b;
        case "%":
            return a%b;
        default:
            return "Invalid Operator"
    }
}

console.log(calculator(4,5,"$")); */

/*
const operations = {
    "+": (a, b) => a + b,
    "-": (a, b) => a - b,
    "*": (a, b) => a * b,
    "/": (a, b) => a / b,
    "%": (a, b) => a % b,
};

function calculator(a, b, operator) {
    if(typeof a !== "number" || typeof b !== "number") 
        return "Error: a and b must be numbers";
    return operations[operator] ? operations[operator](a, b) : "Invalid operator";
}

console.log(calculator(10, 5, "+")); // 15 */


const operations = {
    "+": (a, b) => a + b,
    "-": (a, b) => a - b,
    "*": (a, b) => a * b,
    "/": (a, b) => b !== 0 ? a / b : "Error: Division by zero",
    "%": (a, b) => b !== 0 ? a % b : "Error: Modulo by zero",
};

function calculator(a, b, operator) {
    if (typeof a !== "number" || typeof b !== "number") {
        return "Error: a and b must be numbers";
    }
    const operation = operations[operator];
    if (!operation) return "Invalid operator";
    return operation(a, b);
}

// Examples
console.log(calculator(10, 5, "+")); // 15
console.log(calculator(10, 0, "/")); // "Error: Division by zero"
console.log(calculator(10, "5", "*")); // "Error: a and b must be numbers"
console.log(calculator(10, 3, "^")); // "Invalid operator"