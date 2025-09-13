
import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

const AppProvider = ({ children }) => {
  const [taxes, setTaxes] = useState([]);
  const [taxGroups, setTaxGroups] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const storedTaxes = localStorage.getItem('taxes');
    if (storedTaxes) {
      setTaxes(JSON.parse(storedTaxes));
    }
    const storedTaxGroups = localStorage.getItem('taxGroups');
    if (storedTaxGroups) {
      setTaxGroups(JSON.parse(storedTaxGroups));
    }
    const storedProducts = localStorage.getItem('products');
    if (storedProducts) {
      setProducts(JSON.parse(storedProducts));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('taxes', JSON.stringify(taxes));
  }, [taxes]);

  useEffect(() => {
    localStorage.setItem('taxGroups', JSON.stringify(taxGroups));
  }, [taxGroups]);

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  const addTax = (tax) => {
    setTaxes([...taxes, { ...tax, id: uuidv4() }]);
  };

  const updateTax = (updatedTax) => {
    setTaxes(taxes.map((tax) => (tax.id === updatedTax.id ? updatedTax : tax)));
  };

  const deleteTax = (id) => {
    setTaxes(taxes.filter((tax) => tax.id !== id));
  };

  const addTaxGroup = (taxGroup) => {
    setTaxGroups([...taxGroups, { ...taxGroup, id: uuidv4() }]);
  };

  const updateTaxGroup = (updatedTaxGroup) => {
    setTaxGroups(
      taxGroups.map((taxGroup) =>
        taxGroup.id === updatedTaxGroup.id ? updatedTaxGroup : taxGroup
      )
    );
  };

  const deleteTaxGroup = (id) => {
    setTaxGroups(taxGroups.filter((taxGroup) => taxGroup.id !== id));
  };

  const addProduct = (product) => {
    setProducts([...products, { ...product, id: uuidv4() }]);
  };

  const updateProduct = (updatedProduct) => {
    setProducts(
      products.map((product) =>
        product.id === updatedProduct.id ? updatedProduct : product
      )
    );
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  const value = {
    taxes,
    addTax,
    updateTax,
    deleteTax,
    taxGroups,
    addTaxGroup,
    updateTaxGroup,
    deleteTaxGroup,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppProvider;
