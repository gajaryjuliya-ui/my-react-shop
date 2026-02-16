import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

// Описываем, как выглядит товар, чтобы TypeScript не ругался
interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Используем прямую ссылку на данные (API)
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => console.error('Ошибка загрузки:', error));
  }, []);

  if (loading) return <div className="container mt-5">Загрузка товаров...</div>;

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Список товаров</h2>
      <div className="row">
        {products.map((item) => (
          <div key={item.id} className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <img 
                src={item.image} 
                className="card-img-top p-3" 
                alt={item.title} 
                style={{ height: '200px', objectFit: 'contain' }} 
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fs-6">{item.title}</h5>
                <p className="card-text fw-bold text-success mt-auto">${item.price}</p>
                {/* Ссылка на страницу одного товара*/}
                <Link to={`/products/${item.id}`} className="btn btn-outline-primary w-100">
                  Посмотреть детали
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}