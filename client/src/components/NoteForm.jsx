import { useState, useEffect } from "react";
import api from "../api/axios";

export default function NoteForm({ categories, editingNote, onSaved, onCategoryAdded }) {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [category, setCategory] = useState("");
    const [pinned, setPinned] = useState(false);
    const [newCategoryName, setNewCategoryName] = useState("");
    const [showCategoryModal, setShowCategoryModal] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (editingNote) {
            setTitle(editingNote.title || "");
            setContent(editingNote.content || "");
            setCategory(editingNote.category?._id || editingNote.category || "");
            setPinned(editingNote.pinned || false);
        } else {
            setTitle("");
            setContent("");
            setCategory("");
            setPinned(false);
        }
    }, [editingNote]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        if (!title.trim() || !content.trim()) {
            setError("Title and content are required.");
            return;
        }

        try {
            const payload = {
                title,
                content,
                category: category || null,
                pinned,
            };

            if (editingNote) {
                await api.put(`/notes/${editingNote._id}`, payload);
            } else {
                await api.post("/notes", payload);
            }

            setTitle("");
            setContent("");
            setCategory("");
            setPinned(false);
            onSaved();
        } catch (err) {
            setError(err.response?.data?.message || "Failed to save note");
        }
    };

    const handleAddCategory = async (e) => {
        e.preventDefault();
        if (!newCategoryName.trim()) return;
        try {
            await api.post("/categories", { name: newCategoryName.trim() });
            setNewCategoryName("");
            setShowCategoryModal(false);
            if (onCategoryAdded) onCategoryAdded();
        } catch (err) {
            setError(err.response?.data?.message || "Failed to add category");
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow mb-6">
            <h2 className="text-lg font-bold mb-4">
                {editingNote ? "Edit Note" : "Create Note"}
            </h2>
            {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full border rounded px-3 py-2 text-gray-800 font-medium"
                />
                <textarea
                    placeholder="Take a note..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={3}
                    className="w-full border rounded px-3 py-2 text-gray-700"
                />

                <div className="flex flex-wrap items-center gap-4">
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="border rounded px-3 py-2 text-sm bg-white"
                    >
                        <option value="">Select Category</option>
                        {categories.map((cat) => (
                            <option key={cat._id} value={cat._id}>
                                {cat.name}
                            </option>
                        ))}
                    </select>

                    <button
                        type="button"
                        onClick={() => setShowCategoryModal(true)}
                        className="text-sm text-blue-600 hover:underline"
                    >
                        + Add Category
                    </button>

                    <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={pinned}
                            onChange={(e) => setPinned(e.target.checked)}
                            className="rounded"
                        />
                        Pin Note
                    </label>
                </div>

                <div className="flex gap-2">
                    <button
                        type="submit"
                        className="bg-slate-800 text-white px-4 py-2 rounded text-sm hover:bg-slate-700"
                    >
                        {editingNote ? "Update Note" : "Add Note"}
                    </button>
                    {editingNote && (
                        <button
                            type="button"
                            onClick={onSaved}
                            className="bg-gray-200 text-gray-700 px-4 py-2 rounded text-sm hover:bg-gray-300"
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>

            {showCategoryModal && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-80">
                        <h3 className="text-md font-bold mb-3">Add New Category</h3>
                        <input
                            type="text"
                            placeholder="Category Name"
                            value={newCategoryName}
                            onChange={(e) => setNewCategoryName(e.target.value)}
                            className="w-full border rounded px-3 py-2 mb-4 text-sm"
                        />
                        <div className="flex justify-end gap-2">
                            <button
                                onClick={() => setShowCategoryModal(false)}
                                className="px-3 py-1.5 rounded text-sm bg-gray-200 hover:bg-gray-300"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleAddCategory}
                                className="px-3 py-1.5 rounded text-sm bg-slate-800 text-white hover:bg-slate-700"
                            >
                                Add
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
