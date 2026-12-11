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

## AI Usage and Development Process

AI tools were used throughout the development of this project as assistants for planning, understanding requirements, coding guidance, debugging, and reviewing implementation decisions.

### Tools Used

- **ChatGPT (GPT-6):** Used as a development guide to break down the assessment requirements, understand tax calculation rules, discuss implementation approaches, review code, explain errors, and identify potential edge cases.
- **Continue for VS Code with OpenRouter (DeepSeek Chat – `deepseek/deepseek-chat`):** Configured as an additional coding assistant within VS Code to provide coding suggestions and assist with development tasks.

### Development Setup

I initialized the project using Next.js with TypeScript, Tailwind CSS, and the App Router. I also configured Git for version control, connected the project to GitHub, and set up the Continue extension in VS Code with OpenRouter to use DeepSeek Chat.

The development process was divided into smaller tasks rather than relying on one large prompt to generate the entire application.

### Prompting Approach

I used an iterative prompting approach, focusing on one part of the application at a time. I provided context about the task, shared relevant code or error messages, and asked follow-up questions to understand the suggestions before applying them.

My prompting approach included:

- **Understanding requirements:** Asking AI to explain the assessment requirements and break them into smaller implementation tasks.
- **Understanding code:** Requesting explanations of functions, calculations, validation rules, and how different parts of the application work.
- **Implementation guidance:** Asking for suggestions on how to structure the application and implement individual features.
- **Debugging:** Sharing error messages and terminal outputs to understand problems and identify possible solutions.
- **Code review:** Asking for feedback on implementation decisions, edge cases, and whether the code met the assessment requirements.
- **Testing:** Discussing test scenarios to check whether the calculation and validation logic produced the expected results.

Examples of prompts used:

- "Break down the assessment requirements into smaller implementation tasks."
- "Explain how to calculate deductible medical expenses using the 7.5% AGI threshold."
- "Review this validation function and identify any missing edge cases."
- "Explain what this error means and how I can fix it without changing unrelated parts of the application."

I also asked follow-up questions whenever a suggestion was unclear or did not match the assessment requirements.

### My Own Contribution

I was actively involved in the development process and did not rely on AI to generate the entire application.

My contributions included:

- Setting up the Next.js project using TypeScript, Tailwind CSS, and the App Router.
- Defining the application scope based on the assessment requirements, including the supported tax year, filing status, deduction categories, and calculation rules.
- Making decisions about how the calculator should behave when fields are blank, values are invalid, or deductions are equal.
- Creating and editing project files and integrating the implementation into the application.
- Reviewing AI suggestions and deciding which changes were appropriate for the project.
- Running the application locally and checking the interface.
- Writing and running tests for the calculation and validation logic.
- Running ESLint, TypeScript checks, unit tests, and the production build to verify the implementation.
- Testing the calculator against the assessment's sample figures and other scenarios.
- Managing the Git workflow, documenting the project, and deploying the application to Vercel.

### Verification of AI-Generated Suggestions

AI-generated suggestions were treated as recommendations rather than automatically accepted solutions. I reviewed the proposed logic, checked it against the assessment rules, and tested the implementation.

The project was verified using ESLint, TypeScript checks, unit tests, and a production build. All 10 unit tests passed.

The final application does not depend on an external AI API. AI tools were used during development, not as part of the application's tax calculation process.

## Live Application

[Mini Tax Assistant](https://mini-tax-assistant.vercel.app/)