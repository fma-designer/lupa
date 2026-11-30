import Link from "next/link";

export default function NotFound() {
  return (
    <main className="res gut">
      <div className="wrap mid">
        <div className="empty">
          <h1 className="ptitle">Página não encontrada</h1>
          <p>O anúncio pode ter sido retirado. Procure outras ofertas.</p>
          <Link className="btn b" href="/pt/empregos">Ver ofertas</Link>
        </div>
      </div>
    </main>
  );
}
