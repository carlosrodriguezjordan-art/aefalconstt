$content = Get-Content 'teams.html' -Raw -Encoding UTF8
$ids = [regex]::Matches($content, 'id="league-([^"]+)"')
$ids | ForEach-Object { $_.Value } | Group-Object | Select-Object Name, Count
