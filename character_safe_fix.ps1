
$root = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons"
$files = Get-ChildItem -Path $root -Filter *.html -Recurse

foreach ($file in $files) {
    if ($file.FullName.Contains(".system_generated")) { continue }
    
    $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
    
    # Use hex to define the strings to prevent parser error
    $S_CER_MANGLED = "CERÃ" + [char]0x20 + "MICA"
    $S_CER_FIXED = "CERÁMICA"
    $content = $content.Replace($S_CER_MANGLED, $S_CER_FIXED)
    
    $S_UNI_MANGLED = "UNIÃ" + [char]0x93
    $S_UNI_FIXED = "UNIÓ"
    $content = $content.Replace($S_UNI_MANGLED, $S_UNI_FIXED)
    
    $S_PAB_MANGLED = "PABELLÃ" + [char]0x93 + "N"
    $S_PAB_FIXED = "PABELLÓN"
    $content = $content.Replace($S_PAB_MANGLED, $S_PAB_FIXED)

    $S_ARR_MANGLED = "â†—"
    $S_ARR_FIXED = "↗"
    $content = $content.Replace($S_ARR_MANGLED, $S_ARR_FIXED)

    # Core 2-byte fixes
    $content = $content.Replace("Ã³", "ó")
    $content = $content.Replace("Ã¡", "á")
    $content = $content.Replace("Ã©", "é")
    $content = $content.Replace("Ã­", "í")
    $content = $content.Replace("Ã±", "ñ")

    [System.IO.File]::WriteAllText($file.FullName, $content, [System.Text.Encoding]::UTF8)
}
Write-Output "Done"
