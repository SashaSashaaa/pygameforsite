import { Link } from "react-router";

/** Точка входу гри. Екрани й рівні додаються на наступних етапах. */
export default function PyGame() {
  return (
    <main className="standalone-page">
      <h1>Гра готується</h1>
      <p>Тут з’явиться станція «Кораліна».</p>
      <Link to="/">На головну</Link>
    </main>
  );
}
