import { useDispatch, useSelector } from 'react-redux';
import { formatMoney } from './format.js';
import {
  productDeleted,
  editStarted,
  selectProducts,
  selectEditingId
} from '../store/productsSlice.js';

// Таблица покупок. Двойной клик по строке — редактирование
export default function ProductTable() {
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);
  const editingId = useSelector(selectEditingId);
  const onEdit = (id) => dispatch(editStarted(id));
  const onDelete = (id) => dispatch(productDeleted(id));

  if (products.length === 0) {
    return <p className="empty">Список покупок пуст.</p>;
  }

  return (
    <>
      <p className="hint">Чтобы изменить покупку, дважды щёлкните по строке.</p>
      <table className="table">
        <thead>
          <tr>
            <th>№</th>
            <th>Название</th>
            <th>Цена за ед.</th>
            <th>Кол-во</th>
            <th>Сумма</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p, index) => (
            <tr
              key={p.id}
              className={p.id === editingId ? 'editing' : ''}
              onDoubleClick={() => onEdit(p.id)}
            >
              <td>{index + 1}</td>
              <td>{p.name}</td>
              <td>{formatMoney(p.price)}</td>
              <td>{p.quantity}</td>
              <td>{formatMoney(p.price * p.quantity)}</td>
              <td className="actions">
                <button type="button" className="btn small" onClick={() => onEdit(p.id)}>
                  Изменить
                </button>
                <button type="button" className="btn small danger" onClick={() => onDelete(p.id)}>
                  Удалить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
