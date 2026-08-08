
import Note from "../modals/Note.js";
import Category from "../modals/Category.js";

export const getNotes = async (req, res, next) => {
    const { search, category } = req.query;

    const query = { user: req.user._id };

    if (search) {
        query.$text = { $search: search }
    }

    if (category) {
        // category query param can be comma-separated names, e.g. "Work,Personal"
        const categoryNames = category.split(',').map(name => name.trim());

        const categories = await Category.find({
            name: { $in: categoryNames },
            user: req.user._id
        });

        

        if (categories.length === 0) {
            return res.status(404).json({ message: categoryNames });
        }

        const categoryIds = categories.map(cat => cat._id);
        query.category = { $in: categoryIds };
    }

    const notes = await Note.find(query).populate('category').sort({ pinned: -1, createdAt: -1 });

    if (notes.length === 0) {
        return res.status(404).json({ message: "Notes not found" })
    }

    res.json(notes)
}

export const getNoteById = async (req, res, next) => {
    try {
        const note = await Note.findById(req.params.id).populate('category');

        if (!note || note.user.toString() !== req.user.id) {
            res.status(404);
            throw new Error("Note not found")
        }
        res.json(note)
    } catch (error) {
        next(error)
    }
}

export const createNote = async (req, res, next) => {
    try {
        const { title, content, category, pinned } = req.body;

        const note = await Note.create({
            title,
            content,
            category: category || null,
            pinned: pinned || false,
            user: req.user._id
        });

        res.status(201).json(note)


    } catch (error) {
        next(error)
    }
}

export const updateNote = async (req, res, next) => {
    try {
        const note = await Note.findOne({ _id: req.params.id, user: req.user._id });
        if (!note) {
            res.status(404);
            throw new Error('Note not found');
        }

        note.title = req.body.title ?? note.title;
        note.content = req.body.content ?? note.content;
        note.category = req.body.category ?? note.category;
        note.pinned = req.body.pinned ?? note.pinned;

        const updatedNote = await note.save();
        res.json(updatedNote);
    } catch (error) {
        next(error);
    }
};

export const deleteNote = async (req, res, next) => {
    try {
        const note = await Note.findOne({ _id: req.params.id, user: req.user._id });
        if (!note) {
            res.status(404);
            throw new Error("Note not found");
        }

        await note.deleteOne();
        res.json({ message: "Note Removed" })
    } catch (error) {
        next(error)
    }
}

