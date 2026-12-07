import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import CheckoutPage from './pages/CheckoutPage';
import RegisterPage from './pages/RegisterPage';

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<CheckoutPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}
