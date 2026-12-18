import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "355",
  "slug": "sal-roi-business-case-calculator",
  "title": "Co-Building Defensible Customer ROI Business Cases for Buyers",
  "description": "Partners with buyer champions to build conservative, CFO-defensible ROI business cases grounded in customer-supplied baselines, cost of inaction, and realistic payback timelines.",
  "category": "Sales, CRM & Customer Success",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Customer Baseline Metrics",
      "detail": "Current headcount hours, error rates, churn, conversion rates, or tool spend."
    },
    {
      "field": "Total Cost of Ownership (TCO)",
      "detail": "Annual license fee, implementation services, and internal customer admin hours."
    },
    {
      "field": "Conservative Lift Benchmarks",
      "detail": "Observed median customer improvements with confidence ranges and ramp-up lag."
    },
    {
      "field": "Buyer Financial Hurdle Rates",
      "detail": "Target payback period (months) or minimum ROI multiple required by finance."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Collect and Validate Customer Baseline Inputs",
      "actions": [
        "Gather current-state volume, labor cost, and leakage metrics directly from the Champion or finance contact.",
        "Mark any estimated figures clearly as assumptions to be verified before final executive sign-off."
      ]
    },
    {
      "stepTitle": "Model Conservative Value Drivers",
      "actions": [
        "Separate hard dollar savings (tool consolidation, headcount avoidance) from soft productivity gains.",
        "Apply a ramp-up curve (e.g., 0% value in Month 1, 50% in Month 2, 100% by Month 4) rather than instant Day 1 impact."
      ]
    },
    {
      "stepTitle": "Calculate TCO, Net Benefit, and Payback Period",
      "actions": [
        "Sum all vendor fees plus estimated internal implementation cost to establish full 12-month and 36-month TCO.",
        "Compute Net Present Value (or Net Benefit), ROI percentage, and Payback Month."
      ]
    },
    {
      "stepTitle": "Stress-Test with Sensitivity Scenarios",
      "actions": [
        "Present Conservative, Expected, and Upside scenarios so the buyer can defend the worst-case floor.",
        "Calculate the monthly Cost of Inaction to show what delaying by one quarter costs the business."
      ]
    },
    {
      "stepTitle": "Co-Present Executive Summary to Economic Buyer",
      "actions": [
        "Package the model into a 1-page executive brief with transparent formulas and source assumptions.",
        "Rehearse the walkthrough with the Champion before presenting to the Economic Buyer."
      ]
    }
  ],
  "rules": [
    "Net Benefit (12m) = (Hard Savings + Risk Reduction + Revenue Lift) - (Annual License + Implementation + Internal Cost).",
    "ROI (%) = (Net Benefit / Total Cost of Ownership) * 100.",
    "Payback Period (Months) = Total Initial + Annualized Cost / Average Monthly Net Benefit (accounting for ramp lag)."
  ],
  "pitfalls": [
    "Claiming 1,000%+ ROI using aggressive vendor benchmarks that finance teams immediately dismiss.",
    "Counting 'hours saved' as hard cash savings when no headcount reduction or redeployment is planned.",
    "Sending an uneditable spreadsheet without walking the Champion through the underlying logic."
  ],
  "checklist": [
    "Transparent ROI workbook with customer-verified baseline inputs and formula tabs.",
    "Sensitivity table showing Conservative, Expected, and Upside outcomes.",
    "1-page Executive Business Case summary ready for Economic Buyer review.",
    "Quantified Cost of Inaction statement tied to the target go-live date."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
