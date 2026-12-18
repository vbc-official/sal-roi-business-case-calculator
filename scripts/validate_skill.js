#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
