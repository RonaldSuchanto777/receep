import Link from "next/link";
import { FaSearch, FaBookOpen } from "react-icons/fa"; 

export default function Home() {
  return (
    <div className="position-relative min-vh-100 overflow-hidden d-flex justify-content-center align-items-center">
      <div className="video-background position-absolute top-0 start-0 w-100 h-100 z-0">
        <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50 z-1"></div>
        <iframe 
          className="w-100 h-100"
          src="https://www.youtube.com/embed/MgXXclCbqqs?autoplay=1&mute=1&loop=1&playlist=MgXXclCbqqs&controls=0&showinfo=0&rel=0&iv_load_policy=3&disablekb=1" 
          title="Food Background"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          style={{ objectFit: "cover", pointerEvents: "none", transform: "scale(1.5)" }} 
        />
      </div>

      <div className="container position-relative z-2 text-center">
        <div className="card border-0 shadow-lg p-5 mx-auto" 
             style={{ 
               maxWidth: '600px', 
               background: 'rgba(255, 255, 255, 0.85)', 
               backdropFilter: 'blur(10px)',
               borderRadius: '20px'
             }}>
          
          <div className="card-body">
            <h1 className="display-5 fw-bold text-dark mb-2">Receep</h1>
            <p className="lead text-secondary mb-4 fs-6">Simpan & Jelajahi Cita Rasa Dunia</p>
            
            <div className="d-grid gap-3 d-sm-flex justify-content-center mb-4">
              <Link href="/explore" className="btn btn-warning btn-lg px-4 text-white fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2">
                <FaSearch size={20} /> 
                <span>Jelajahi Resep</span>
              </Link>

              <Link href="/recipes" className="btn btn-dark btn-lg px-4 fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2">
                <FaBookOpen size={20} /> 
                <span>Resep Saya</span>
              </Link>
            </div>

            <hr className="my-4 opacity-25" />
            
            <div className="text-muted small">
              <p className="mb-1">Dibuat oleh <strong>Ronald Suchanto</strong></p>
              <p className="mb-0">NIM: 535240140 • Topik: Resep Makanan</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}