
const { MongoClient } = require('mongodb');

const client = new MongoClient(process.env.MONGO_URI);

let db;

async function connectDB() {
    try {
        await client.connect();

        db = client.db(process.env.MONGO_DB_NAME || 'employeeDB');

        console.log('MongoDB Connected Successfully');
        console.log('Database:', db.databaseName);

        return db;
    } catch (error) {
        console.error('MongoDB Connection Failed:', error);
        throw error;
    }
}

function getDB() {
    return db;
}

module.exports = { connectDB, getDB };
