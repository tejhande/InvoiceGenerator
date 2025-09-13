
import React from 'react';
import { useAppContext } from '../context/AppContext';

const ProductList = ({ setProductToEdit }) => {
  const { products, deleteProduct } = useAppContext();

  return (
    <div className="p-4 border rounded">
      <h2 className="text-xl font-bold mb-2">Products</h2>
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left p-2">Name</th>
            <th className="text-left p-2">Price</th>
            <th className="text-left p-2">Tax Group</th>
            <th className="text-left p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="border-b">
              <td className="p-2">{product.name}</td>
              <td className="p-2">{product.price}</td>
              <td className="p-2">{product.taxGroup?.name}</td>
              <td className="p-2">
                <button
                  onClick={() => setProductToEdit(product)}
                  className="p-1 bg-yellow-500 text-white rounded mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteProduct(product.id)}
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

export default ProductList;
