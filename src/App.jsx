
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Taxes from './pages/Taxes';
import TaxGroups from './pages/TaxGroups';
import Products from './pages/Products';
import Invoice from './pages/Invoice';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/taxes" element={<Taxes />} />
        <Route path="/tax-groups" element={<TaxGroups />} />
        <Route path="/products" element={<Products />} />
        <Route path="/invoice" element={<Invoice />} />
      </Routes>
    </Router>
  );
}

export default App;
