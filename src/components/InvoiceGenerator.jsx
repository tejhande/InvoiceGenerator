
import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { calculateTax } from '../utils/taxCalculator';

const InvoiceGenerator = () => {
  const { products } = useAppContext();
  const [selectedProducts, setSelectedProducts] = useState([]);

  const handleProductSelect = (productId) => {
    const product = products.find(p => p.id === productId);
    if (product) {
        const isSelected = selectedProducts.some(p => p.id === productId);
        if (isSelected) {
            setSelectedProducts(selectedProducts.filter(p => p.id !== productId));
        } else {
            setSelectedProducts([...selectedProducts, product]);
        }
    }
  };

  const invoiceDetails = useMemo(() => {
    let subtotal = 0;
    let totalTax = 0;

    const items = selectedProducts.map(product => {
      const { totalTax: itemTax, taxes: appliedTaxes } = calculateTax(product.price, product.taxGroup);
      subtotal += product.price;
      totalTax += itemTax;
      return { ...product, itemTax, appliedTaxes };
    });

    const grandTotal = subtotal + totalTax;

    return { items, subtotal, totalTax, grandTotal };
  }, [selectedProducts]);

  const handleGenerateInvoice = () => {
    console.log(invoiceDetails);
    window.print();
  };

  return (
    <div className="p-4 border rounded">
      <h2 className="text-xl font-bold mb-2">Invoice Generator</h2>
      
      <div className="mb-4">
        <h3 className="text-lg font-bold mb-2">Select Products</h3>
        <div className="flex flex-wrap gap-2">
          {products.map(product => (
            <div key={product.id} className="flex items-center">
              <input
                type="checkbox"
                id={`product-${product.id}`}
                checked={selectedProducts.some(p => p.id === product.id)}
                onChange={() => handleProductSelect(product.id)}
                className="mr-2"
              />
              <label htmlFor={`product-${product.id}`}>{product.name}</label>
            </div>
          ))}
        </div>
      </div>

      {selectedProducts.length > 0 && (
        <div>
          <h3 className="text-lg font-bold mb-2">Invoice</h3>
          <div className="border p-4 whitespace-pre-wrap font-mono">
            <div className="flex justify-between font-bold">
                <span>Product</span>
                <span>Price</span>
                <span>Tax</span>
            </div>
            <hr className="my-2"/>
            {invoiceDetails.items.map(item => (
              <div key={item.id} className="flex justify-between">
                <span>{item.name}</span>
                <span>{item.price.toFixed(2)}</span>
                <span>{item.itemTax.toFixed(2)}</span>
              </div>
            ))}
            <hr className="my-2"/>
            <div className="flex justify-end space-x-4">
                <span>Total Tax:</span>
                <span>{invoiceDetails.totalTax.toFixed(2)}</span>
            </div>
            <div className="flex justify-end space-x-4">
                <span>Subtotal:</span>
                <span>{invoiceDetails.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-end space-x-4 font-bold">
                <span>Grand Total:</span>
                <span>{invoiceDetails.grandTotal.toFixed(2)}</span>
            </div>
          </div>
          <button 
            onClick={handleGenerateInvoice} 
            className="mt-4 p-2 bg-green-500 text-white rounded"
          >
            Generate Invoice
          </button>
        </div>
      )}
    </div>
  );
};

export default InvoiceGenerator;
