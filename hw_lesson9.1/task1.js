function validatePassword(password, repeatPassword) {
  if (password !== repeatPassword){ 
    return "Passwords do not match"
  } 
  if (password.length < 8) {
    return "Password too short"
  }
  if (/\d/.test(password) === false) {
    return "Password must contain a number"
  } 
  if (/[a-zA-Z]/.test(password) === false) {
    return "Password must contain a letter"
  }
  else {
    return "Password is valid"
  }
  }
 
console.log(validatePassword("abc12345", "abc12345"));