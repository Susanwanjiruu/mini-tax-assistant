
import test from "node:test";
import assert from "node:assert/strict";
import { calculateDeductions } from "../src/lib/tax-calculations.ts";

test("calculates the assessment sample correctly", () => {
  const result = calculateDeductions({
    agi: 95000,
    mortgageInterest: 9500,
    propertyTaxes: 5200,
    stateIncomeTaxes: 4800,
    charitableDonations: 3200,
    medicalExpenses: 8000,
  });

  assert.equal(result.standardDeduction, 29200);
  assert.equal(result.saltDeduction, 10000);
  assert.equal(result.deductibleMedicalExpenses, 875);
  assert.equal(result.itemizedDeduction, 23575);
  assert.equal(result.recommendedDeduction, "standard");
  assert.equal(result.difference, 5625);
});

test("caps SALT deduction at $10,000", () => {
  const result = calculateDeductions({
    agi: 100000,
    mortgageInterest: 0,
    propertyTaxes: 8000,
    stateIncomeTaxes: 5000,
    charitableDonations: 0,
    medicalExpenses: 0,
  });

  assert.equal(result.saltDeduction, 10000);
});

test("returns zero deductible medical expenses below the threshold", () => {
  const result = calculateDeductions({
    agi: 100000,
    mortgageInterest: 0,
    propertyTaxes: 0,
    stateIncomeTaxes: 0,
    charitableDonations: 0,
    medicalExpenses: 5000,
  });

  assert.equal(result.deductibleMedicalExpenses, 0);
});

test("recommends itemized deductions when they are higher", () => {
  const result = calculateDeductions({
    agi: 100000,
    mortgageInterest: 25000,
    propertyTaxes: 5000,
    stateIncomeTaxes: 5000,
    charitableDonations: 5000,
    medicalExpenses: 0,
  });

  assert.equal(result.itemizedDeduction, 40000);
  assert.equal(result.recommendedDeduction, "itemized");
  assert.equal(result.difference, 10800);
});

test("recommends standard deductions when both amounts are equal", () => {
  const result = calculateDeductions({
    agi: 100000,
    mortgageInterest: 29200,
    propertyTaxes: 0,
    stateIncomeTaxes: 0,
    charitableDonations: 0,
    medicalExpenses: 0,
  });

  assert.equal(result.itemizedDeduction, 29200);
  assert.equal(result.recommendedDeduction, "standard");
  assert.equal(result.difference, 0);
});
