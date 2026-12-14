$newItem = '<li><a href="installations.html" data-i18n="nav_installations">Instalaciones</a></li>'
$files = Get-ChildItem -Path . -Filter *.html -Recurse

foreach ($file in $files) {
    if ($file.Name -eq "installations.html") { continue }
    
    $content = Get-Content -Path $file.FullName -Raw -Encoding UTF8
    
    # Check if already has the link
    if ($content -like '*href="installations.html"*') { continue }

    # Pattern to match the info link list item
    $pattern = '(<li><a href="info\.html"[^>]*>.*?</a></li>)'
    
    # Replacement with new item below it
    $replacement = "`$1`r`n            $newItem"
    
    $newContent = [regex]::Replace($content, $pattern, $replacement)
    
    if ($newContent -ne $content) {
        Set-Content -Path $file.FullName -Value $newContent -Encoding UTF8
        Write-Host "Updated $($file.Name)"
    }
}
