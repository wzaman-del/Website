param(
  [string]$InputCsv = "users-template.csv",
  [string]$OutputCsv = "review-ready.csv"
)

if (-not (Test-Path $InputCsv)) {
  Write-Error "Input CSV not found: $InputCsv"
  exit 1
}

# Read CSV, add Review columns and output
$data = Import-Csv -Path $InputCsv
foreach ($row in $data) {
  $row | Add-Member -NotePropertyName Reviewer -NotePropertyValue ""
  $row | Add-Member -NotePropertyName Approve -NotePropertyValue ""
  $row | Add-Member -NotePropertyName Comments -NotePropertyValue ""
}
$data | Export-Csv -Path $OutputCsv -NoTypeInformation
Write-Output "Wrote review file: $OutputCsv"
