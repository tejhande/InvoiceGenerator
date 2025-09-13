
import React from 'react';
import { useAppContext } from '../context/AppContext';

const TaxList = ({ setTaxToEdit }) => {
  const { taxes, deleteTax } = useAppContext();

  return (
    <div className="p-4 border rounded">
      <h2 className="text-xl font-bold mb-2">Taxes</h2>
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left p-2">Name</th>
            <th className="text-left p-2">Percentage</th>
            <th className="text-left p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {taxes.map((tax) => (
            <tr key={tax.id} className="border-b">
              <td className="p-2">{tax.name}</td>
              <td className="p-2">{tax.percentage}%</td>
              <td className="p-2">
                <button
                  onClick={() => setTaxToEdit(tax)}
                  className="p-1 bg-yellow-500 text-white rounded mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteTax(tax.id)}
                  className="p-1 bg-red-500 text-white rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TaxList;
