import { useSelector } from 'react-redux';
import ProductForm from './ProductForm.jsx';
import ProductTable from './ProductTable.jsx';
import { formatMoney } from './format.js';
import { selectEditingId, selectTotal } from '../store/productsSlice.js';

// Задание 1. Калькулятор продуктов (Redux).
// Список покупок хранится в Redux-хранилище; форма и таблица
// сами получают данные через useSelector и меняют их через dispatch.
export default function ProductCalculator() {
  const editingId = useSelector(selectEditingId);
  const total = useSelector(selectTotal);

  return (
    <section className="card">
      <h2>Список покупок</h2>

      {/* key: при смене редактируемой строки форма создаётся заново со своими значениями */}
      <ProductForm key={editingId ?? 'new'} />

      <ProductTable />

      <p className="total">
        Общая стоимость: <b>{formatMoney(total)}</b>
      </p>
    </section>
  );
}
