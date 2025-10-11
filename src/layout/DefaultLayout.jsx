import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar/NavBar";

import style from "./DefaultLayout.module.scss";

export default function DefaultLayout() {
  return (
    <div className={style.defaultLayout}>
      <NavBar />
      <Outlet />
    </div>
  );
}
