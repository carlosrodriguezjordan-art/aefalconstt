
$files = Get-ChildItem -Path '.' -Filter '*.html' -Recurse

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw -Encoding UTF8
    $changed = $false
    
    # Check for various corrupted forms of 📄
    if ($content -match '📄|Ã°Å¸â€œ|ðŸ“„') {
        $content = $content -replace '📄|Ã°Å¸â€œ|ðŸ“„', '↗'
        $changed = $true
    }
    
    # Case-insensitive replacements for known Mojibake sequences
    # We use regex with [char] to avoid parsing errors
    
    # CERÁMICA variants
    $content = $content -replace 'CER[Ã?áÂ ]+MICA', 'CERÁMICA'
    
    # LLUÏSOS variants
    $content = $content -replace 'LLU[Ã? ]+SOS', 'LLUÏSOS'
    $content = $content -replace 'Llu[Ã¯]+sos', 'Lluïsos'
    
    # GRÀCIA variants
    $content = $content -replace 'GR[Ã€ ]+CIA', 'GRÀCIA'
    $content = $content -replace 'Gr[Ã ]+cia', 'Gràcia'
    
    # RUBÍ variants
    $content = $content -replace 'RUB[Ã? ]', 'RUBÍ'
    
    if ($content -ne (Get-Content $file.FullName -Raw -Encoding UTF8)) {
        $content | Set-Content $file.FullName -Encoding UTF8
        Write-Host "Fixed: $($file.FullName)"
    }
}
