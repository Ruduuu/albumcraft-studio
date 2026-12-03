import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Dashboard from './routes/Dashboard'
import Editor from './routes/Editor'
import { useEffect } from 'react'
import { useProjectStore } from './store/projectStore'

export default function App() {
  const { loadRecentProjects } = useProjectStore()

  useEffect(() => {
    loadRecentProjects()
  }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/editor/:projectId?" element={<Editor />} />
      </Routes>
    </BrowserRouter>
  )
}
