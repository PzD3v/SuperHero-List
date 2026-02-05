import React from "react";

function CardHero({ hero }) {
  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-header bg-dark text-white">
        <h3 className="mb-0">{hero.name}</h3>
      </div>

      <div className="row g-0">
        <div className="col-md-4 border-end">
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              💪 Fuerza: {hero.powerstats.strength}
            </li>
            <li className="list-group-item">
              🧠 Inteligencia: {hero.powerstats.intelligence}
            </li>
            <li className="list-group-item">
              ⚡ Velocidad: {hero.powerstats.speed}
            </li>
            <li className="list-group-item">
              🛡️ Resistencia: {hero.powerstats.durability}
            </li>
            <li className="list-group-item">
              💥 Poder: {hero.powerstats.power}
            </li>
            <li className="list-group-item">
              ⚔️ Combate: {hero.powerstats.combat}
            </li>
          </ul>
        </div>

        <div className="col-md-8 d-flex align-items-center justify-content-center bg-light">
          <img
            src={hero.image.url}
            alt={hero.name}
            className="img-fluid rounded-end"
            style={{ maxHeight: "300px", objectFit: "cover" }}
          />
        </div>
      </div>

      <div className="card-footer bg-transparent">
        <p className="card-text">
          <small className="text-muted">
            <strong>Afiliación:</strong> {hero.connections["group-affiliation"]}
          </small>
        </p>
      </div>
    </div>
  );
}

export default CardHero;
