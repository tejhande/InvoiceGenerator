
export const calculateTax = (price, taxGroup) => {
  if (!taxGroup) {
    return { totalTax: 0, taxes: [] };
  }

  let totalTax = 0;
  const appliedTaxes = taxGroup.taxes.map(tax => {
    const taxAmount = (price * tax.percentage) / 100;
    totalTax += taxAmount;
    return { ...tax, taxAmount };
  });

  return { totalTax, taxes: appliedTaxes };
};
