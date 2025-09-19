import React, {useState} from 'react'

export default function Filters({onSearch, onFilter, genres}){
  const [q, setQ] = useState('')
  const [genre, setGenre] = useState('All')
  const [status, setStatus] = useState('All')

  const submit = e => {
    e.preventDefault()
    onSearch(q)
    onFilter(genre, status)
  }

  return (
    <form className="filters" onSubmit={submit}>
      <input placeholder="Search by title or author" value={q} onChange={e=>setQ(e.target.value)} />
      <select value={genre} onChange={e=>setGenre(e.target.value)}>
        <option>All</option>
        {genres && genres.map(g=> <option key={g}>{g}</option>)}
      </select>
      <select value={status} onChange={e=>setStatus(e.target.value)}>
        <option>All</option>
        <option>Available</option>
        <option>Issued</option>
      </select>
      <button className="btn" type="submit">Apply</button>
    </form>
  )
}
