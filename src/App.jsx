import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PersonaProvider } from './context/PersonaContext';
import { RoleProvider } from './context/RoleContext';
import { UiProvider } from './context/UiContext';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import EcoTourismPage from './pages/EcoTourismPage';
import CulturalHeritagePage from './pages/CulturalHeritagePage';
import DestinationsIndex from './pages/DestinationsIndex';
import DistrictPage from './pages/DistrictPage';
import PledgePage from './pages/PledgePage';
import ArtisanDashboardPage from './pages/ArtisanDashboardPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <PersonaProvider>
      <UiProvider>
        <RoleProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/eco-tourism" element={<EcoTourismPage />} />
                <Route path="/cultural-heritage" element={<CulturalHeritagePage />} />
                <Route path="/destinations" element={<DestinationsIndex />} />
                <Route path="/destinations/:district" element={<DistrictPage />} />
                <Route path="/pledge" element={<PledgePage />} />
                <Route path="/artisan-dashboard" element={<ArtisanDashboardPage />} />
                <Route path="/404" element={<NotFoundPage />} />
                <Route path="*" element={<Navigate to="/404" replace />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </RoleProvider>
      </UiProvider>
    </PersonaProvider>
  );
}
