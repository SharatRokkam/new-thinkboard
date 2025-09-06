import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { NotesAPI } from '../api/notes'

export default function CreateNote() {
    const navigate = useNavigate()
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')

    const submit = async (e) => {
        e.preventDefault()
        const created = await NotesAPI.create({ title, content })
        navigate(`/notes/${created._id}`)
    }

    return (
        <main className="container narrow">
            <h2>Create Note</h2>
            <form className="form" onSubmit={submit}>
                <input
                    className="input"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    placeholder="Title"
                    required
                />
                <textarea
                    className="textarea"
                    value={content}
                    onChange={e => setContent(e.target.value)}
                    placeholder="Write your note..."
                    rows={8}
                    required
                />
                <div className="row-end">
                    <button className="btn btn-green">Create</button>
                </div>
            </form>
        </main>
    )
}
