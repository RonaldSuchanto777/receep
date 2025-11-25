import Link from 'next/link'
 
export default function NotFound() {
  const darkBackground = "#1a1a1a";
  const brightYellow = "#FFD700";
  const darkYellow = "#B8860B";

  return (
    <div 
      className="d-flex align-items-center justify-content-center vh-100"
      style={{ backgroundColor: darkBackground }}
    >
      <div className="text-center">
        <h1 
          className="display-1 fw-bold" 
          style={{ color: brightYellow }}
        >
          404
        </h1>

        <div style={{ color: darkYellow }}>
            <p className="fs-3 fw-bold">
               Opps! Halaman tidak ditemukan.
            </p>
            <p className="lead">
              Sepertinya resep yang kamu cari belum dimasak di dapur kami.
            </p>
        </div>

        <Link 
          href="/" 
          className="btn mt-3 fw-bold px-4 py-2"
          style={{ 
            backgroundColor: brightYellow, 
            color: darkYellow,
            border: 'none'
          }}
        >
          Kembali ke Home
        </Link>
      </div>
    </div>
  )
}