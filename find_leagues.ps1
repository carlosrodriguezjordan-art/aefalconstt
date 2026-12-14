$lines = Get-Content 'teams.html' -Encoding UTF8
for ($i = 0; $i -lt $lines.Count; $i++) {
    if ($lines[$i] -match 'id="league-') {
        Write-Host "Line $($i+1): $($lines[$i].Trim())"
    }
}
