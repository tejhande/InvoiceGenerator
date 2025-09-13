import React, { useState } from 'react';
import ProductForm from '../components/ProductForm';
import ProductList from '../components/ProductList';

const Products = () => {
  const [productToEdit, setProductToEdit] = useState(null);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Product Management</h1>
      <ProductForm productToEdit={productToEdit} setProductToEdit={setProductToEdit} />
      <ProductList setProductToEdit={setProductToEdit} />
    </div>
  );
};

export default Products;