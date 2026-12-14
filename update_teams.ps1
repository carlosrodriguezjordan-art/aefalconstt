$copafContent = Get-Content "copaf.html" -Raw -Encoding UTF8

$files = @("teams.html", "teams_clean.html")
foreach ($file in $files) {
    $content = Get-Content $file -Raw -Encoding UTF8
    
    # We want to replace from <!-- COPA CATALANA FEMENINA to <!-- 3ª NACIONAL MASCULINA -->
    # or the end of the copaf div.
    # In teams.html we saw:
    # <!-- COPA CATALANA FEMENINA (2a Divisió) -->
    # ...
    # </div></div>
    # <!-- 3ª NACIONAL MASCULINA -->
    
    # Let's match <!-- COPA CATALANA FEMENINA (2a Divisi) --> or anything similar
    $pattern = '(?s)<!-- COPA CATALANA FEMENINA.*?</div></div>'
    $replacement = $copafContent.Trim() + "`r`n</div></div>"
    
    $newContent = $content -replace $pattern, $replacement
    Set-Content $file -Value $newContent -Encoding UTF8
}
Write-Host "Done"
