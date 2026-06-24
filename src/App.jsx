import React, { useState } from 'react'

function App() {
  const [posts, setPosts] = useState([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editPost, setEditPost] = useState(null)
  const [selectedPost, setSelectedPost] = useState(null)

  const addPost = (post) => {
    if (editPost) {
      setPosts(posts.map(p => p.id === editPost.id ? { ...post, id: editPost.id } : p))
      setEditPost(null)
    } else {
      setPosts([...posts, { ...post, id: Date.now() }])
    }
    setShowForm(false)
  }

  const deletePost = (id) => {
    setPosts(posts.filter(p => p.id !== id))
  }

  const filteredPosts = posts.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  )

  if (selectedPost) {
    return (
      <div style={{ padding: '20px' }}>
        <button onClick={() => setSelectedPost(null)}>⬅ Back</button>
        <h1>{selectedPost.title}</h1>
        <p><b>Status:</b> {selectedPost.status}</p>
        <p>{selectedPost.content}</p>
      </div>
    )
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto' }}>
      <h1>📝 Blog Manager</h1>
      <input
        placeholder="Search posts..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ padding: '8px', width: '100%', marginBottom: '10px' }}
      />
      <button onClick={() => { setShowForm(true); setEditPost(null) }}>
        + New Post
      </button>

      {showForm && (
        <BlogForm onSave={addPost} editPost={editPost} onCancel={() => setShowForm(false)} />
      )}

      <div style={{ marginTop: '20px' }}>
        {filteredPosts.map(post => (
          <div key={post.id} style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '10px', borderRadius: '8px' }}>
            <h3>{post.title}</h3>
            <p>Status: <b>{post.status}</b></p>
            <button onClick={() => setSelectedPost(post)}>👁 View</button>
            <button onClick={() => { setEditPost(post); setShowForm(true) }} style={{ margin: '0 10px' }}>✏ Edit</button>
            <button onClick={() => deletePost(post.id)} style={{ color: 'red' }}>🗑 Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}

function BlogForm({ onSave, editPost, onCancel }) {
  const [title, setTitle] = useState(editPost ? editPost.title : '')
  const [content, setContent] = useState(editPost ? editPost.content : '')
  const [status, setStatus] = useState(editPost ? editPost.status : 'Draft')

  const handleSubmit = () => {
    if (!title || !content) return alert('Title and content required!')
    onSave({ title, content, status })
  }

  return (
    <div style={{ border: '1px solid #aaa', padding: '15px', marginTop: '10px', borderRadius: '8px' }}>
      <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} style={{ width: '100%', padding: '8px', marginBottom: '8px' }} />
      <textarea placeholder="Content" value={content} onChange={e => setContent(e.target.value)} style={{ width: '100%', padding: '8px', marginBottom: '8px', height: '100px' }} />
      <select value={status} onChange={e => setStatus(e.target.value)} style={{ padding: '8px', marginBottom: '8px' }}>
        <option>Draft</option>
        <option>Published</option>
      </select>
      <br />
      <button onClick={handleSubmit}>💾 Save</button>
      <button onClick={onCancel} style={{ marginLeft: '10px' }}>Cancel</button>
    </div>
  )
}

export default App