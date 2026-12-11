# Mini Tax Automation Assistant

A single-page tax deduction calculator built as part of a technical assessment. It compares the standard deduction with itemized deductions for the 2024 tax year.

## Technology Stack

- **Next.js** – React framework for the web application.
- **React** – Building the user interface.
- **TypeScript** – Type safety and maintainable code.
- **Tailwind CSS** – Styling and responsive design.
- **Git and GitHub** – Version control and source code hosting.

## Setup

**Requirements**
- Node.js
- npm

**Installation**

```bash
git clone https://github.com/Susanwanjiruu/mini-tax-assistant.git
cd mini-tax-assistant
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Assumptions

- The calculator supports the 2024 tax year only.
- Filing status is Married Filing Jointly.
- The standard deduction is $29,200.
- The combined State and Local Tax (SALT) deduction is capped at $10,000.
- Medical expenses are deductible only to the extent that they exceed 7.5% of AGI.
- All listed expenses are assumed to be eligible for deduction.
- The calculator compares the standard deduction with the total itemized deduction and recommends the higher amount.
- Blank optional expense fields are treated as zero. AGI is required.
- Only synthetic data is used. No real taxpayer information is collected or stored.

## AI Usage

AI tools were used as development assistants to help with planning, understanding requirements, and troubleshooting. All generated suggestions and code are reviewed and tested before use.

## Live Application

[Mini Tax Assistant](https://mini-tax-assistant.vercel.app/)