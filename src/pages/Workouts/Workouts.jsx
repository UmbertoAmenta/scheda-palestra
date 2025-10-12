import Workout from "../../components/WorkoutCard/WorkoutCard.jsx";

import exercises from "../../database/db_exercises.js";

import style from "./Workouts.module.scss";

export default function Workouts() {
  return (
    <main className={style.main}>
      <h1>I nostri esercizi</h1>
      <section className={style.grid}>
        {exercises.map((ex) => (
          <Workout key={ex.id} ex={ex} />
        ))}
      </section>
    </main>
  );
}
