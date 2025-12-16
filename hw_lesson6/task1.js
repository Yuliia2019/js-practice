// Function Declaration
function square(width, height) {
    const squareArea = width * height; 
    return squareArea;
} 
console.log(square(5, 10));


// Function Expression
const square1 = function(width, height){
    const squareArea = width * height; 
    return squareArea;
}
console.log(square1(5, 2));

// Arrow Function
const square2 = (width, height) => {
    const squareArea = width * height; 
    return squareArea;
}
console.log(square2(5, 3));
