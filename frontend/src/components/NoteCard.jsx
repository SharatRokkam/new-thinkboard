import { useNavigate } from 'react-router-dom'

export default function NoteCard({ note, onDelete }) {
    const navigate = useNavigate()
    const goDetail = () => navigate(`/notes/${note._id}`)

    return (
        <article className="card">
            <div className="card-border" />
            <div className="card-body" onClick={goDetail}>
                <h3 className="card-title">{note.title}</h3>
                <p className="card-content">{note.content}</p>
            </div>
            <footer className="card-footer">
                <button className="icon-btn" onClick={goDetail}>✎ Edit</button>
                <button className="icon-btn danger" onClick={() => onDelete(note._id)}>🗑 Delete</button>
            </footer>
        </article>
    )
}
