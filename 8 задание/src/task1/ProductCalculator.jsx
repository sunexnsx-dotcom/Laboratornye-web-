import { useState } from 'react';
import ProductForm from './ProductForm.jsx';
import ProductTable from './ProductTable.jsx';
import { formatMoney } from './format.js';

// Задание 1. Калькулятор продуктов.
// Список покупок хранится здесь; форма и таблица получают данные через props.
export default function ProductCalculator() {
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [nextId, setNextId] = useState(1);

  const editingProduct = products.find((p) => p.id === editingId) || null;

  function handleSubmit(data) {
    if (editingProduct) {
      setProducts(products.map((p) => (p.id === editingId ? { ...p, ...data } : p)));
      setEditingId(null);
    } else {
      setProducts([...products, { id: nextId, ...data }]);
      setNextId(nextId + 1);
    }
  }

  function handleDelete(id) {
    setProducts(products.filter((p) => p.id !== id));
    if (id === editingId) setEditingId(null);
  }

  // Итог пересчитывается при каждом рендере — то есть после
  // добавления, удаления и редактирования
  const total = products.reduce((sum, p) => sum + p.price * p.quantity, 0);

  return (
    <section className="card">
      <h2>Список покупок</h2>

      <ProductForm
        key={editingId ?? 'new'}
        product={editingProduct}
        onSubmit={handleSubmit}
        onCancel={() => setEditingId(null)}
      />

      <ProductTable
        products={products}
        editingId={editingId}
        onEdit={setEditingId}
        onDelete={handleDelete}
      />

      <p className="total">
        Общая стоимость: <b>{formatMoney(total)}</b>
      </p>
    </section>
  );
}

