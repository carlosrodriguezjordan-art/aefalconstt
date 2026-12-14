$content = Get-Content 'teams.html' -Raw -Encoding UTF8
$openCount = ([regex]::Matches($content, '<!--')).Count
$closeCount = ([regex]::Matches($content, '-->')).Count
Write-Host "Open comments: $openCount"
Write-Host "Close comments: $closeCount"
