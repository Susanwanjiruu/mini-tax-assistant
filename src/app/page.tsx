
"use client";

import { useState, type FormEvent } from "react";
import {
  calculateDeductions,
  type DeductionBreakdown,
} from "@/lib/tax-calculations";
import {
  validateDeductionInputs,
  type DeductionFormValues,
} from "@/lib/validation";

const emptyValues: DeductionFormValues = {
  agi: "",
  mortgageInterest: "",
  propertyTaxes: "",
  stateIncomeTaxes: "",
  charitableDonations: "",
  medicalExpenses: "",
};

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(amount);
}

type CurrencyFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  hint?: string;
  required?: boolean;
};

function CurrencyField({
  id,
  label,
  value,
  onChange,
  error,
  hint,
  required = false,
}: CurrencyFieldProps) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-[#49345F]"
      >
        {label}
        {required && <span className="ml-1 text-[#C46A9B]">*</span>}
      </label>

      <div
        className={`flex h-12 items-center rounded-xl border bg-white px-3 transition-all duration-200 ${
          error
            ? "border-red-400 ring-2 ring-red-100"
            : "border-[#E9E1F0] hover:border-[#C7B3DC] focus-within:border-[#7952A3] focus-within:ring-4 focus-within:ring-[#7952A3]/10"
        }`}
      >
        <span className="text-sm font-medium text-[#9A85AE]">$</span>
        <input
          id={id}
          type="number"
          min="0"
          step="0.01"
          inputMode="decimal"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="0.00"
          className="h-full w-full border-0 bg-transparent px-2 text-sm text-[#38254C] outline-none placeholder:text-[#C3B6CE]"
          aria-invalid={Boolean(error)}
        />
      </div>

      {hint && <p className="mt-1.5 text-xs text-[#8B789E]">{hint}</p>}
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </div>
  );
}

