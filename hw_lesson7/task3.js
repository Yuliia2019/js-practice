function divide (numerator, denominator) {
    if (typeof numerator !== 'number' || typeof denominator !== 'number') {
        throw new Error ("Both arguments must be numbers");
    }  
    if (denominator === 0) {   
        throw new Error ("Denominator cannot be zero");
    }
    return numerator / denominator;
}

// Коректний виклик
try {
  const result = divide(10, 2);
  console.log("Result:", result);
} catch (error) {
  console.error("Error:", error.message);
} finally {
  console.log("Робота завершена");
}

// Ділення на 0
try {
  const result = divide(10, 0);
  console.log("Result:", result);
} catch (error) {
  console.error("Error:", error.message);
} finally {
  console.log("Робота завершена");
}

// Некоректний тип аргументів
try {
  const result = divide(10, "a");
  console.log("Result:", result);
} catch (error) {
  console.error("Error:", error.message);
} finally {
  console.log("Робота завершена");
}