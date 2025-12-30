const users = [
    {name: 'John Doe', email: 'john.doe@gmail.com', age: 25}, 
    {name: 'Jane Smith', email: 'jane.smith@gmail.com', age: 30}, 
    {name: 'Sam Johnson', email: 'sam.johnson@gmail.com', age: 35}
];
for (const {name, email, age} of users) {
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Age:', age);
    console.log('---');
}