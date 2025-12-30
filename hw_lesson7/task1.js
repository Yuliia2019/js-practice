function handleNum (num, isEven, isOdd)  {
    if (num % 2 === 0){
        isEven(num);
    }
    else {
        isOdd(num);
    }
}


function handleEven (num) {
    console.log('The number ' + num + ' is even.');

} 

function handleOdd (num) {    
    console.log('The number ' + num + ' is odd.')
}

handleNum(7, handleEven, handleOdd);