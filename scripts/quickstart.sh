#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="355"
SKILL_SLUG="sal-roi-business-case-calculator"
REPO_URL="https://github.com/vbc-official/sal-roi-business-case-calculator.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Customer Baseline Metrics" "Current headcount hours, error rates, churn, conversion rates, or tool spend."
  printf '  - %s: %s\n' "Total Cost of Ownership (TCO)" "Annual license fee, implementation services, and internal customer admin hours."
  printf '  - %s: %s\n' "Conservative Lift Benchmarks" "Observed median customer improvements with confidence ranges and ramp-up lag."
  printf '  - %s: %s\n' "Buyer Financial Hurdle Rates" "Target payback period (months) or minimum ROI multiple required by finance."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Transparent ROI workbook with customer-verified baseline inputs and formula tabs."
  printf '%s\n' "2. [ ] Sensitivity table showing Conservative, Expected, and Upside outcomes."
  printf '%s\n' "3. [ ] 1-page Executive Business Case summary ready for Economic Buyer review."
  printf '%s\n' "4. [ ] Quantified Cost of Inaction statement tied to the target go-live date."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
