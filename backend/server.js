
const express = require('express');
const cors = require('cors');
const { ObjectId } = require('mongodb');
require('dotenv').config();

const { connectDB, getDB } = require('./config/db');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home API
app.get('/', (req, res) => {
    res.send('Employee Management System Backend is Running!');
});

// GET - Fetch all employees
app.get('/api/employees', async (req, res) => {
    try {
        const db = getDB();

        const employees = await db.collection('employees')
            .find()
            .toArray();

        res.status(200).json(employees);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST - Add a new employee
app.post('/api/employees', async (req, res) => {
    try {
        const db = getDB();

        const { firstName, lastName, email, department, role, status } = req.body;

        const name = `${firstName || ''} ${lastName || ''}`.trim();

        if (!name || !email || !department || !role || !status) {
            return res.status(400).json({
                message: 'All employee fields are required'
            });
        }

        const employee = {
            name,
            firstName: firstName || '',
            lastName: lastName || '',
            email,
            department,
            role,
            status
        };

        const result = await db.collection('employees').insertOne(employee);

        res.status(201).json({
            message: 'Employee added successfully',
            employee: {
                ...employee,
                _id: result.insertedId
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// PUT - Update an employee
app.put('/api/employees/:id', async (req, res) => {
    try {
        const db = getDB();
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'Invalid employee ID' });
        }

        const employees = db.collection('employees');
        const existing = await employees.findOne({ _id: new ObjectId(id) });

        if (!existing) {
            return res.status(404).json({ message: 'Employee not found' });
        }

        const { firstName, lastName, email, department, role, status } = req.body;

        const updates = {};

        if (firstName !== undefined) updates.firstName = firstName;
        if (lastName !== undefined) updates.lastName = lastName;
        if (email !== undefined) updates.email = email;
        if (department !== undefined) updates.department = department;
        if (role !== undefined) updates.role = role;
        if (status !== undefined) updates.status = status;

        if (firstName !== undefined || lastName !== undefined) {
            const newFirstName = firstName ?? existing.firstName ?? existing.name.split(' ')[0];
            const newLastName = lastName ?? existing.lastName ?? existing.name.split(' ').slice(1).join(' ');

            updates.name = `${newFirstName} ${newLastName}`.trim();
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ message: 'No fields provided for update' });
        }

        await employees.updateOne(
            { _id: new ObjectId(id) },
            { $set: updates }
        );

        const updatedEmployee = await employees.findOne({
            _id: new ObjectId(id)
        });

        res.status(200).json({
            message: 'Employee updated successfully',
            employee: updatedEmployee
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE - Delete an employee
app.delete('/api/employees/:id', async (req, res) => {
    try {
        const db = getDB();
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'Invalid employee ID' });
        }

        const result = await db.collection('employees').deleteOne({
            _id: new ObjectId(id)
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({ message: 'Employee not found' });
        }

        res.status(200).json({
            message: 'Employee deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Start server after MongoDB connection
const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
//     } catch (error) {
//         console.error('Server startup failed:', error);
//         process.exit(1);
//     }
// }

// startServer();
