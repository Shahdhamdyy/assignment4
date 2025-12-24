const express = require('express')
const fs = require('fs')
const app = express()
app.use(express.json())

//read and write functions to not repeat code in the endpoints
// read from json file
function readFromFile() {
    const data = fs.readFileSync('users.json', 'utf8');
    return JSON.parse(data);
}
// write to json file
function writeToFile(data) {
    fs.writeFileSync('users.json', JSON.stringify(data));
}

/*QUESTION1:
 Create an API that adds a new user to your users stored in a JSON file. 
(ensure that the email of the new user doesn’t exist before)
*/

app.post('/add-user', (req, res) => {
    const users = readFromFile();
    const { name, email, age } = req.body;
    const userExists = users.find(user => user.email == email);

    if (userExists) {
        return res.json({ message: 'User with this email already exists. :(' });
    }
    else {
        const id = users.length + 1
        users.push({ id, name, email, age });
        writeToFile(users);
        return res.json({ message: 'User added successfully. :)' });

    }
})

/*QUESTION2:
Create an API that updates an existing user's name, age, or email by their ID.
The user ID should be retrieved from the params. 
Note: Remember to update the corresponding values in the JSON file
*/

app.patch('/update-user/:id', (req, res) => {
    const users = readFromFile();
    let id = req.params.id;
    let { name, email, age } = req.body;
    let userIndex = users.findIndex(user => user.id == id);
    if (userIndex == -1) {
        return res.json({ message: 'User ID not found :(' });
    }
    else {
        let { name, email, age } = req.body;
        if (name) users[userIndex].name = name;
        if (email) users[userIndex].email = email;
        if (age) users[userIndex].age = age;
        writeToFile(users);
        return res.json({ message: 'User updated successfully :)', users });
    }

})

/*QUESTION3:
Create an API that deletes a User by ID. The user id should be retrieved from either the request body or optional params. (1 Grade)
Note: Remember to delete the user from the file
*/
app.delete('/delete-user/:id', (req, res) => {
    const users = readFromFile();
    let id = req.params.id;
    let userIndex = users.findIndex(user => user.id == id);
    if (userIndex == -1) {
        return res.status(404).json({ message: 'User ID not found :(' });
    } else {
        users.splice(userIndex, 1);
        writeToFile(users);
        return res.json({ message: 'User deleted successfully :)', users });

    }
})
/*QUESTION4:
Create an API that gets a user by their name. The name will be provided as a query parameter.
*/
app.get('/get-user-by-name', (req, res) => {
    const users = readFromFile();
    let name = req.query.name;
    let user = users.find(user => user.name == name);
    if (!user) {
        return res.json({ message: 'User not found :(' });
    } else {
        return res.json({ message: 'User found successfully :)', user });

    }

})
/*QUESTION5:
Create an API that gets all users from the JSON file. 
*/
app.get('/get-all-users', (req, res) => {
    const users = readFromFile();
    return res.json({ message: 'Users retrieved successfully :)', users });
})

/*QUESTION6:
Create an API that filters users by minimum age.
*/
app.get('/filter-users-by-min-age', (req, res) => {
    const users = readFromFile();
    let minAge = req.query.minAge;
    let filteredUsers = users.filter(user => user.age >= minAge);
    if (filteredUsers.length == 0) {
        return res.json({ message: 'No users found with the specified minimum age :(' });
    }
    return res.json({ message: 'Users filtered successfully :)', filteredUsers });

})
/*QUESTION7:
Create an API that gets User by ID.
*/
app.get('/get-user-by-id/:id', (req, res) => {
    const users = readFromFile();
    let id = req.params.id;
    let user = users.find(user => user.id == id);
    if (!user) {
        return res.json({ message: 'User ID not found :(' });
    } else {
        return res.json({ message: 'User found successfully :)', user });

    }
})

app.listen(3000, () => {
    console.log('Server is running on port 3000')
})