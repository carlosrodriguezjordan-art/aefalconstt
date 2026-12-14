$content = Get-Content 'teams.html' -Raw -Encoding UTF8
$bad = [regex]::Matches($content, 'Ã[^\s<]+')
$bad | ForEach-Object { $_.Value } | Group-Object | Select-Object Name, Count | Sort-Object Count -Descending | Format-Table -AutoSize
