# User Access Review (UAR) Automation

This folder contains templates and a small PowerShell helper to prepare review spreadsheets.

Files:
- `users-template.csv` — CSV template to export current accounts
- `export-uar.ps1` — PowerShell script to transform `users-template.csv` into a reviewer checklist
- `uar-template.md` — Manual review template

Usage (Windows PowerShell):

```powershell
cd content/uar
./export-uar.ps1 -InputCsv users-template.csv -OutputCsv review-ready.csv
```

The script is a starting point: adapt it to pull users from your identity provider (Azure AD, AWS IAM, etc.).
