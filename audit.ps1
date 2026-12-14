$content = Get-Content 'teams.html' -Raw -Encoding UTF8
Write-Host "Total length: $($content.Length)"

$leagues = [regex]::Matches($content, '<div id="league-([^"]+)"')
Write-Host "Leagues found: $($leagues.Count)"
foreach ($match in $leagues) {
    Write-Host "- $($match.Groups[1].Value)"
}

$tables = [regex]::Matches($content, '<table')
Write-Host "Tables found: $($tables.Count)"

$parts = $content -split '<div id="league-'
for ($i = 1; $i -lt $parts.Count; $i++) {
    $part = $parts[$i]
    $league_id = ($part -split '"')[0]
    $tables_in_league = [regex]::Matches($part, '<table').Count
    Write-Host "League $league_id has $tables_in_league tables"
}
