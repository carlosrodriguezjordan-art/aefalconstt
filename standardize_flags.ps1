
$root = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons"
$files = Get-ChildItem -Path $root -Filter *.html

$oldSwitcher = @"
            <div class="lang-switcher">
                <a href="#" class="lang-icon" data-lang="ca" title="Català">
                    <svg viewBox="0 0 9 6" xmlns="http://www.w3.org/2000/svg">
                        <rect width="9" height="6" fill="#f1bf00"/>
                        <rect width="9" height="0.66" y="0.66" fill="#d32f2f"/>
                        <rect width="9" height="0.66" y="2" fill="#d32f2f"/>
                        <rect width="9" height="0.66" y="3.33" fill="#d32f2f"/>
                        <rect width="9" height="0.66" y="4.66" fill="#d32f2f"/>
                    </svg>
                </a>
                <a href="#" class="lang-icon active" data-lang="es" title="Español">
                    <svg viewBox="0 0 750 500" xmlns="http://www.w3.org/2000/svg">
                        <rect width="750" height="500" fill="#c60b1e"/>
                        <rect width="750" height="250" y="125" fill="#ffc400"/>
                    </svg>
                </a>
                <a href="#" class="lang-icon" data-lang="en" title="English">
                    <svg viewBox="0 0 60 30" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0,0 v30 h60 v-30 z" fill="#012169"/>
                        <path stroke="#fff" stroke-width="6" d="M0,0 L60,30 M60,0 L0,30"/>
                        <path stroke="#C8102E" stroke-width="4" d="M0,0 L60,30 M60,0 L0,30"/>
                        <path stroke="#fff" stroke-width="10" d="M30,0 v30 M0,15 h60"/>
                        <path stroke="#C8102E" stroke-width="6" d="M30,0 v30 M0,15 h60"/>
                    </svg>
                </a>
            </div>
"@

# Note: The SVG rect and path definitions might have slightly different formatting (spaces/newlines), 
# so I'll use a more surgical replacement in a moment if needed, but the current switcher is consistent.

$newSwitcher = @"
            <div class="lang-switcher">
                <a href="#" class="lang-icon" data-lang="ca" title="Català"><img src="https://flagcdn.com/w40/es-ct.png" alt="Català"></a>
                <a href="#" class="lang-icon active" data-lang="es" title="Español"><img src="https://flagcdn.com/w40/es.png" alt="Español"></a>
                <a href="#" class="lang-icon" data-lang="en" title="English"><img src="https://flagcdn.com/w40/gb.png" alt="English"></a>
            </div>
"@

# Helper to normalize whitespace for matching
function Normalize-Space($str) {
    return $str.Replace("`r", "").Trim()
}

foreach ($file in $files) {
    $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
    
    # Try direct replacement first
    if ($content.Contains($oldSwitcher)) {
        $content = $content.Replace($oldSwitcher, $newSwitcher)
    } else {
        # Fallback: Regex replacement for the lang-switcher block to be safe
        $pattern = '(?s)<div class="lang-switcher">.*?</div>'
        $content = [regex]::Replace($content, $pattern, $newSwitcher)
    }
    
    [System.IO.File]::WriteAllText($file.FullName, $content, [System.Text.Encoding]::UTF8)
    Write-Output "Updated flags in: $($file.Name)"
}
