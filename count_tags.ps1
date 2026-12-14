$content = Get-Content 'teams.html' -Raw -Encoding UTF8
$body_count = ([regex]::Matches($content, '(?i)<body')).Count
Write-Host "Body tags: $body_count"

$html_count = ([regex]::Matches($content, '(?i)<html')).Count
Write-Host "Html tags: $html_count"

$script_show_league = ([regex]::Matches($content, 'function showLeague')).Count
Write-Host "showLeague definitions: $script_show_league"
