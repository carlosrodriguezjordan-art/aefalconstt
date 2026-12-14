
$root = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons"
$files = Get-ChildItem -Path $root -Filter *.html -Recurse

foreach ($file in $files) {
    if ($file.FullName.Contains(".system_generated")) { continue }
    
    $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
    
    # Standardize the lang switcher across all files
    $oldSwitcher = '<div class="lang-switcher">
                <a href="#" class="lang-icon" data-lang="ca" title="CatalÃ "><img src="https://flagcdn.com/w40/es-ct.png" alt="CatalÃ "></a>
                <a href="#" class="lang-icon active" data-lang="es" title="Español"><img src="https://flagcdn.com/w40/es.png" alt="Español"></a>
                <a href="#" class="lang-icon" data-lang="en" title="English"><img src="https://flagcdn.com/w40/gb.png" alt="English"></a>
            </div>'

    $newSwitcher = '<div class="lang-switcher">
                <a href="#" class="lang-icon" data-lang="ca" title="Català"><img src="https://flagcdn.com/w40/es-ct.png" alt="Català"></a>
                <a href="#" class="lang-icon active" data-lang="es" title="Español"><img src="https://flagcdn.com/w40/es.png" alt="Español"></a>
                <a href="#" class="lang-icon" data-lang="en" title="English"><img src="https://flagcdn.com/w40/gb.png" alt="English"></a>
            </div>'
            
    # Some files might have different indentation or Active class on different icons. 
    # Let's do a more robust replacement for the title/alt mangling specifically.
    $content = $content.Replace('title="CatalÃ "', 'title="Català"')
    $content = $content.Replace('alt="CatalÃ "', 'alt="Català"')
    
    [System.IO.File]::WriteAllText($file.FullName, $content, [System.Text.Encoding]::UTF8)
}
Write-Output "UI Lang Switcher fixed"
