<#
.SYNOPSIS
PowerShell runner for standalone skill repository sal-roi-business-case-calculator.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal', 'Playbook')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/sal-roi-business-case-calculator'
)

$ErrorActionPreference = 'Stop'
$SkillId = '355'
$SkillSlug = 'sal-roi-business-case-calculator'
$RepoUrl = 'https://github.com/vbc-official/sal-roi-business-case-calculator.git'

$RequiredInputs = @(
    @{ Field = 'Customer Baseline Metrics'; Detail = 'Current headcount hours, error rates, churn, conversion rates, or tool spend.' },
    @{ Field = 'Total Cost of Ownership (TCO)'; Detail = 'Annual license fee, implementation services, and internal customer admin hours.' },
    @{ Field = 'Conservative Lift Benchmarks'; Detail = 'Observed median customer improvements with confidence ranges and ramp-up lag.' },
    @{ Field = 'Buyer Financial Hurdle Rates'; Detail = 'Target payback period (months) or minimum ROI multiple required by finance.' }
)
$Checklist = @(
    'Transparent ROI workbook with customer-verified baseline inputs and formula tabs.',
    'Sensitivity table showing Conservative, Expected, and Upside outcomes.',
    '1-page Executive Business Case summary ready for Economic Buyer review.',
    'Quantified Cost of Inaction statement tied to the target go-live date.'
)

$WorkflowSteps = @(
    @{ Step = 'Collect and Validate Customer Baseline Inputs'; Actions = @('Gather current-state volume, labor cost, and leakage metrics directly from the Champion or finance contact.', 'Mark any estimated figures clearly as assumptions to be verified before final executive sign-off.') },
    @{ Step = 'Model Conservative Value Drivers'; Actions = @('Separate hard dollar savings (tool consolidation, headcount avoidance) from soft productivity gains.', 'Apply a ramp-up curve (e.g., 0% value in Month 1, 50% in Month 2, 100% by Month 4) rather than instant Day 1 impact.') },
    @{ Step = 'Calculate TCO, Net Benefit, and Payback Period'; Actions = @('Sum all vendor fees plus estimated internal implementation cost to establish full 12-month and 36-month TCO.', 'Compute Net Present Value (or Net Benefit), ROI percentage, and Payback Month.') },
    @{ Step = 'Stress-Test with Sensitivity Scenarios'; Actions = @('Present Conservative, Expected, and Upside scenarios so the buyer can defend the worst-case floor.', 'Calculate the monthly Cost of Inaction to show what delaying by one quarter costs the business.') },
    @{ Step = 'Co-Present Executive Summary to Economic Buyer'; Actions = @('Package the model into a 1-page executive brief with transparent formulas and source assumptions.', 'Rehearse the walkthrough with the Champion before presenting to the Economic Buyer.') }
)
$Rules = @(
    'Net Benefit (12m) = (Hard Savings + Risk Reduction + Revenue Lift) - (Annual License + Implementation + Internal Cost).',
    'ROI (%) = (Net Benefit / Total Cost of Ownership) * 100.',
    'Payback Period (Months) = Total Initial + Annualized Cost / Average Monthly Net Benefit (accounting for ramp lag).'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Co-Building Defensible Customer ROI Business Cases for Buyers'
            Category = 'Sales, CRM & Customer Success'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Playbook' {
        Write-Output "Playbook for $SkillSlug ($SkillId)"
        for ($i = 0; $i -lt $WorkflowSteps.Count; $i++) {
            Write-Output ("{0}. {1}" -f ($i + 1), $WorkflowSteps[$i].Step)
            foreach ($act in $WorkflowSteps[$i].Actions) { Write-Output "   - $act" }
        }
        Write-Output "Rules:"
        foreach ($r in $Rules) { Write-Output "  * $r" }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
