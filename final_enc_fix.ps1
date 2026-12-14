
# Save as UTF-8 WITHOUT BOM if possible, but PowerShell will read it anyway.
$root = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons"
$files = Get-ChildItem -Path $root -Filter *.html -Recurse

foreach ($file in $files) {
    if ($file.FullName.Contains(".system_generated")) { continue }
    
    $bytes = [System.IO.File]::ReadAllBytes($file.FullName)
    $content = [System.Text.Encoding]::UTF8.GetString($bytes)
    
    # Use character codes for common Mojibake patterns to avoid script encoding issues
    # Ã³ (C3 B3) -> ó
    $content = $content.Replace("$([char]0xC3)$([char]0xB3)", "ó")
    # Ã¡ (C3 A1) -> á
    $content = $content.Replace("$([char]0xC3)$([char]0xA1)", "á")
    # Ã© (C3 A9) -> é
    $content = $content.Replace("$([char]0xC3)$([char]0xA9)", "é")
    # Ã­ (C3 AD) -> í
    $content = $content.Replace("$([char]0xC3)$([char]0xAD)", "í")
    # Ã± (C3 B1) -> ñ
    $content = $content.Replace("$([char]0xC3)$([char]0xB1)", "ñ")
    # Ã“ (C3 93) -> Ó
    $content = $content.Replace("$([char]0xC3)$([char]0x93)", "Ó")
    # Ã  (C3 81) -> Á
    $content = $content.Replace("$([char]0xC3)$([char]0x81)", "Á")
    # Ã‰ (C3 89) -> É
    $content = $content.Replace("$([char]0xC3)$([char]0x89)", "É")
    
    # Specific CERÃ MICA/CER MICA and PABELLÃ“N/PABELL N
    $content = $content.Replace("CERÃ MICA", "CERÁMICA")
    $content = $content.Replace("CER$([char]0xC3) MICA", "CERÁMICA")
    $content = $content.Replace("PABELLÃ$([char]0x93)N", "PABELLÓN")
    $content = $content.Replace("PABELLÃ$([char]0xB3)N", "PABELLÓN")
    $content = $content.Replace("UNIÃ$([char]0x93)", "UNIÓ")
    
    # â†— (E2 86 97 in UTF8, but if read as individual ISO chars it's â=C3, †=E280A0, —=E28094)
    # If the file IS UTF-8, it should be ↗. If it's mangled, we fix it:
    $content = $content.Replace("â†—", "↗")
    $content = $content.Replace("Â¡", "¡")
    $content = $content.Replace("Â¿", "¿")
    
    [System.IO.File]::WriteAllText($file.FullName, $content, [System.Text.Encoding]::UTF8)
}
Write-Output "Encoding cleanup complete."
