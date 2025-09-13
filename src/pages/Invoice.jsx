import React from 'react';
import InvoiceGenerator from '../components/InvoiceGenerator';

const Invoice = () => {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Invoice</h1>
      <InvoiceGenerator />
    </div>
  );
};

export default Invoice;