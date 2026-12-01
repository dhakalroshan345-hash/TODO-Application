
import express from 'express';

import {
    createTodo,
    getTodos,
    updateTodo,
    deleteTodo
} from '../controllers/todo.controller.js';

const router = express.Router();

router.get('/', getTodos);

router.post('/', createTodo);

router.patch('/:id', updateTodo);

router.delete('/:id', deleteTodo);

export default router;
