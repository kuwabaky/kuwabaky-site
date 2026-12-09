import { hero } from "./hero.data";

export function Hero() {
  return (
    <>
      <h1 className="lead">
        {hero.leadLines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </h1>
      <p className="about">{hero.about}</p>
    </>
  );
}
