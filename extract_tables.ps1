$content = Get-Content 'teams.html' -Raw -Encoding UTF8
$tables = [regex]::Matches($content, '(?s)<table.*?</table>')

$i = 0
foreach ($match in $tables) {
    Set-Content "table_$i.html" $match.Value -Encoding UTF8
    $i++
}
Write-Host "Extracted $i tables"
