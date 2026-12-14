$dhfContent = Get-Content "dhf.html" -Raw -Encoding UTF8
$files = @("teams.html", "teams_clean.html")

foreach ($file in $files) {
    if (Test-Path $file) {
        $content = Get-Content $file -Raw -Encoding UTF8
        
        # Check if league-dhf already exists
        if ($content -match 'id="league-dhf"') {
            $pattern = '(?s)<!-- DIVISIÓN DE HONOR FEMENINA -->.*?</div>\s*</div>'
            $content = $content -replace $pattern, $dhfContent
        } else {
            # Insert before COPA CATALANA FEMENINA
            $pattern = '<!-- COPA CATALANA FEMENINA'
            $replacement = $dhfContent + "`r`n" + $pattern
            $content = $content -replace $pattern, $replacement
        }
        
        Set-Content $file -Value $content -Encoding UTF8
    }
}
Write-Host "Injected DHF successfully."
