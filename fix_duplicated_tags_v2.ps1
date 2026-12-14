$content = Get-Content 'teams.html' -Raw -Encoding UTF8
# Fix duplicated opening tags
$content = $content -replace '(<table[^>]*>)\s*<table[^>]*>', '$1'
# Fix duplicated closing tags
$content = $content -replace '</table>\s*</table>', '</table>'
Set-Content 'teams.html' -Value $content -Encoding UTF8
Write-Host "Fixed duplicated opening and closing table tags."
