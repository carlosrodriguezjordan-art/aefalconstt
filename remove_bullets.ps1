$content = Get-Content 'teams.html' -Raw -Encoding UTF8
$content = $content -replace 'Ã¢â‚¬Â¢', ''
Set-Content 'teams.html' -Value $content -Encoding UTF8
Write-Host "Removed Ã¢â‚¬Â¢ characters."
