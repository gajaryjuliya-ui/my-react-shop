import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

// Описываем тип данных для одного товара
interface IProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

export default function ProductDetailsPage() {
  const { id } = useParams(); // Получаем ID товара из URL-адреса
  const [product, setProduct] = useState<IProduct | null>(null);

  useEffect(() => {
    // Делаем запрос именно по тому ID, на который кликнул пользователь
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.error("Ошибка при загрузке товара:", err));
  }, [id]);

  if (!product) {
    return <div className="container mt-5 text-center">Загрузка информации...</div>;
  }

  return (
    <div className="container mt-5">
      <Link to="/products" className="btn btn-outline-secondary mb-4">
        ← Назад к списку
      </Link>
      
      <div className="row bg-white p-4 shadow-sm rounded">
        <div className="col-md-5 text-center">
          <img 
            src={product.image} 
            alt={product.title} 
            className="img-fluid" 
            style={{ maxHeight: '400px', objectFit: 'contain' }} 
          />
        </div>
        <div className="col-md-7">
          <span className="badge bg-info text-dark mb-2">{product.category}</span>
          <h2 className="mb-3">{product.title}</h2>
          <h3 className="text-success mb-4">${product.price}</h3>
          <h5>Описание:</h5>
          <p className="text-muted">{product.description}</p>
          <button className="btn btn-primary btn-lg mt-3">Купить сейчас</button>
        </div>
      </div>
    </div>
  );
}