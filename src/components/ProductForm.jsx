
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useAppContext } from '../context/AppContext';

const ProductForm = ({ productToEdit, setProductToEdit }) => {
  const { register, handleSubmit, reset, setValue } = useForm();
  const { taxGroups, addProduct, updateProduct } = useAppContext();

  useEffect(() => {
    if (productToEdit) {
      setValue('name', productToEdit.name);
      setValue('price', productToEdit.price);
      setValue('taxGroupId', productToEdit.taxGroup?.id);
    }
  }, [productToEdit, setValue]);

  const onSubmit = (data) => {
    const taxGroup = taxGroups.find(tg => tg.id === data.taxGroupId);
    const productData = { ...data, taxGroup };

    if (productToEdit) {
      updateProduct({ ...productToEdit, ...productData });
      setProductToEdit(null);
    } else {
      addProduct(productData);
    }
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mb-4 p-4 border rounded">
      <h2 className="text-xl font-bold mb-2">{productToEdit ? 'Edit Product' : 'Add Product'}</h2>
      <div className="flex flex-col space-y-4">
        <input
          {...register('name', { required: true })}
          placeholder="Product Name"
          className="p-2 border rounded w-full"
        />
        <input
          {...register('price', { required: true, valueAsNumber: true })}
          type="number"
          placeholder="Price"
          className="p-2 border rounded w-full"
        />
        <select {...register('taxGroupId')} className="p-2 border rounded w-full">
          <option value="">No Tax Group</option>
          {taxGroups.map(tg => (
            <option key={tg.id} value={tg.id}>
              {tg.name}
            </option>
          ))}
        </select>
        <div className="flex space-x-4">
            <button type="submit" className="p-2 bg-blue-500 text-white rounded">
            {productToEdit ? 'Update' : 'Add'}
            </button>
            {productToEdit && (
            <button
                type="button"
                onClick={() => setProductToEdit(null)}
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

export default ProductForm;
