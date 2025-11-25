import { prisma } from "@/lib/db";
import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteRecipe } from "@/app/actions/recipeActions";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function RecipeDetailPage({ params }: PageProps) {
  const { id } = await params;

  const recipe = await prisma.recipe.findUnique({
    where: {
      id: parseInt(id),
    },
  });

  if (!recipe) {
    notFound();
  }

  return (
    <div className="container mt-5" style={{ maxWidth: '800px' }}>
      <div className="card shadow border-0">
        <div className="card-body p-5">
          <h1 className="display-5 fw-bold mb-2">{recipe.title}</h1>
          <p className="text-muted mb-4">
            Dibuat pada: {recipe.createdAt.toLocaleDateString('id-ID')}
          </p>

          <hr />

          <div className="mb-4 mt-4">
            <h4 className="fw-bold text-primary">Bahan-bahan</h4>
            <p style={{ whiteSpace: "pre-line" }}>{recipe.ingredients}</p>
          </div>

          <div className="mb-5">
            <h4 className="fw-bold text-primary">Cara Memasak</h4>
            <p style={{ whiteSpace: "pre-line" }}>{recipe.instructions}</p>
          </div>

          <div className="d-flex gap-2 align-items-center">
            <Link href="/recipes" className="btn btn-outline-secondary">
                ← Kembali
            </Link>
            
            <Link href={`/recipes/${recipe.id}/edit`} className="btn btn-warning text-white">
                Edit Resep
            </Link>

            <form action={deleteRecipe.bind(null, recipe.id)}>
                <button type="submit" className="btn btn-danger">
                  Hapus Resep
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}