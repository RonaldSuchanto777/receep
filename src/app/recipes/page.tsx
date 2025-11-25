import { prisma } from "@/lib/db";
import Link from "next/link";
import { deleteRecipe } from "../actions/recipeActions";

export default async function RecipesPage() {
  const recipes = await prisma.recipe.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="display-6 fw-bold">Dapur Saya</h1>
        <Link href="/recipes/create" className="btn btn-primary">
          + Tulis Resep Baru
        </Link>
      </div>

      {recipes.length === 0 ? (
        <div className="alert alert-info">
          Belum ada resep yang disimpan. Yuk buat resep pertamamu!
        </div>
      ) : (
        <div className="row">
          {recipes.map((recipe) => (
            <div key={recipe.id} className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body">
                  <h5 className="card-title fw-bold">{recipe.title}</h5>
                  <p className="card-text text-muted text-truncate">
                    {recipe.ingredients}
                  </p>
                  <Link href={`/recipes/${recipe.id}`} className="btn btn-outline-primary btn-sm stretched-link">
                    Lihat Detail
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <div className="mt-4">
        <Link href="/" className="text-decoration-none">← Kembali ke Home</Link>
      </div>
    </div>
  );
}