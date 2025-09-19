import React from 'react'

export default function BookTable({books, onEdit, onDelete}){
  return (
    <div className="table-wrap">
      <table className="book-table">
        <thead>
          <tr>
            <th>#</th><th>Title</th><th>Author</th><th>Genre</th><th>Year</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.length===0 && <tr><td colSpan="7" className="empty">No books found</td></tr>}
          {books.map((b,i)=>(
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.genre}</td>
              <td>{b.publishedYear}</td>
              <td><span className={'status '+(b.status==='Available'?'avail':'issued')}>{b.status}</span></td>
              <td>
                <button className="btn" onClick={()=>onEdit(b)}>Edit</button>
                <button className="btn danger" onClick={()=>onDelete(b.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
