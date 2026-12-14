$content = Get-Content 'teams.html' -Raw -Encoding UTF8
$tables = [regex]::Matches($content, '<table')
Write-Host "Total tables: $($tables.Count)"

$divs = [regex]::Matches($content, 'class="league-content"')
Write-Host "Total league-content divs: $($divs.Count)"

$divs_with_id = [regex]::Matches($content, '<div id="([^"]+)" class="league-content"')
Write-Host "League contents with IDs:"
foreach ($match in $divs_with_id) {
    Write-Host "- $($match.Groups[1].Value)"
}
