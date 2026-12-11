
import test from "node:test";
import assert from "node:assert/strict";
import { validateDeductionInputs } from "../src/lib/validation.ts";

test("accepts valid deduction inputs", () => {
  const result = validateDeductionInputs({
    agi: "95000",
    mortgageInterest: "9500",
    propertyTaxes: "5200",
    stateIncomeTaxes: "4800",
    charitableDonations: "3200",
    medicalExpenses: "8000",
  });

  assert.equal(result.success, true);

  if (result.success) {
    assert.equal(result.data.agi, 95000);
    assert.equal(result.data.mortgageInterest, 9500);
  }
});

test("treats blank optional fields as zero", () => {
  const result = validateDeductionInputs({
    agi: "95000",
    mortgageInterest: "",
    propertyTaxes: "",
    stateIncomeTaxes: "",
    charitableDonations: "",
    medicalExpenses: "",
  });

  assert.equal(result.success, true);

  if (result.success) {
    assert.equal(result.data.mortgageInterest, 0);
    assert.equal(result.data.medicalExpenses, 0);
  }
});

test("rejects missing AGI", () => {
  const result = validateDeductionInputs({
    agi: "",
    mortgageInterest: "9500",
    propertyTaxes: "",
    stateIncomeTaxes: "",
    charitableDonations: "",
    medicalExpenses: "",
  });

  assert.equal(result.success, false);

  if (!result.success) {
    assert.equal(result.errors.agi, "AGI is required");
  }
});

test("rejects negative expenses", () => {
  const result = validateDeductionInputs({
    agi: "95000",
    mortgageInterest: "-500",
    propertyTaxes: "",
    stateIncomeTaxes: "",
    charitableDonations: "",
    medicalExpenses: "",
  });

  assert.equal(result.success, false);

  if (!result.success) {
    assert.equal(
      result.errors.mortgageInterest,
      "Cannot be negative"
    );
  }
});

test("rejects invalid numeric values", () => {
  const result = validateDeductionInputs({
    agi: "95000",
    mortgageInterest: "250abc",
    propertyTaxes: "",
    stateIncomeTaxes: "",
    charitableDonations: "",
    medicalExpenses: "",
  });

  assert.equal(result.success, false);

  if (!result.success) {
    assert.equal(
      result.errors.mortgageInterest,
      "Must be a valid number"
    );
  }
});
