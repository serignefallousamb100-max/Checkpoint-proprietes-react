import Players from "./Players.jsx";
import players from "./players.js";

function PlayersList() {
  return (
    <div className="players-list">
      {players.map((player) => (
        <Players key={player.nom} {...player} />
      ))}
    </div>
//     <div style={{ display: "flex", flexWrap: "nowrap", gap: "20px" }}>
//   {players.map((player) => (
//     <Player key={player.nom} {...player} />
//   ))}
// </div>
  );
}

export default PlayersList;

