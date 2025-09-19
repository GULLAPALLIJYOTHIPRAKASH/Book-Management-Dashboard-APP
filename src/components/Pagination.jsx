import React from 'react'

export default function Pagination({page, setPage, totalPages}){
  const prev = ()=> setPage(p=> Math.max(1, p-1))
  const next = ()=> setPage(p=> Math.min(totalPages, p+1))
  return (
    <div className="pagination">
      <button className="btn" onClick={prev} disabled={page===1}>Prev</button>
      <span>Page {page} of {totalPages}</span>
      <button className="btn" onClick={next} disabled={page===totalPages}>Next</button>
    </div>
  )
}
