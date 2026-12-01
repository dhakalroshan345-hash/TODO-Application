
import Todo from '../models/todo.model.js';

// CREATE TODO
export const createTodo = async (req, res, next) => {
    try {
        const { title } = req.body;

        if (typeof title !== 'string' || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Todo title is required'
            });
        }

        const todo = await Todo.create({
            title: title.trim()
        });

        res.status(201).json({
            success: true,
            message: 'Todo created successfully',
            data: todo
        });
    } catch (error) {
        next(error);
    }
};

// GET ALL TODOS
export const getTodos = async (req, res, next) => {
    try {
        const todos = await Todo.find().sort({
            createdAt: -1
        });

        res.status(200).json({
            success: true,
            count: todos.length,
            data: todos
        });
    } catch (error) {
        next(error);
    }
};

// UPDATE TODO
export const updateTodo = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { title, completed } = req.body;

        const updates = {};

        if (title !== undefined) {
            if (typeof title !== 'string' || !title.trim()) {
                return res.status(400).json({
                    success: false,
                    message: 'Todo title cannot be empty'
                });
            }

            updates.title = title.trim();
        }

        if (completed !== undefined) {
            if (typeof completed !== 'boolean') {
                return res.status(400).json({
                    success: false,
                    message: 'Completed must be true or false'
                });
            }

            updates.completed = completed;
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Provide a field to update'
            });
        }

        const todo = await Todo.findByIdAndUpdate(
            id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!todo) {
            return res.status(404).json({
                success: false,
                message: 'Todo not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Todo updated successfully',
            data: todo
        });
    } catch (error) {
        next(error);
    }
};

// DELETE TODO
export const deleteTodo = async (req, res, next) => {
    try {
        const { id } = req.params;

        const todo = await Todo.findByIdAndDelete(id);

        if (!todo) {
            return res.status(404).json({
                success: false,
                message: 'Todo not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Todo deleted successfully',
            data: todo
        });
    } catch (error) {
        next(error);
    }
};
