import Layout from "./layout/Layout";
import { Routes, Route } from "react-router";
import CharactersPage from "./pages/CharactersPage";
import FilmsPage from "./pages/FilmsPage";
import PlanetsPage from "./pages/PlanetsPage";
import SpeciesPage from "./pages/SpeciesPage";
import StarshipsPage from "./pages/StarshipsPage";
import VehiclesPage from "./pages/VehiclesPage";

const AllRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<CharactersPage />} />
        <Route path="/films" element={<FilmsPage />} />
        <Route path="/planets" element={<PlanetsPage />} />
        <Route path="/species" element={<SpeciesPage />} />
        <Route path="/starships" element={<StarshipsPage />} />
        <Route path="/vehicles" element={<VehiclesPage />} />
      </Route>
    </Routes>
  )
}

export default AllRoutes;
