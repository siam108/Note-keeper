import Category from '../modals/Category.js'


export const getCategories = async (req, res, next) => {
    try {
        const categories = await Category.find({ user: req.user._id }).sort('name');
        res.json(categories);
    } catch (error) {
        next(error);
    }
};

export const createCategory = async (req, res, next) => {
    try {
        const category = await Category.create({ name: req.body.name, user: req.user._id });
        res.status(201).json(category);
    } catch (error) {
        next(error);
    }
};

export const deleteCategory = async (req, res, next) => {
    try {
        const category = await Category.findOne({ _id: req.params.id, user: req.user._id });
        if (!category) {
            res.status(404);
            throw new Error('Category not found');
        }
        await category.deleteOne();
        res.json({ message: 'Category removed' });
    } catch (error) {
        next(error);
    }
};