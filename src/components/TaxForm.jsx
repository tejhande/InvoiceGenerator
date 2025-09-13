
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useAppContext } from '../context/AppContext';

const TaxForm = ({ taxToEdit, setTaxToEdit }) => {
  const { register, handleSubmit, reset, setValue } = useForm();
  const { addTax, updateTax } = useAppContext();

  useEffect(() => {
    if (taxToEdit) {
      setValue('name', taxToEdit.name);
      setValue('percentage', taxToEdit.percentage);
    } else {
      reset();
    }
  }, [taxToEdit, setValue, reset]);

  const onSubmit = (data) => {
    if (taxToEdit) {
      updateTax({ ...taxToEdit, ...data });
      setTaxToEdit(null);
    } else {
      addTax(data);
    }
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mb-4 p-4 border rounded">
      <h2 className="text-xl font-bold mb-2">{taxToEdit ? 'Edit Tax' : 'Add Tax'}</h2>
      <div className="flex space-x-4">
        <input
          {...register('name', { required: true })}
          placeholder="Tax Name"
          className="p-2 border rounded w-full"
        />
        <input
          {...register('percentage', { required: true, valueAsNumber: true })}
          type="number"
          placeholder="Percentage"
          className="p-2 border rounded w-full"
        />
        <button type="submit" className="p-2 bg-blue-500 text-white rounded">
          {taxToEdit ? 'Update' : 'Add'}
        </button>
        {taxToEdit && (
          <button
            type="button"
            onClick={() => setTaxToEdit(null)}
            className="p-2 bg-gray-500 text-white rounded"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default TaxForm;
