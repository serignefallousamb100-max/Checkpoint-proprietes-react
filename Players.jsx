import React from 'react';

function Player({
  nom,
  equipe,
  nationalite,
  numeroMaillot,
  age,
  image, 
}) {
  return (
    <article className="player-card">
      <img src={image} alt={`Portrait de ${nom}`} />
      <h2>{nom}</h2>
      <p>Équipe : {equipe}</p>
      <p>Nationalité : {nationalite}</p>
      <p>Numéro : {numeroMaillot}</p>
      <p>Âge : {age} ans</p>
    </article>
  );
}

export default Player;