import { useEffect, useState } from 'react'
import NoteCard from '../components/NoteCard'
import { NotesAPI } from '../api/notes'

export default function Home() {
    const [notes, setNotes] = useState([])
    const [loading, setLoading] = useState(true)

    const load = async () => {
        setLoading(true)
        const data = await NotesAPI.getAll()
        setNotes(data)
        setLoading(false)
    }

    useEffect(() => {
        load()
    }, [])

    const handleDelete = async (id) => {
        await NotesAPI.remove(id)
        setNotes(prev => prev.filter(n => n._id !== id))
    }

    if (loading) return <main className="container">Loading...</main>

    return (
        <main className="container">
            {notes.length === 0 ? (
                <div className="empty">No notes yet. Click “New Note”</div>
            ) : (
                <section className="grid">
                    {notes.map(n => (
                        <NoteCard key={n._id} note={n} onDelete={handleDelete} />
                    ))}
                </section>
            )}
        </main>
    )
}
