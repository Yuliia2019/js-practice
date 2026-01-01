const operations = [
  { operation: "+", value: 10 },
  { operation: "-", value: 3 },
  { operation: "+", value: 5 }
];

function calculate(operations) { 
    let result = 0; 
    for (const operation of operations) { 
        if (operation.operation === "+") {
        result = result + operation.value

    }
        if(operation.operation === "-"){
            result = result - operation.value

        }
    }
    return result;
  
}


const result = calculate(operations);
console.log(result);