
import React from 'react';
import { useAppContext } from '../context/AppContext';

const TaxGroupList = ({ setTaxGroupToEdit }) => {
  const { taxGroups, deleteTaxGroup } = useAppContext();

  return (
    <div className="p-4 border rounded">
      <h2 className="text-xl font-bold mb-2">Tax Groups</h2>
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left p-2">Group Name</th>
            <th className="text-left p-2">Included Taxes</th>
            <th className="text-left p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {taxGroups.map((group) => (
            <tr key={group.id} className="border-b">
              <td className="p-2">{group.name}</td>
              <td className="p-2">
                {group.taxes.map(tax => (
                  <span key={tax.id} className="bg-gray-200 text-gray-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full">
                    {tax.name} ({tax.percentage}%)
                  </span>
                ))}
              </td>
              <td className="p-2">
                <button
                  onClick={() => setTaxGroupToEdit(group)}
                  className="p-1 bg-yellow-500 text-white rounded mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteTaxGroup(group.id)}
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

export default TaxGroupList;
