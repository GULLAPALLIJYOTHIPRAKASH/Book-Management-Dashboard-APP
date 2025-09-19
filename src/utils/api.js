const BASE = 'http://localhost:4000/books'

export async function fetchBooks(){
  const res = await fetch(BASE)
  if(!res.ok) throw new Error('Fetch failed')
  return res.json()
}

export async function createBook(payload){
  const res = await fetch(BASE, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload)})
  if(!res.ok) throw new Error('Create failed')
  return res.json()
}

export async function updateBook(id, payload){
  const res = await fetch(`${BASE}/${id}`, {method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload)})
  if(!res.ok) throw new Error('Update failed')
  // json-server returns the updated object on GET; we'll return payload with id preserved
  return {...payload, id}
}

export async function deleteBook(id){
  const res = await fetch(`${BASE}/${id}`, {method:'DELETE'})
  if(!res.ok) throw new Error('Delete failed')
  return true
}
