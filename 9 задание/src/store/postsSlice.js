import { createSlice } from '@reduxjs/toolkit';

// Фабрика среза постов. Задания 2 и 3 по условию — отдельные приложения,
// поэтому у каждого свой срез с одинаковой логикой: 'posts' и 'blog'.
function createPostsSlice(name) {
  return createSlice({
    name,
    initialState: { items: [] },
    reducers: {
      postAdded: {
        reducer(state, action) {
          // новый пост — в начало списка
          state.items.unshift(action.payload);
        },
        // prepare формирует пост: id и дата публикации задаются при создании
        prepare(title, text) {
          return {
            payload: { id: Date.now(), title, text, date: new Date().toISOString() }
          };
        }
      },
      postDeleted(state, action) {
        state.items = state.items.filter((p) => p.id !== action.payload);
      }
    }
  });
}

export const postsSlice = createPostsSlice('posts'); // задание 2
export const blogSlice = createPostsSlice('blog'); // задание 3

export const selectPosts = (state) => state.posts.items;
export const selectBlogPosts = (state) => state.blog.items;
export const selectBlogPostById = (state, id) =>
  state.blog.items.find((p) => String(p.id) === String(id));
