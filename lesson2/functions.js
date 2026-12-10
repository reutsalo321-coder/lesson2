// חלק א
function square(n) {
    return n * n;
}

console.log(square(5));
function greet(name, greeting = "שלום") {
    return greeting + " " + name;
}

console.log(greet("דנה"));
console.log(greet("דנה", "בוקר טוב"));  
const calculate = (a, b, operation) => {
    return operation(a, b);
};

console.log(calculate(6, 3, (x, y) => x + y));
console.log(calculate(6, 3, (x, y) => x - y));
console.log(calculate(6, 3, (x, y) => x * y));