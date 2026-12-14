$html = Get-Content 'dhf_raw_new.html' -Raw -Encoding UTF8
$tableRegex = '(?s)<table class=.table table-sm.*?>.*?</table>'
$tables = [regex]::Matches($html, $tableRegex)

if ($tables.Count -gt 0) {
    Write-Host "--- STANDINGS TABLE ---"
    Write-Host $tables[0].Value
}
