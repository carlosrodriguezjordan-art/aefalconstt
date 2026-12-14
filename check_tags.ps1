$content = Get-Content 'teams.html' -Raw -Encoding UTF8

$divOpen = ([regex]::Matches($content, '<div\b[^>]*>')).Count
$divClose = ([regex]::Matches($content, '</div>')).Count

Write-Host "Open <div>: $divOpen"
Write-Host "Close </div>: $divClose"

$scriptOpen = ([regex]::Matches($content, '<script\b[^>]*>')).Count
$scriptClose = ([regex]::Matches($content, '</script>')).Count

Write-Host "Open <script>: $scriptOpen"
Write-Host "Close </script>: $scriptClose"
