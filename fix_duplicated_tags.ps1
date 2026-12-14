$content = Get-Content 'teams.html' -Raw -Encoding UTF8
$content = $content -replace '(<table[^>]*>)\s*<table[^>]*>', '$1'
Set-Content 'teams.html' -Value $content -Encoding UTF8
Write-Host "Fixed duplicated table tags."
