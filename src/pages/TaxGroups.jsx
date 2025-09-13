import React, { useState } from 'react';
import TaxGroupForm from '../components/TaxGroupForm';
import TaxGroupList from '../components/TaxGroupList';

const TaxGroups = () => {
  const [taxGroupToEdit, setTaxGroupToEdit] = useState(null);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Tax Group Management</h1>
      <TaxGroupForm taxGroupToEdit={taxGroupToEdit} setTaxGroupToEdit={setTaxGroupToEdit} />
      <TaxGroupList setTaxGroupToEdit={setTaxGroupToEdit} />
    </div>
  );
};

export default TaxGroups;