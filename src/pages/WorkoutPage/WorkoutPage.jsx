import { useParams } from "react-router-dom";

import exercises from "../../database/db_exercises";
import capitalizeWord from "../../utils/capitalizeWord";

import style from "./WorkoutPage.module.scss";

export default function WorkoutPage() {
  const { id } = useParams();
  const exercize = exercises.find((ex) => ex.id === Number(id));

  return (
    <main className={style.workout}>
      <h1>{capitalizeWord(exercize.name)}</h1>
      <div className={style.content}>
        <div className={style.imageContainer}>
          <img src={exercize.imageUrl || "/favicon.png"} alt={exercize.name} />
        </div>

        <div className={style.detail}>
          <div className={style.label}>CATEGORIA</div>
          <div className={style.value}>{capitalizeWord(exercize.section)}</div>
        </div>

        <div className={style.detail}>
          <div className={style.label}>
            {exercize.machine ? "MACCHNARIO" : "ATTREZZI"}
          </div>
          <div className={style.value}>
            {capitalizeWord(exercize.machine || exercize.equipment)}
          </div>
        </div>

        <div className={`${style.detail} ${style.description}`}>
          <div className={style.label}>DESCRIZIONE</div>
          <div className={style.value}>{exercize.description}</div>
        </div>

        <div className={style.detail}>
          <div className={style.label}>MUSCOLI TARGET</div>
          <div className={style.value}>
            {exercize.musclesTargeted.map((m) => capitalizeWord(m)).join(", ")}
          </div>
        </div>

        <div className={style.detail}>
          <div className={style.label}>DIFFICOLTÀ</div>
          <div className={style.value}>
            {capitalizeWord(exercize.difficulty)}
          </div>
        </div>

        <div className={style.detail}>
          <div className={style.label}>TIPOLOGIA</div>
          <div className={style.value}>{capitalizeWord(exercize.type)}</div>
        </div>
      </div>
    </main>
  );
}
