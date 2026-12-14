$content = Get-Content 'teams.html' -Raw -Encoding UTF8
# Replace the garbled characters between Jornada number and date
$content = [regex]::Replace($content, '(Jornada\s+\d+)\s+[^\d]+?(\d{2}/\d{2}/\d{2,4})', '$1  $2')

# Also, there are cases like "ConcentraciÃ³n 1 Ã¢â‚¬Â¢ 25/10/2025"
$content = [regex]::Replace($content, '(ConcentraciÃ³n\s+\d+)\s+[^\d]+?(\d{2}/\d{2}/\d{2,4})', '$1  $2')

# Also "F2-J11 Ã¢â‚¬Â¢ 22/04/26"
$content = [regex]::Replace($content, '(F2-J\d+)\s+[^\d]+?(\d{2}/\d{2}/\d{2,4})', '$1  $2')

Set-Content 'teams.html' -Value $content -Encoding UTF8
Write-Host "Replaced bullets successfully"
