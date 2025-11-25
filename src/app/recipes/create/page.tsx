import { createRecipe } from "@/app/actions/recipeActions";
import Link from "next/link";

export default function CreateRecipePage() {
  return (
    <div className="container mt-5" style={{ maxWidth: '600px' }}>
      <div className="card shadow border-0">
        <div className="card-body p-4">
          <h2 className="h4 mb-4 fw-bold">Tambah Resep Rahasia</h2>
          
          <form action={createRecipe}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Nama Masakan</label>
              <input name="title" type="text" className="form-control" placeholder="Contoh: Nasi Goreng Spesial" required />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Bahan-bahan</label>
              <textarea name="ingredients" className="form-control" rows={3} placeholder="Daftar bahan..." required></textarea>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Cara Memasak</label>
              <textarea name="instructions" className="form-control" rows={5} placeholder="Langkah-langkah..." required></textarea>
            </div>

            <div className="d-flex justify-content-between">
              <Link href="/recipes" className="btn btn-light text-muted">Batal</Link>
              <button type="submit" className="btn btn-success px-4">Simpan Resep</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}