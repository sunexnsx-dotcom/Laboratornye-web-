import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './productsSlice.js';
import { postsSlice, blogSlice } from './postsSlice.js';

// Единое хранилище (store) приложения. Каждое задание — свой срез состояния.
export const store = configureStore({
  reducer: {
    products: productsReducer, // задание 1
    posts: postsSlice.reducer, // задание 2
    blog: blogSlice.reducer // задание 3
  }
});
