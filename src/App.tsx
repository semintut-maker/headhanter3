/** @format */

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import VacanciesPage from "./pages/VacanciesPage";
import VacancyPage from "./pages/VacancyPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  const basename = import.meta.env.PROD ? "/headhanter3" : "/";

  return (
    <BrowserRouter basename={basename}>
      <Routes>
        <Route
          path='/'
          element={<Layout />}>
          <Route
            index
            element={
              <Navigate
                to='/vacancies/moscow'
                replace
              />
            }
          />
          <Route path='vacancies'>
            <Route
              index
              element={
                <Navigate
                  to='/vacancies/moscow'
                  replace
                />
              }
            />
            <Route
              path='moscow'
              element={<VacanciesPage />}
            />
            <Route
              path='petersburg'
              element={<VacanciesPage />}
            />
            <Route
              path=':id'
              element={<VacancyPage />}
            />
          </Route>
          <Route
            path='about'
            element={<AboutPage />}
          />
          <Route
            path='*'
            element={<NotFoundPage />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
