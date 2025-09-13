import React, { useState } from 'react';
import TaxForm from '../components/TaxForm';
import TaxList from '../components/TaxList';

const Taxes = () => {
  const [taxToEdit, setTaxToEdit] = useState(null);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Tax Management</h1>
      <TaxForm taxToEdit={taxToEdit} setTaxToEdit={setTaxToEdit} />
      <TaxList setTaxToEdit={setTaxToEdit} />
    </div>
  );
};

export default Taxes;