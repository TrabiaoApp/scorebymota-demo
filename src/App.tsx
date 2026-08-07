import { Navigate, Route, Routes } from 'react-router-dom'
import { MainLayout } from '@/layouts/MainLayout'
import DashboardPage from '@/pages/DashboardPage'
import {
  ConfiguracionPage,
  EnVivoPage,
  EquiposPage,
  EstadisticasPage,
  JugadoresPage,
  LigasPage,
  PartidosPage,
  RankingPage,
} from '@/pages/placeholderPages'

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="/partidos" element={<PartidosPage />} />
        <Route path="/en-vivo" element={<EnVivoPage />} />
        <Route path="/equipos" element={<EquiposPage />} />
        <Route path="/jugadores" element={<JugadoresPage />} />
        <Route path="/ligas" element={<LigasPage />} />
        <Route path="/estadisticas" element={<EstadisticasPage />} />
        <Route path="/ranking" element={<RankingPage />} />
        <Route path="/configuracion" element={<ConfiguracionPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}