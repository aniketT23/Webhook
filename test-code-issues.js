// Test file with various code optimization issues
// Add this to your Azure DevOps repository and create a PR

class UserManager {
    constructor() {
        this.users = [];
        this.cache = {};
    }

    // Issue 1: Inefficient search - O(n) complexity
    findUserById(id) {
        for (let i = 0; i < this.users.length; i++) {
            if (this.users[i].id == id) { // Issue 2: Using == instead of ===
                return this.users[i];
            }
        }
        return null;
    }

    // Issue 3: SQL Injection vulnerability
    getUserData(userId) {
        const query = `SELECT * FROM users WHERE id = ${userId}`;
        return database.execute(query);
    }

    // Issue 4: Memory leak - no cleanup of event listeners
    setupEventListener(element) {
        element.addEventListener('click', function() {
            this.handleClick();
        });
    }

    // Issue 5: Inefficient array operations
    processUsers(users) {
        let result = [];
        for (let i = 0; i < users.length; i++) {
            if (users[i].active) {
                let processed = this.transformUser(users[i]);
                result.push(processed);
            }
        }
        return result;
    }

    // Issue 6: No input validation
    createUser(userData) {
        this.users.push({
            id: Date.now(),
            name: userData.name,
            email: userData.email,
            password: userData.password // Issue 7: Plain text password
        });
    }

    // Issue 8: Synchronous file operations
    saveUserData(user) {
        const fs = require('fs');
        fs.writeFileSync('users.json', JSON.stringify(user));
    }

    // Issue 9: Poor error handling
    deleteUser(id) {
        let index = this.users.findIndex(u => u.id === id);
        this.users.splice(index, 1); // Will throw error if user not found
    }

    // Issue 10: Inefficient DOM manipulation
    updateUserList() {
        const container = document.getElementById('users');
        container.innerHTML = ''; // Clears everything
        
        this.users.forEach(user => {
            const div = document.createElement('div');
            div.innerHTML = `<span>${user.name}</span>`; // Issue 11: XSS vulnerability
            container.appendChild(div);
        });
    }
}

// Issue 12: Global variables
var globalCounter = 0;
var userCache = {};

// Issue 13: No proper module exports
// module.exports = UserManager; (commented out)
