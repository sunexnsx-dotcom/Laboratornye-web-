import { createSlice } from '@reduxjs/toolkit';

// Задание 1. Срез (slice) состояния калькулятора продуктов.
// Здесь хранится список покупок, id редактируемой строки и счётчик id.
const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    editingId: null,
    nextId: 1
  },
  reducers: {
    // Добавление новой покупки
    productAdded(state, action) {
      state.items.push({ id: state.nextId, ...action.payload });
      state.nextId += 1;
    },
    // Сохранение изменений редактируемой покупки
    productUpdated(state, action) {
      const product = state.items.find((p) => p.id === state.editingId);
      if (product) Object.assign(product, action.payload);
      state.editingId = null;
    },
    // Удаление покупки по id
    productDeleted(state, action) {
      state.items = state.items.filter((p) => p.id !== action.payload);
      if (state.editingId === action.payload) state.editingId = null;
    },
    // Начало редактирования (кнопка «Изменить» или двойной клик)
    editStarted(state, action) {
      state.editingId = action.payload;
    },
    // Отмена редактирования
    editCancelled(state) {
      state.editingId = null;
    }
  }
});

export const { productAdded, productUpdated, productDeleted, editStarted, editCancelled } =
  productsSlice.actions;

// Селекторы — функции для чтения данных из хранилища
export const selectProducts = (state) => state.products.items;
export const selectEditingId = (state) => state.products.editingId;
export const selectEditingProduct = (state) =>
  state.products.items.find((p) => p.id === state.products.editingId) || null;
// Итоговая сумма вычисляется из состояния, поэтому пересчитывается
// после каждого добавления, удаления и редактирования
export const selectTotal = (state) =>
  state.products.items.reduce((sum, p) => sum + p.price * p.quantity, 0);

export default productsSlice.reducer;
