function sayHello(text, milliseconds) {
    setTimeout(() => {
  console.log(text); 
    }, milliseconds);
}

sayHello( "Hello, world!", 3000);