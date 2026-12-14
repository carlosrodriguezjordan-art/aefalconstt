$target = "teams.html"
$content = Get-Content $target -Raw -Encoding UTF8

# Replace known mojibake
$content = $content -replace 'Ã¢â‚¬Â¢', '•'
$content = $content -replace 'Ã¢â‚¬â„¢', "'"
$content = $content -replace 'Ã¡', 'á'
$content = $content -replace 'Ã³', 'ó'
$content = $content -replace 'Ãº', 'ú'
$content = $content -replace 'Ã©', 'é'
$content = $content -replace 'Ã±', 'ñ'
$content = $content -replace 'Ã ', 'à'
$content = $content -replace 'â†—', '↗'
$content = $content -replace 'â†’', '→'

# Remove duplicate tables outside divs if any
# (This is harder, but I'll try to find tables that are not immediately followed by /div if they are at the top level)
# Actually, I'll just manually fix the specific one I saw.

Set-Content $target -Value $content -Encoding UTF8
Write-Host "Cleanup completed."
