import { Link, useLocation, useNavigate } from 'react-router-dom'

export default function Navbar() {
    const { pathname } = useLocation()
    const navigate = useNavigate()

    return (
        <header className="nav">
            <div className="nav-inner">
                <Link to="/" className="brand">ThinkBoard</Link>
                {pathname === '/' ? (
                    <button className="btn btn-green" onClick={() => navigate('/new')}>
                        + New Note
                    </button>
                ) : (
                    <button className="btn btn-ghost" onClick={() => navigate(-1)}>
                        ← Back
                    </button>
                )}
            </div>
        </header>
    )
}
