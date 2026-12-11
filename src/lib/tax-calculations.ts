
export interface DeductionInputs {
  agi: number;
  mortgageInterest: number;
  propertyTaxes: number;
  stateIncomeTaxes: number;
  charitableDonations: number;
  medicalExpenses: number;
}

export interface DeductionBreakdown {
  // Deduction totals
  standardDeduction: number;
  itemizedDeduction: number;
  recommendedDeduction: "standard" | "itemized";
  difference: number;

  // Individual deduction breakdown
  mortgageInterest: number;
  propertyTaxes: number;
  stateIncomeTaxes: number;
  saltDeduction: number;
  charitableDonations: number;
  deductibleMedicalExpenses: number;
}

export function calculateDeductions(
  inputs: DeductionInputs
): DeductionBreakdown {
  const STANDARD_DEDUCTION = 29200;
  const SALT_CAP = 10000;
  const MEDICAL_THRESHOLD = 0.075;

  // Calculate capped SALT deduction
  const saltDeduction = Math.min(
    inputs.propertyTaxes + inputs.stateIncomeTaxes,
    SALT_CAP
  );

  // Calculate deductible medical expenses
  const deductibleMedicalExpenses = Math.max(
    0,
    inputs.medicalExpenses - inputs.agi * MEDICAL_THRESHOLD
  );

  // Calculate total itemized deductions
  const itemizedDeduction =
    inputs.mortgageInterest +
    saltDeduction +
    inputs.charitableDonations +
    deductibleMedicalExpenses;

  // Compare standard and itemized deductions
  const recommendedDeduction =
    itemizedDeduction > STANDARD_DEDUCTION
      ? "itemized"
      : "standard";

  const difference = Math.abs(
    itemizedDeduction - STANDARD_DEDUCTION
  );

  return {
    standardDeduction: STANDARD_DEDUCTION,
    itemizedDeduction,
    recommendedDeduction,
    difference,
    mortgageInterest: inputs.mortgageInterest,
    propertyTaxes: inputs.propertyTaxes,
    stateIncomeTaxes: inputs.stateIncomeTaxes,
    saltDeduction,
    charitableDonations: inputs.charitableDonations,
    deductibleMedicalExpenses,
  };
}
