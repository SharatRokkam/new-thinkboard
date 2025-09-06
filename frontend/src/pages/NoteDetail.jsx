import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { NotesAPI } from '../api/notes'

export default function NoteDetail() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [note, setNote] = useState({ title: '', content: '' })

    useEffect(() => {
        NotesAPI.getById(id).then(setNote)
    }, [id])

    const save = async (e) => {
        e.preventDefault()
        await NotesAPI.update(id, note)
        alert('Saved!')
    }

    const del = async () => {
        await NotesAPI.remove(id)
        navigate('/')
    }

    return (
        <main className="container narrow">
            <form className="form" onSubmit={save}>
                <input
                    className="input"
                    value={note.title}
                    onChange={e => setNote({ ...note, title: e.target.value })}
                    placeholder="Title"
                    required
                />
                <textarea
                    className="textarea"
                    value={note.content}
                    onChange={e => setNote({ ...note, content: e.target.value })}
                    rows={10}
                    required
                />
                <div className="row-end">
                    <button type="button" className="btn btn-red-outline" onClick={del}>Delete</button>
                    <button type="submit" className="btn btn-green">Save</button>
                </div>
            </form>
        </main>
    )
}
