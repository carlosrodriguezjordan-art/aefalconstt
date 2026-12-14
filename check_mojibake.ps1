$content = Get-Content 'teams.html' -Raw -Encoding UTF8

$count_dhf = ([regex]::Matches($content, 'id="league-dhf"')).Count
Write-Host "Count of id='league-dhf': $count_dhf"

$count_tables = ([regex]::Matches($content, '<table')).Count
Write-Host "Count of tables: $count_tables"

# Just find some bad strings to see what they are
$bad_strings = [regex]::Matches($content, 'Ã[^\s<]+')
Write-Host "Sample bad strings:"
for ($i = 0; $i -lt 5 -and $i -lt $bad_strings.Count; $i++) {
    Write-Host "- $($bad_strings[$i].Value)"
}
