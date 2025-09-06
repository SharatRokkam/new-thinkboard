import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import CreateNote from './pages/CreateNote'
import NoteDetail from './pages/NoteDetail'

export default function App() {
  return (
    <>
      <Navbar />
      <div className="page-wrap">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/new" element={<CreateNote />} />
          <Route path="/notes/:id" element={<NoteDetail />} />
        </Routes>
      </div>
    </>
  )
}
