# Co-Building Defensible Customer ROI Business Cases for Buyers (Đồng xây dựng hồ sơ chứng minh ROI thuyết phục cấp lãnh đạo tài chính)

> **Category / Danh mục:** Sales, CRM & Customer Success | **Repository:** `vbc-official/sal-roi-business-case-calculator` | **License:** MIT

- **EN:** Partners with buyer champions to build conservative, CFO-defensible ROI business cases grounded in customer-supplied baselines, cost of inaction, and realistic payback timelines.
- **VI:** **Đồng xây dựng hồ sơ chứng minh ROI thuyết phục cấp lãnh đạo tài chính** - Phối hợp cùng người ủng hộ bên mua lập bài toán ROI thận trọng, thuyết phục được CFO dựa trên số liệu nền của khách hàng, chi phí cơ hội nếu không hành động và thời gian hoàn vốn thực tế.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Co-Building Defensible Customer ROI Business Cases for Buyers** (**Đồng xây dựng hồ sơ chứng minh ROI thuyết phục cấp lãnh đạo tài chính**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Justifying budget approval to an Economic Buyer, CFO, or procurement committee in mid-market and enterprise deals.
- Overcoming 'do nothing' inertia when a prospect agrees the product is useful but delays spend.
- Standardizing value engineering across AEs so ROI claims are credible and auditable.

**Sample Prompts (EN / VI):**
- *"Use `sal-roi-business-case-calculator` to execute Co-Building Defensible Customer ROI Business Cases for Buyers for my current project."*
- *"Áp dụng skill `sal-roi-business-case-calculator` (Đồng xây dựng hồ sơ chứng minh ROI thuyết phục cấp lãnh đạo tài chính) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Co-Building Defensible Customer ROI Business Cases for Buyers."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- A business case co-built with the buyer's own numbers is trusted; a vendor-fabricated ROI slide is discounted.
- Use conservative assumptions (e.g., 50-70% of benchmark impact) and include implementation effort so the CFO trusts the math.
- Frame both upside value (revenue/savings) and the quantifiable Cost of Inaction per month of delay.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Customer Baseline Metrics** | Current headcount hours, error rates, churn, conversion rates, or tool spend. |
| **Total Cost of Ownership (TCO)** | Annual license fee, implementation services, and internal customer admin hours. |
| **Conservative Lift Benchmarks** | Observed median customer improvements with confidence ranges and ramp-up lag. |
| **Buyer Financial Hurdle Rates** | Target payback period (months) or minimum ROI multiple required by finance. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Customer Baseline Metrics": "<Current headcount hours, error rates, churn, con>",
  "Total Cost of Ownership (TCO)": "<Annual license fee, implementation services, and>",
  "Conservative Lift Benchmarks": "<Observed median customer improvements with confi>",
  "Buyer Financial Hurdle Rates": "<Target payback period (months) or minimum ROI mu>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Collect and Validate Customer Baseline Inputs
  - Gather current-state volume, labor cost, and leakage metrics directly from the Champion or finance contact.
  - Mark any estimated figures clearly as assumptions to be verified before final executive sign-off.

### Step 2: Model Conservative Value Drivers
  - Separate hard dollar savings (tool consolidation, headcount avoidance) from soft productivity gains.
  - Apply a ramp-up curve (e.g., 0% value in Month 1, 50% in Month 2, 100% by Month 4) rather than instant Day 1 impact.

### Step 3: Calculate TCO, Net Benefit, and Payback Period
  - Sum all vendor fees plus estimated internal implementation cost to establish full 12-month and 36-month TCO.
  - Compute Net Present Value (or Net Benefit), ROI percentage, and Payback Month.

### Step 4: Stress-Test with Sensitivity Scenarios
  - Present Conservative, Expected, and Upside scenarios so the buyer can defend the worst-case floor.
  - Calculate the monthly Cost of Inaction to show what delaying by one quarter costs the business.

### Step 5: Co-Present Executive Summary to Economic Buyer
  - Package the model into a 1-page executive brief with transparent formulas and source assumptions.
  - Rehearse the walkthrough with the Champion before presenting to the Economic Buyer.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Net Benefit (12m) = (Hard Savings + Risk Reduction + Revenue Lift) - (Annual License + Implementation + Internal Cost).
- ROI (%) = (Net Benefit / Total Cost of Ownership) * 100.
- Payback Period (Months) = Total Initial + Annualized Cost / Average Monthly Net Benefit (accounting for ramp lag).

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Claiming 1,000%+ ROI using aggressive vendor benchmarks that finance teams immediately dismiss.
- [!] Counting 'hours saved' as hard cash savings when no headcount reduction or redeployment is planned.
- [!] Sending an uneditable spreadsheet without walking the Champion through the underlying logic.

### Verification Checklist
- [ ] Transparent ROI workbook with customer-verified baseline inputs and formula tabs.
- [ ] Sensitivity table showing Conservative, Expected, and Upside outcomes.
- [ ] 1-page Executive Business Case summary ready for Economic Buyer review.
- [ ] Quantified Cost of Inaction statement tied to the target go-live date.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/sal-roi-business-case-calculator.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\sal-roi-business-case-calculator` (Windows) or `~/.gemini/config/plugins/sal-roi-business-case-calculator` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/sal-roi-business-case-calculator/` into `.agents/skills/sal-roi-business-case-calculator` or `.claude/skills/sal-roi-business-case-calculator`.

### Repository Layout / Cấu trúc tệp
```text
sal-roi-business-case-calculator/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/sal-roi-business-case-calculator/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
