async function http(path, options = {}) {
    const res = await fetch(path, {
        headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
        ...options,
    })
    if (!res.ok) throw new Error(`Request failed: ${res.status}`)
    if (res.status === 204) return null
    return res.json()
}

export const NotesAPI = {
    getAll: () => http('/api/notes'),
    getById: (id) => http(`/api/notes/${id}`),
    create: (note) => http('/api/notes', { method: 'POST', body: JSON.stringify(note) }),
    update: (id, note) => http(`/api/notes/${id}`, { method: 'PUT', body: JSON.stringify(note) }),
    remove: (id) => http(`/api/notes/${id}`, { method: 'DELETE' }),
}
