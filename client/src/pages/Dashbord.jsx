import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Dashboard() {

    const { user, logout } = useAuth();
    const [notes, setNotes] = useState([]);
    const [categories, setCategories] = useState([]);
    const [search, setSearch] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [editingNote, setEditingNote] = useState(null);

    const fetchNotes = async () => {
        const params = {};
        if (search) {
            params.search = search
        }
        if (categoryFilter) params.category = categoryFilter;
        const { data } = await api.get("/notes", { params });
        setNotes(data);
    }

    const fetchCategories = async () => {
        const { data } = await api.get("/categories");
        setCategories(data)
    }

    useEffect(() => {
        const timeout = setTimeout(fetchNotes, 300);
        return () => clearTimeout(timeout);
    }, [search, categoryFilter]);

    const handleDelete = async (id) => {
        await api.delete(`/notes/${id}`);
        fetchNotes()
    }


    return (
        <div className="min-h-screen bg-slate-50 p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Hi, {user?.name}</h1>
                <button onClick={logout} className="text-sm text-red-600">Log out</button>
            </div>

            <div className="flex gap-3 mb-6">
                <input
                    placeholder="Search notes..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border rounded px-3 py-2 flex-1"
                />
                <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="border rounded px-3 py-2"
                >
                    <option value="">All categories</option>
                    {categories.map((c) => (
                        <option key={c._id} value={c._id}>{c.name}</option>
                    ))}
                </select>
            </div>

            <NoteForm
                categories={categories}
                editingNote={editingNote}
                onSaved={() => { setEditingNote(null); fetchNotes(); }}
                onCategoryAdded={fetchCategories}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                {notes.map((note) => (
                    <NoteCard
                        key={note._id}
                        note={note}
                        onEdit={() => setEditingNote(note)}
                        onDelete={() => handleDelete(note._id)}
                    />
                ))}
            </div>
        </div>
    )
}