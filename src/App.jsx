import { BrowserRouter, Route, Routes } from "react-router-dom";

// layout
import DefaultLayout from "./layout/DefaultLayout";

// pages
import HomePage from "./pages/HomePage/HomePage";
import User from "./pages/User/User";
import UserSchedule from "./pages/UserSchedule/UserSchedule";
import Workouts from "./pages/Workouts/Workouts";
import WorkoutPage from "./pages/WorkoutPage/WorkoutPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DefaultLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/user" element={<User />}>
            <Route path="schedule" element={<UserSchedule />} />
          </Route>
          <Route path="/workouts" element={<Workouts />} />
          <Route path="/workouts/:id" element={<WorkoutPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
