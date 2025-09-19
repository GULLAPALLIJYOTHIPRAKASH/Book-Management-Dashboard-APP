import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = 'http://localhost:4000/books/';

export const fetchBooks = createAsyncThunk('books/fetchBooks', async (page) => {
    const req = await fetch(API_URL+`?_limit=10&_page=${page}`);
    const res  = await req.json();
        

    return res  ;
});

export const addBook = createAsyncThunk('books/addBook', async (book) => {
    const res = await axios.post(API_URL, book);
    return res.data;
});

export const updateBook = createAsyncThunk('books/updateBook', async (book) => {
    const res = await axios.put(`${API_URL}/${book._id}`, book);
    return book;
});

export const deleteBook = createAsyncThunk('books/deleteBook', async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    return id;
});

const booksSlice = createSlice({
    name: 'books',
    initialState: { items: [], loading: false, error: null },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchBooks.pending, (state) => { state.loading = true; })
            .addCase(fetchBooks.fulfilled, (state, action) => {
                state.items = action.payload;
                state.loading = false;
            })
            .addCase(fetchBooks.rejected, (state, action) => {
                state.error = action.error.message;
                state.loading = false;
            })
            .addCase(addBook.fulfilled, (state, action) => {
                state.items.push(action.payload);
            })
            .addCase(updateBook.fulfilled, (state, action) => {
                const index = state.items.findIndex(b => b._id === action.payload._id);
                state.items[index] = action.payload;
            })
            .addCase(deleteBook.fulfilled, (state, action) => {
                state.items = state.items.filter(b => b._id !== action.payload);
            });
    }
});

export default booksSlice.reducer;
