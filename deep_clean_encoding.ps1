
$root = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons"
$files = Get-ChildItem -Path $root -Filter *.html -Recurse

foreach ($file in $files) {
    if ($file.FullName.Contains(".system_generated")) { continue }
    
    $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
    
    # 1. MOJIBAKE FIXES (General)
    $content = $content.Replace("Ã" + [char]0x83 + "Ã" + [char]0xa1, "Á")
    $content = $content.Replace("Ã" + [char]0xa1, "á")
    $content = $content.Replace("Ã" + [char]0x83 + "Â" + [char]0xa1, "Á")
    
    $content = $content.Replace("Ã" + [char]0x89, "É")
    $content = $content.Replace("Ã" + [char]0xa9, "é")
    
    $content = $content.Replace("Ã" + [char]0x8d, "Í")
    $content = $content.Replace("Ã" + [char]0xad, "í")
    
    $content = $content.Replace("Ã" + [char]0x93, "Ó")
    $content = $content.Replace("Ã" + [char]0xb3, "ó")
    
    $content = $content.Replace("Ã" + [char]0x9a, "Ú")
    $content = $content.Replace("Ã" + [char]0xba, "ú")
    
    $content = $content.Replace("Ã" + [char]0x91, "Ñ")
    $content = $content.Replace("Ã" + [char]0xb1, "ñ")
    
    $content = $content.Replace("Â¿", "¿")
    $content = $content.Replace("Â¡", "¡")
    
    # 2. SPECIFIC RFETM/Mangled items
    # "CERÃ MICA" -> "CERÁMICA" (This was a persistent one)
    $content = $content.Replace("CERÃ MICA", "CERÁMICA")
    $content = $content.Replace("CER" + [char]0xc3 + " MICA", "CERÁMICA")
    
    # "PABELLÃ“N" -> "PABELLÓN"
    $content = $content.Replace("PABELLÃ" + [char]0x93 + "N", "PABELLÓN")
    $content = $content.Replace("PABELLÃ" + [char]0xb3 + "N", "PABELLÓN")
    
    # "UNIÃ“" -> "UNIÓ"
    $content = $content.Replace("UNIÃ" + [char]0x93, "UNIÓ")
    
    # "MIRÃ“" -> "MIRÓ"
    $content = $content.Replace("MIRÃ" + [char]0x93, "MIRÓ")
    
    # "INÃ‰S" -> "INÉS"
    $content = $content.Replace("INÃ" + [char]0x89 + "S", "INÉS")
    
    # "ANDRÃ‰S" -> "ANDRÉS"
    $content = $content.Replace("ANDRÃ" + [char]0x89 + "S", "ANDRÉS")
    
    # "MÃ­nim" -> "Mínim", "famÃ­lia" -> "família" (Double check)
    $content = $content.Replace("MÃ­nim", "Mínim")
    $content = $content.Replace("famÃ­lia", "família")
    
    # 3. ICON FIX (Legacy printer/arrows)
    # The user was seeing â†— which is the arrow ↗ rendered in Mojibake from UTF-8 to ISO-8859-1
    $content = $content.Replace("â†—", "↗")
    
    [System.IO.File]::WriteAllText($file.FullName, $content, [System.Text.Encoding]::UTF8)
    Write-Output "Fixed Encoding & Icons in: $($file.Name)"
}
