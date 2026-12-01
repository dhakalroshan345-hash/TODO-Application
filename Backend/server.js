
import 'dotenv/config';

import express from 'express';
import cors from 'cors';

import connectDB from './config/db.js';
import todoRoutes from './routes/todo.route.js';

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.json());

// Test route
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Todo API is running'
    });
});

// Todo routes
app.use('/api/todos', todoRoutes);

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Central error handler
app.use((error, req, res, next) => {
    console.error(error);

    if (error.name === 'CastError' && error.kind === 'ObjectId') {
        return res.status(400).json({
            success: false,
            message: 'Invalid todo ID'
        });
    }

    res.status(500).json({
        success: false,
        message: 'Internal server error'
    });
});

// Start server after database connection
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();