function ResultCard({
  title,
  amount,
  highlighted = false,
}: {
  title: string;
  amount: number;
  highlighted?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-5 transition-colors ${
        highlighted
          ? "border-[#7952A3] bg-[#F3EDF9]"
          : "border-[#EAE2F0] bg-white"
      }`}
    >
      <p className="text-sm font-medium text-[#766285]">{title}</p>
      <p className="mt-3 text-2xl font-bold tracking-tight text-[#38254C]">
        {formatCurrency(amount)}
      </p>
    </div>
  );
}

function DeductionDetails({
  result,
}: {
  result: DeductionBreakdown;
}) {
  const saltBeforeCap = result.propertyTaxes + result.stateIncomeTaxes;

  return (
    <div className="mt-6 rounded-2xl border border-[#EAE2F0] bg-white p-5">
      <h3 className="font-semibold text-[#38254C]">
        Itemized deduction breakdown
      </h3>

      <div className="mt-5 space-y-4 text-sm">
        <div className="flex justify-between gap-4">
          <span className="text-[#766285]">Mortgage interest</span>
          <span className="font-medium text-[#49345F]">
            {formatCurrency(result.mortgageInterest)}
          </span>
        </div>

        <div className="flex justify-between gap-4">
          <span className="text-[#766285]">Property taxes + state income taxes</span>
          <span className="font-medium text-[#49345F]">
            {formatCurrency(saltBeforeCap)}
          </span>
        </div>

        <div className="flex justify-between gap-4">
          <span className="text-[#766285]">SALT deduction after $10,000 cap</span>
          <span className="font-medium text-[#49345F]">
            {formatCurrency(result.saltDeduction)}
          </span>
        </div>

        <div className="flex justify-between gap-4">
          <span className="text-[#766285]">Charitable donations</span>
          <span className="font-medium text-[#49345F]">
            {formatCurrency(result.charitableDonations)}
          </span>
        </div>

        <div className="flex justify-between gap-4">
          <span className="text-[#766285]">Deductible medical expenses</span>
          <span className="font-medium text-[#49345F]">
            {formatCurrency(result.deductibleMedicalExpenses)}
          </span>
        </div>

        <div className="border-t border-[#EAE2F0] pt-4">
          <div className="flex justify-between gap-4 font-bold">
            <span className="text-[#38254C]">Total itemized deductions</span>
            <span className="text-[#68438D]">
              {formatCurrency(result.itemizedDeduction)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [values, setValues] = useState<DeductionFormValues>(emptyValues);
  const [submitted, setSubmitted] = useState(false);

  const validation = validateDeductionInputs(values);
  const errors = validation.success ? undefined : validation.errors;

  const result =
    submitted && validation.success
      ? calculateDeductions(validation.data)
      : null;

  function updateField(field: keyof DeductionFormValues, value: string) {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  function handleReset() {
    setValues(emptyValues);
    setSubmitted(false);
  }

  return (
    <main className="min-h-screen bg-[#F7F4FA] px-4 py-8 sm:px-6 lg:py-12">
      <div className="mx-auto max-w-6xl">
        <header className="mb-9">
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#EDE5F5] px-3 py-1.5 text-xs font-semibold tracking-wide text-[#68438D]">
              TAX YEAR 2024
            </span>
            <span className="rounded-full bg-[#F8EAF1] px-3 py-1.5 text-xs font-semibold tracking-wide text-[#A7527D]">
              MARRIED FILING JOINTLY
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-[#38254C] sm:text-4xl">
            Tax Deduction Calculator
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#81718F] sm:text-base">
            Compare the standard deduction with your itemized deductions
            and see which option gives you the larger deduction.
          </p>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <section className="rounded-2xl border border-[#EAE2F0] bg-white p-5 shadow-[0_4px_24px_rgba(65,38,86,0.04)] sm:p-7">
            <div className="mb-7">
              <h2 className="text-xl font-bold text-[#38254C]">
                Enter your information
              </h2>
              <p className="mt-1.5 text-sm text-[#8B789E]">
                Enter amounts in US dollars. Do not include dollar signs or commas.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="space-y-7">
                <div className="rounded-xl bg-[#F7F3FA] p-4 sm:p-5">
                  <h3 className="mb-4 text-sm font-semibold text-[#68438D]">
                    Income
                  </h3>

                  <CurrencyField
                    id="agi"
                    label="Adjusted Gross Income (AGI)"
                    value={values.agi}
                    onChange={(value) => updateField("agi", value)}
                    error={submitted ? errors?.agi : undefined}
                    hint="Your income after adjustments."
                    required
                  />
                </div>

                <div>
                  <h3 className="mb-4 text-sm font-semibold text-[#68438D]">
                    Itemized expenses
                  </h3>

                  <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
                    <CurrencyField
                      id="mortgageInterest"
                      label="Mortgage interest"
                      value={values.mortgageInterest}
                      onChange={(value) =>
                        updateField("mortgageInterest", value)
                      }
                      error={submitted ? errors?.mortgageInterest : undefined}
                    />

                    <CurrencyField
                      id="propertyTaxes"
                      label="Property taxes"
                      value={values.propertyTaxes}
                      onChange={(value) =>
                        updateField("propertyTaxes", value)
                      }
                      error={submitted ? errors?.propertyTaxes : undefined}
                    />

                    <CurrencyField
                      id="stateIncomeTaxes"
                      label="State income taxes"
                      value={values.stateIncomeTaxes}
                      onChange={(value) =>
                        updateField("stateIncomeTaxes", value)
                      }
                      error={submitted ? errors?.stateIncomeTaxes : undefined}
                    />

                    <CurrencyField
                      id="charitableDonations"
                      label="Charitable donations"
                      value={values.charitableDonations}
                      onChange={(value) =>
                        updateField("charitableDonations", value)
                      }
                      error={
                        submitted ? errors?.charitableDonations : undefined
                      }
                    />

                    <div className="sm:col-span-2">
                      <CurrencyField
                        id="medicalExpenses"
                        label="Medical expenses"
                        value={values.medicalExpenses}
                        onChange={(value) =>
                          updateField("medicalExpenses", value)
                        }
                        error={submitted ? errors?.medicalExpenses : undefined}
                        hint="Only the amount above 7.5% of AGI is deductible."
                      />
                    </div>
                  </div>
                </div>
              </div>

              {submitted && !validation.success && (
                <p
                  role="alert"
                  className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                >
                  Please correct the highlighted fields before calculating.
                </p>
              )}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-[#68438D] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#543475] focus:outline-none focus:ring-4 focus:ring-[#68438D]/20"
                >
                  Calculate deductions
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-xl border border-[#EAE2F0] bg-white px-5 py-3.5 text-sm font-semibold text-[#68438D] transition hover:bg-[#F7F3FA] focus:outline-none focus:ring-4 focus:ring-[#68438D]/10"
                >
                  Reset
                </button>
              </div>
            </form>
          </section>

          <section className="rounded-2xl border border-[#EAE2F0] bg-white p-5 shadow-[0_4px_24px_rgba(65,38,86,0.04)] sm:p-7">
            <div className="mb-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B05D8A]">
                Your results
              </p>
              <h2 className="mt-1.5 text-xl font-bold text-[#38254C]">
                Deduction comparison
              </h2>
              <p className="mt-1.5 text-sm text-[#8B789E]">
                See how the two deduction options compare.
              </p>
            </div>

            {result ? (
              <>
                <div className="grid gap-3 sm:grid-cols-2">
                  <ResultCard
                    title="Standard deduction"
                    amount={result.standardDeduction}
                    highlighted={result.recommendedDeduction === "standard"}
                  />

                  <ResultCard
                    title="Itemized deduction"
                    amount={result.itemizedDeduction}
                    highlighted={result.recommendedDeduction === "itemized"}
                  />
                </div>

                <div className="mt-5 rounded-2xl bg-[#68438D] p-5 text-white">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#E9DDF2]">
                    Recommendation
                  </p>

                  <h3 className="mt-2 text-lg font-bold">
                    {result.difference === 0
                      ? "Both options give the same deduction"
                      : `The ${result.recommendedDeduction} deduction is higher`}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#F0E8F5]">
                    {result.difference === 0
                      ? "Both options provide the same deduction amount."
                      : `The ${result.recommendedDeduction} deduction is higher by ${formatCurrency(result.difference)}. It gives you a larger deduction than the other option.`}
                  </p>
                  <p className="mt-3 text-xs text-[#D9C8E7]">
                    This difference is between deduction amounts, not tax saved.
                  </p>
                </div>

                <DeductionDetails result={result} />

                <div className="mt-4 rounded-xl bg-[#F8F1F6] p-4 text-xs leading-5 text-[#80627A]">
                  Medical deduction is calculated using the amount of medical
                  expenses above 7.5% of AGI. State and local taxes are limited
                  to $10,000 under the exercise rules.
                </div>
              </>
            ) : (
              <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-dashed border-[#DCCDE8] bg-[#FAF8FC] px-6 text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EDE5F5] text-2xl font-semibold text-[#68438D]">
                  $
                </div>

                <h3 className="font-semibold text-[#49345F]">
                  Your results will appear here
                </h3>

                <p className="mt-2 max-w-xs text-sm leading-6 text-[#9585A2]">
                  Enter your income and expenses, then select Calculate
                  deductions to see your comparison and recommendation.
                </p>
              </div>
            )}
          </section>
        </div>

        <footer className="mt-8 text-center text-xs leading-5 text-[#A092AC]">
          Mini Tax Assistant · Based on the supplied 2024 assessment rules.
          <br />
          This calculator is for educational purposes and is not tax advice.
        </footer>
      </div>
    </main>
  );
}
