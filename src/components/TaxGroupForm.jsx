
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useAppContext } from '../context/AppContext';

const TaxGroupForm = ({ taxGroupToEdit, setTaxGroupToEdit }) => {
  const { register, handleSubmit, reset, setValue } = useForm();
  const { taxes, addTaxGroup, updateTaxGroup } = useAppContext();

  useEffect(() => {
    if (taxGroupToEdit) {
      setValue('name', taxGroupToEdit.name);
      setValue('taxes', taxGroupToEdit.taxes.map(t => t.id));
    }
  }, [taxGroupToEdit, setValue]);

  const onSubmit = (data) => {
    const selectedTaxes = data.taxes.map(taxId => taxes.find(t => t.id === taxId));
    const taxGroupData = { ...data, taxes: selectedTaxes };

    if (taxGroupToEdit) {
      updateTaxGroup({ ...taxGroupToEdit, ...taxGroupData });
      setTaxGroupToEdit(null);
    } else {
      addTaxGroup(taxGroupData);
    }
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mb-4 p-4 border rounded">
      <h2 className="text-xl font-bold mb-2">{taxGroupToEdit ? 'Edit Tax Group' : 'Add Tax Group'}</h2>
      <div className="flex flex-col space-y-4">
        <input
          {...register('name', { required: true })}
          placeholder="Tax Group Name"
          className="p-2 border rounded w-full"
        />
        <div>
          <label className="block mb-2">Select Taxes</label>
          <select
            multiple
            {...register('taxes', { required: true })}
            className="p-2 border rounded w-full h-32"
          >
            {taxes.map(tax => (
              <option key={tax.id} value={tax.id}>
                {tax.name} ({tax.percentage}%)
              </option>
            ))}
          </select>
        </div>
        <div className="flex space-x-4">
            <button type="submit" className="p-2 bg-blue-500 text-white rounded">
            {taxGroupToEdit ? 'Update' : 'Add'}
            </button>
            {taxGroupToEdit && (
            <button
                type="button"
                onClick={() => setTaxGroupToEdit(null)}
                className="p-2 bg-gray-500 text-white rounded"
            >
                Cancel
            </button>
            )}
        </div>
      </div>
    </form>
  );
};

export default TaxGroupForm;
