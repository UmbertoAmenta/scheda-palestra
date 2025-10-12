import { Link } from "react-router-dom";
import capitalizeWord from "../../utils/capitalizeWord";

import style from "./WorkoutCard.module.scss";

export default function Workout({ ex }) {
  return (
    <Link to={`/workouts/${ex.id}`} className={style.card}>
      <h3 className={style.name}>{ex.name}</h3>
      <div>{`Categoria: ${capitalizeWord(ex.section)}`}</div>
      <div>
        {ex.machine
          ? `Macchinario: ${capitalizeWord(ex.machine)}`
          : `Attrezzi: ${capitalizeWord(ex.equipment)}`}
      </div>
      <div>
        {`Muscolatura: ${capitalizeWord(ex.musclesTargeted[0])}
          ${ex.musclesTargeted[1] ? "+" : ""}`}
      </div>
      <div>{`Difficoltà: ${capitalizeWord(ex.difficulty)}`}</div>
    </Link>
  );
}
