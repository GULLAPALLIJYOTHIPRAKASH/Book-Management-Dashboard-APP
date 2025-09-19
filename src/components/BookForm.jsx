import React, {useState, useEffect} from 'react'

export default function BookForm({onClose, onCreate, onUpdate, editing}){
  const [form, setForm] = useState({
    title: '', author: '', genre: '', publishedYear: '', status: 'Available'
  })
  useEffect(()=> {
    if(editing) setForm({...editing})
  },[editing])

  const handle = e => {
    const {name, value} = e.target
    setForm(prev=> ({...prev, [name]: value}))
  }

  const submit = e => {
    e.preventDefault()
    // simple validation
    if(!form.title.trim() || !form.author.trim() || !form.genre.trim() || !form.publishedYear) {
      alert('Please fill required fields')
      return
    }
    if(editing) onUpdate(editing.id, form)
    else onCreate(form)
  }

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>{editing? 'Edit Book' : 'Add Book'}</h3>
        <form onSubmit={submit} className="book-form">
          <label>Title<input name="title" value={form.title} onChange={handle} required /></label>
          <label>Author<input name="author" value={form.author} onChange={handle} required /></label>
          <label>Genre<input name="genre" value={form.genre} onChange={handle} required placeholder="e.g. Fiction" /></label>
          <label>Published Year<input name="publishedYear" value={form.publishedYear} onChange={handle} type="number" min="1500" max="2099" required /></label>
          <label>Status
            <select name="status" value={form.status} onChange={handle}>
              <option>Available</option>
              <option>Issued</option>
            </select>
          </label>
          <div className="form-actions">
            <button className="btn" type="submit">{editing? 'Update' : 'Create'}</button>
            <button type="button" className="btn secondary" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}
