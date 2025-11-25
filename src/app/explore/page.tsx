'use client'

import { useState } from "react";

interface Meal {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
  strArea: string;
}

export default function ExplorePage() {
  const [query, setQuery] = useState("");
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(false);

  async function searchRecipes() {
    if (!query) return;

    setLoading(true);
    setMeals([]);

    try {

      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Data dari API:", data);

      setMeals(data.meals || []);
      
    } catch (error) {
      console.error("Gagal fetch:", error);
      alert("Gagal mengambil data. Cek Console (F12) untuk detail error.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container mt-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">Jelajahi Kuliner Dunia </h1>
        <p className="text-muted">Cari inspirasi masakan dari berbagai negara menggunakan TheMealDB API</p>
      </div>

      <div className="row justify-content-center mb-5">
        <div className="col-md-6">
          <div className="input-group mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Cari resep (contoh: Chicken, Beef, Cake)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && searchRecipes()}
            />
            <button 
              className="btn btn-primary" 
              type="button" 
              onClick={searchRecipes}
              disabled={loading}
            >
              {loading ? "Mencari..." : "Cari Resep"}
            </button>
          </div>
        </div>
      </div>

      <div className="row">
        {loading && <div className="text-center">Loading data...</div>}

        {!loading && meals.length === 0 && query !== "" && (
            <div className="text-center text-muted">Tidak ditemukan resep dengan nama "{query}"</div>
        )}

        {meals.map((meal) => (
          <div key={meal.idMeal} className="col-md-3 mb-4">
            <div className="card h-100 shadow-sm border-0">
              <img 
                src={meal.strMealThumb} 
                className="card-img-top" 
                alt={meal.strMeal} 
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <div className="card-body">
                <h6 className="card-subtitle mb-2 text-muted text-uppercase" style={{ fontSize: '0.8rem' }}>
                  {meal.strArea} • {meal.strCategory}
                </h6>
                <h5 className="card-title fw-bold text-truncate">{meal.strMeal}</h5>
              </div>
              <div className="card-footer bg-white border-0 pb-3">
                <a 
                  href={`https://www.themealdb.com/meal/${meal.idMeal}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-outline-primary w-100 btn-sm"
                >
                  Lihat Cara Buat ↗
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}