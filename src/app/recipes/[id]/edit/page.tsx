import { prisma } from "@/lib/db";
import { updateRecipe } from "@/app/actions/recipeActions";
import { notFound } from "next/navigation";
import Link from "next/link";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditRecipePage({ params }: PageProps) {
  const { id } = await params;
  const recipeId = parseInt(id);

  const recipe = await prisma.recipe.findUnique({
    where: { id: recipeId },
  });

  if (!recipe) return notFound();

  const updateRecipeWithId = updateRecipe.bind(null, recipeId);

  return (
    <div className="container mt-5" style={{ maxWidth: '600px' }}>
      <div className="card shadow border-0">
        <div className="card-body p-4">
          <h2 className="h4 mb-4 fw-bold">Edit Resep</h2>
          
          <form action={updateRecipeWithId}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Nama Masakan</label>
              <input 
                name="title" 
                defaultValue={recipe.title} 
                type="text" 
                className="form-control" 
                required 
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Bahan-bahan</label>
              <textarea 
                name="ingredients" 
                defaultValue={recipe.ingredients} 
                className="form-control" 
                rows={3} 
                required
              ></textarea>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Cara Memasak</label>
              <textarea 
                name="instructions" 
                defaultValue={recipe.instructions} 
                className="form-control" 
                rows={5} 
                required
              ></textarea>
            </div>

            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-warning text-white flex-grow-1">Simpan Perubahan</button>
              <Link href={`/recipes/${id}`} className="btn btn-light">Batal</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}