
import type { DeductionInputs } from "./tax-calculations";

export type DeductionFormValues = {
  agi: string;
  mortgageInterest: string;
  propertyTaxes: string;
  stateIncomeTaxes: string;
  charitableDonations: string;
  medicalExpenses: string;
};

export type ValidationErrors = {
  agi?: string;
  mortgageInterest?: string;
  propertyTaxes?: string;
  stateIncomeTaxes?: string;
  charitableDonations?: string;
  medicalExpenses?: string;
};

export function validateDeductionInputs(
  values: DeductionFormValues
):
  | { success: true; data: DeductionInputs }
  | { success: false; errors: ValidationErrors } {
  const errors: ValidationErrors = {};
  const result: Partial<DeductionInputs> = {};

  // AGI is required
  const agi = values.agi.trim();

  if (!agi) {
    errors.agi = "AGI is required";
  } else {
    const agiValue = Number(agi);

    if (!Number.isFinite(agiValue)) {
      errors.agi = "Must be a valid number";
    } else if (agiValue < 0) {
      errors.agi = "Cannot be negative";
    } else {
      result.agi = agiValue;
    }
  }

  // Optional expense fields
  const optionalFields = [
    "mortgageInterest",
    "propertyTaxes",
    "stateIncomeTaxes",
    "charitableDonations",
    "medicalExpenses",
  ] as const;

  for (const field of optionalFields) {
    const value = values[field].trim();

    // Treat blank optional fields as zero
    if (!value) {
      result[field] = 0;
      continue;
    }

    const numericValue = Number(value);

    if (!Number.isFinite(numericValue)) {
      errors[field] = "Must be a valid number";
    } else if (numericValue < 0) {
      errors[field] = "Cannot be negative";
    } else {
      result[field] = numericValue;
    }
  }

  // Return validation errors if any exist
  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      errors,
    };
  }

  return {
    success: true,
    data: result as DeductionInputs,
  };
}
