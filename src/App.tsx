import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Overview from './pages/Overview';
import Spending from './pages/Spending';
import Income from './pages/Income';
import Fire from './pages/Fire';
import CreditCards from './pages/CreditCards';
import Import from './pages/Import';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Overview />} />
        <Route path="spending" element={<Spending />} />
        <Route path="income" element={<Income />} />
        <Route path="fire" element={<Fire />} />
        <Route path="credit-cards" element={<CreditCards />} />
        <Route path="import" element={<Import />} />
      </Route>
    </Routes>
  );
}
