export default function NoteCard({ note, onEdit, onDelete }) {
    return (
        <div className={`bg-white p-5 rounded-lg shadow border transition-all ${note.pinned ? 'border-amber-400 bg-amber-50/20' : 'border-gray-100'}`}>
            <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-gray-800 text-lg">{note.title}</h3>
                {note.pinned && (
                    <span className="bg-amber-100 text-amber-800 text-xs px-2 py-0.5 rounded font-medium">
                        📌 Pinned
                    </span>
                )}
            </div>

            <p className="text-gray-600 text-sm mb-4 whitespace-pre-wrap">{note.content}</p>

            <div className="flex justify-between items-center text-xs text-gray-500 pt-2 border-t border-gray-100">
                <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded">
                    {note.category?.name || (typeof note.category === 'string' ? note.category : 'Uncategorized')}
                </span>

                <div className="flex gap-3">
                    <button
                        onClick={onEdit}
                        className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                        Edit
                    </button>
                    <button
                        onClick={onDelete}
                        className="text-red-600 hover:text-red-800 font-medium"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}
