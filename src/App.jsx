import React, {useEffect, useState} from 'react'
import BookTable from './components/BookTable'
import BookForm from './components/BookForm'
import Filters from './components/Filters'
import Pagination from './components/Pagination'
import {fetchBooks, createBook, updateBook, deleteBook} from './utils/api'

export default function App(){
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [genreFilter, setGenreFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [page, setPage] = useState(1)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [toast, setToast] = useState(null)

  useEffect(()=> { load(); }, [])

  const load = async ()=> {
    setLoading(true); setError('')
    try{
      const data = await fetchBooks()
      setBooks(data)
    }catch(e){
      setError('Failed to load books')
    }finally{ setLoading(false) }
  }

  const onSearch = txt => { setQuery(txt); setPage(1) }
  const onFilter = (genre,status) => { setGenreFilter(genre); setStatusFilter(status); setPage(1) }

  const filtered = books.filter(b=>{
    const q = query.trim().toLowerCase()
    const matchesQ = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
    const matchesGenre = genreFilter === 'All' || b.genre === genreFilter
    const matchesStatus = statusFilter === 'All' || b.status === statusFilter
    return matchesQ && matchesGenre && matchesStatus
  })

  const perPage = 10
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const pageData = filtered.slice((page-1)*perPage, page*perPage)

  const openAdd = ()=> { setEditing(null); setShowForm(true) }
  const openEdit = (book)=> { setEditing(book); setShowForm(true) }

  const handleCreate = async (payload)=>{
    try{
      const newBook = await createBook(payload)
      setBooks(prev=>[...prev, newBook])
      setShowForm(false)
      setToast({type:'success', msg:'Book added'})
    }catch(e){ setToast({type:'error', msg:'Add failed'}) }
    setTimeout(()=>setToast(null),2500)
  }
  const handleUpdate = async (id, payload)=>{
    try{
      const updated = await updateBook(id,payload)
      setBooks(prev=> prev.map(b=> b.id===id? updated : b))
      setShowForm(false)
      setToast({type:'success', msg:'Book updated'})
    }catch(e){ setToast({type:'error', msg:'Update failed'}) }
    setTimeout(()=>setToast(null),2500)
  }
  const handleDelete = async (id)=>{
    if(!confirm('Delete this book?')) return
    try{
      await deleteBook(id)
      setBooks(prev=> prev.filter(b=> b.id!==id))
      setToast({type:'success', msg:'Book deleted'})
    }catch(e){
      setToast({type:'error', msg:'Delete failed'})
    }
    setTimeout(()=>setToast(null),2500)
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Book Management Dashboard</h1>
        <div>
          <button className="btn primary" onClick={openAdd}>+ Add Book</button>
        </div>
      </header>

      <Filters
        onSearch={onSearch}
        onFilter={onFilter}
        genres={[...new Set(books.map(b=>b.genre))]}
      />

      {loading ? <div className="loader">Loading...</div> : (
        <>
          <BookTable
            books={pageData}
            onEdit={openEdit}
            onDelete={handleDelete}
          />
          <Pagination page={page} setPage={setPage} totalPages={totalPages} />
        </>
      )}

      {showForm && <BookForm onClose={()=>setShowForm(false)} onCreate={handleCreate} onUpdate={handleUpdate} editing={editing} />}

      {toast && <div className={'toast '+toast.type}>{toast.msg}</div>}
      {error && <div className="error">{error}</div>}
      <footer className="foot">Running with <code>json-server</code> at <strong>http://localhost:4000/books</strong></footer>
    </div>
  )
}
