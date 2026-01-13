import React, { useState } from 'react';

function App() {
  const initialServices = [
    {
      name: 'Веб разработка',
      price: 300,
      selected: true,
      //Веб-разработка
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=2072',
    },
    {
      name: 'Дизайн',
      price: 400,
      selected: false,
      // Дизайн, графика, креатив
      image: 'https://i0.wp.com/artversion.com/wp-content/uploads/2025/07/pexels-photo-3184357.jpg',
    },
    {
      name: 'Интеграция',
      price: 250,
      selected: false,
      // Интеграция, API, сервисы
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2072',
    },
    {
      name: 'Обучение',
      price: 220,
      selected: false,
      // Обучение, курсы, гайды
      image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&q=80&w=2070',
    }
  ];

  const [services, setServices] = useState(initialServices);
  const [total, setTotal] = useState(300);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('list'); // 'list' или 'grid'

  const toggleService = (name: string) => {
    const updatedServices = services.map((service) =>
      service.name === name ? { ...service, selected: !service.selected } : service
    );
    setServices(updatedServices);
    const newTotal = updatedServices.reduce((sum, service) => 
      service.selected ? sum + service.price : sum, 0
    );
    setTotal(newTotal);
  };

  const filteredServices = services.filter(service =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-8 mx-auto"> {/* Немного шире для grid */}
          <div className="card bg-light">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h1 className="card-title mb-0">Услуги</h1>
                <div className="btn-group" role="group">
                  <button
                    className={`btn ${viewMode === 'list' ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => setViewMode('list')}
                  >
                    ≡ Список
                  </button>
                  <button
                    className={`btn ${viewMode === 'grid' ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => setViewMode('grid')}
                  >
                    ▦ Сетка
                  </button>
                </div>
              </div>

              <input
                type="text"
                className="form-control mb-4"
                placeholder="Поиск по названию..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              {viewMode === 'list' ? (
                // Построчный вид (как раньше)
                filteredServices.map((service) => (
                  <div
                    key={service.name}
                    className="p-3 mb-2 rounded d-flex justify-content-between text-dark shadow-sm"
                    style={{ backgroundColor: service.selected ? 'beige' : 'white', cursor: 'pointer' }}
                    onClick={() => toggleService(service.name)}
                  >
                    <span className="fw-bold">{service.name}</span>
                    <span>${service.price.toFixed(2)}</span>
                  </div>
                ))
              ) : (
                // Плиточный вид
                <div className="row g-4">
                  {filteredServices.map((service) => (
                    <div key={service.name} className="col-md-6 col-lg-4">
                      <div
                        className={`card h-100 shadow-sm ${service.selected ? 'border-warning border-3' : ''}`}
                        style={{ cursor: 'pointer' }}
                        onClick={() => toggleService(service.name)}
                      >
                        <img
                          src={service.image}
                          className="card-img-top"
                          alt={service.name}
                          style={{ height: '250px', objectFit: 'cover' }}
                        />
                        <div className="card-body d-flex flex-column justify-content-between bg-light">
                          <h5 className="card-title text-center">{service.name}</h5>
                          <p className="card-text text-center display-6 text-primary">
                            ${service.price.toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-4 pt-3 border-top d-flex justify-content-between fw-bold">
                <span>Итого:</span>
                <span className="text-primary">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;