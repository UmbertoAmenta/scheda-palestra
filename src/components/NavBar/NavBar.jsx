import { NavLink } from "react-router-dom";

import style from "./NavBar.module.scss";

export default function Navbar() {
  return (
    <div className={style.nav}>
      <div className={style.logo}>
        <img src="/favicon.png" alt="" />
        <h3>Workouts planner</h3>
      </div>

      <nav>
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? `${style.activeLink}` : "")}
          title="Gym"
        >
          <img src="/assets/gym.png" alt="Homepage" />
          <span className={style.label}>Gym</span>
        </NavLink>

        <NavLink
          to="/user"
          className={({ isActive }) => (isActive ? `${style.activeLink}` : "")}
          title="Il tuo Profilo"
          end
        >
          <img src="/assets/card.png" alt="Profile Info" />
          <span className={style.label}>Il tuo Profilo</span>
        </NavLink>

        <NavLink
          to="/user/schedule"
          className={({ isActive }) => (isActive ? `${style.activeLink}` : "")}
          title="Le tue Schede"
        >
          <img src="/assets/calendar.png" alt="Schedule" />
          <span className={style.label}>Le tue Schede</span>
        </NavLink>

        <NavLink
          to="/workouts"
          className={({ isActive }) => (isActive ? `${style.activeLink}` : "")}
          title="I nostri Esercizi"
        >
          <img src="/assets/machine.png" alt="Workouts" />
          <span className={style.label}>I nostri Esercizi</span>
        </NavLink>
      </nav>
    </div>
  );
}
