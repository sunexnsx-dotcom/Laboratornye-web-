import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  productAdded,
  productUpdated,
  editCancelled,
  selectEditingProduct
} from '../store/productsSlice.js';

// Проверка полей формы. Возвращает объект ошибок; пустой объект — ошибок нет
function validate({ name, price, quantity }) {
  const errors = {};

  if (!name.trim()) {
    errors.name = 'Введите название продукта';
  } else if (name.trim().length < 2) {
    errors.name = 'Название должно быть не короче 2 символов';
  } else if (name.trim().length > 50) {
    errors.name = 'Название должно быть не длиннее 50 символов';
  }

  const priceValue = Number(String(price).replace(',', '.'));
  if (String(price).trim() === '') {
    errors.price = 'Введите цену';
  } else if (Number.isNaN(priceValue)) {
    errors.price = 'Цена должна быть числом';
  } else if (priceValue <= 0) {
    errors.price = 'Цена должна быть больше нуля';
  } else if (!/^\d+([.,]\d{1,2})?$/.test(String(price).trim())) {
    errors.price = 'Не больше двух знаков после запятой';
  }

  const quantityValue = Number(quantity);
  if (String(quantity).trim() === '') {
    errors.quantity = 'Введите количество';
  } else if (!Number.isInteger(quantityValue) || quantityValue <= 0) {
    errors.quantity = 'Количество — целое число больше нуля';
  }

  return errors;
}

const EMPTY = { name: '', price: '', quantity: '' };

// Форма добавления и редактирования продукта.
// Редактируемый продукт берётся из хранилища, результат отправляется действием (action).
// Значения полей ввода — локальное состояние формы (useState).
export default function ProductForm() {
  const dispatch = useDispatch();
  const product = useSelector(selectEditingProduct);
  const [values, setValues] = useState(
    product
      ? { name: product.name, price: String(product.price), quantity: String(product.quantity) }
      : EMPTY
  );
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const next = { ...values, [event.target.name]: event.target.value };
    setValues(next);
    // после первой попытки отправки ошибки обновляются сразу при вводе
    if (submitted) setErrors(validate(next));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const data = {
      name: values.name.trim(),
      price: Number(values.price.replace(',', '.')),
      quantity: Number(values.quantity)
    };
    dispatch(product ? productUpdated(data) : productAdded(data));
    if (!product) {
      setValues(EMPTY);
      setSubmitted(false);
    }
  }

  return (
    <form className="product-form" onSubmit={handleSubmit} noValidate>
      <h3>{product ? 'Изменение покупки' : 'Добавить покупку'}</h3>

      <div className="fields">
        <label className="field">
          <span>Название</span>
          <input
            name="name"
            value={values.name}
            onChange={handleChange}
            className={errors.name ? 'invalid' : ''}
            placeholder="Например, гречка"
          />
          {errors.name && <small className="error">{errors.name}</small>}
        </label>

        <label className="field">
          <span>Цена за единицу, ₽</span>
          <input
            name="price"
            inputMode="decimal"
            value={values.price}
            onChange={handleChange}
            className={errors.price ? 'invalid' : ''}
            placeholder="120.50"
          />
          {errors.price && <small className="error">{errors.price}</small>}
        </label>

        <label className="field">
          <span>Количество</span>
          <input
            name="quantity"
            inputMode="numeric"
            value={values.quantity}
            onChange={handleChange}
            className={errors.quantity ? 'invalid' : ''}
            placeholder="1"
          />
          {errors.quantity && <small className="error">{errors.quantity}</small>}
        </label>
      </div>

      <div className="buttons">
        <button type="submit" className="btn primary">
          {product ? 'Сохранить' : 'Добавить'}
        </button>
        {product && (
          <button type="button" className="btn" onClick={() => dispatch(editCancelled())}>
            Отмена
          </button>
        )}
      </div>
    </form>
  );
}
