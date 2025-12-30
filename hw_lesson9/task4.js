const person = { 
    firstName: 'Mike', 
    lastName:'Tyson', 
    age: 30
};

person.email = 'mike.tyson@gmail.com'
delete person.age;
console.log(person);
