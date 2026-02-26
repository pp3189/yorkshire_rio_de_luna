/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Puppies from './pages/Puppies';
import PuppyDetail from './pages/PuppyDetail';
import ChampionProfile from './pages/ChampionProfile';
import Store from './pages/Store';
import Guide from './pages/Guide';
import Reservation from './pages/Reservation';
import ReservationSuccess from './pages/ReservationSuccess';

import AdminLayout from './pages/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import ManagePuppies from './pages/admin/ManagePuppies';
import ManageChampions from './pages/admin/ManageChampions';
import ManageStore from './pages/admin/ManageStore';
import Login from './pages/admin/Login';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="puppies" element={<Puppies />} />
          <Route path="puppies/:id" element={<PuppyDetail />} />
          <Route path="champions" element={<Home />} /> {/* Redirecting to Home for now as requested design doesn't have a list view */}
          <Route path="champions/:id" element={<ChampionProfile />} />
          <Route path="store" element={<Store />} />
          <Route path="guide" element={<Guide />} />
          <Route path="reservation/:id" element={<Reservation />} />
          <Route path="reservation-success/:id" element={<ReservationSuccess />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="puppies" element={<ManagePuppies />} />
            <Route path="champions" element={<ManageChampions />} />
            <Route path="store" element={<ManageStore />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
