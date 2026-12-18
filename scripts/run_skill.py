#!/usr/bin/env python3
"""Python runner and input validator for sal-roi-business-case-calculator."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
