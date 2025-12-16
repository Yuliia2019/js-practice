function checkOrder(available, ordered){ 
    if (available < ordered) {
        return "Your order is too large, we don’t have enough goods."
    }else if (ordered === 0){ 
        return "Your order is empty!"
    }else {
        return "Your order is accepted"
    }
}
console.log(checkOrder(10, 15)); // Your order is too large, we don’t have enough goods
console.log(checkOrder(10, 0)); // Your order is empty!
console.log(checkOrder(10, 5)); // Your order is accepted