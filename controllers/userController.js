import users from '../models/userData.js';

// Get all users
export const getAllUsers = (req, res) => {
    res.status(200).json(users);
};

// Get user by ID
export const getUserById = (req, res) => {
    const user = users.find(u => u.id === req.params.id);
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    res.status(200).json(user);
};

// Create new user
export const createUser = (req, res) => {
    const { id, firstName, lastName, hobby } = req.body;
    if (users.find(u => u.id === id)) {
        return res.status(400).json({ error: 'User with this ID already exists' });
    }
    const newUser = { id, firstName, lastName, hobby };
    users.push(newUser);
    res.status(201).json(newUser);
};

// Update user
export const updateUser = (req, res) => {
    const userIndex = users.findIndex(u => u.id === req.params.id);
    if (userIndex === -1) {
        return res.status(404).json({ error: 'User not found' });
    }
    users[userIndex] = { ...users[userIndex], ...req.body };
    res.status(200).json(users[userIndex]);
};

// Delete user
export const deleteUser = (req, res) => {
    const userIndex = users.findIndex(u => u.id === req.params.id);
    if (userIndex === -1) {
        return res.status(404).json({ error: 'User not found' });
    }
    const deletedUser = users.splice(userIndex, 1);
    res.status(200).json({ message: 'User deleted', user: deletedUser[0] });
};
