'use client';

import { useMemo } from 'react';

export const useFinancialCalc = (
  customers: number,
  price: number,
  cac: number,
  fixedCosts: number
) => {
  return useMemo(() => {
    const revenue = customers * price;
    const variableCosts = customers * cac;
    const totalCosts = fixedCosts + variableCosts;

    const contributionMarginPerUnit = price - cac;
    const bepUnits =
      contributionMarginPerUnit > 0
        ? Math.ceil(fixedCosts / contributionMarginPerUnit)
        : Infinity;
    const bepRevenue = bepUnits * price;

    // Assuming LTV is 3x the initial price for simplicity, as there's no retention data.
    const ltv = price * 3;
    const ltvToCacRatio = cac > 0 ? ltv / cac : Infinity;

    const bepChartData = Array.from({ length: 11 }, (_, i) => {
      const scale = (i / 10) * 2; // Show up to 2x current customer count
      const numCustomers = Math.floor((bepUnits > 0 && isFinite(bepUnits) ? bepUnits : customers) * scale) || Math.floor(customers * scale);

      return {
        customers: numCustomers,
        '매출': numCustomers * price,
        '총 비용': fixedCosts + numCustomers * cac,
      };
    }).sort((a,b) => a.customers - b.customers);

    const unitEconomicsData = [
      { name: 'LTV (고객생애가치)', value: ltv },
      { name: 'CAC (고객획득비용)', value: cac },
    ];

    return {
      revenue,
      totalCosts,
      bepUnits,
      bepRevenue,
      ltv,
      ltvToCacRatio,
      bepChartData,
      unitEconomicsData,
    };
  }, [customers, price, cac, fixedCosts]);
};
