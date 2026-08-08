import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { getCategories, createCategory, deleteCategory } from '../controllers/categoryController.js';

const router = express.Router();

router.route('/').get(protect, getCategories).post(protect, createCategory);
router.route('/:id').delete(protect, deleteCategory);

export default router;