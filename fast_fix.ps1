
$root = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons"
$files = Get-ChildItem -Path $root -Filter *.html -Recurse

foreach ($file in $files) {
    if ($file.FullName.Contains(".system_generated")) { continue }
    
    $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
    
    # Simple, direct UTF-8 string replacements (PowerShell handles this fine if saved as UTF8-BOM)
    $content = $content.Replace("CERÃ MICA", "CERÁMICA")
    $content = $content.Replace("UNIÃ“", "UNIÓ")
    $content = $content.Replace("PABELLÃ“N", "PABELLÓN")
    $content = $content.Replace("MÃ­nim", "Mínim")
    $content = $content.Replace("famÃ­lia", "família")
    $content = $content.Replace("Ã³", "ó")
    $content = $content.Replace("Ã¡", "á")
    $content = $content.Replace("Ã©", "é")
    $content = $content.Replace("Ã­", "í")
    $content = $content.Replace("Ã±", "ñ")
    $content = $content.Replace("â†—", "↗")
    $content = $content.Replace("Â¡", "¡")
    $content = $content.Replace("Â¿", "¿")
    
    [System.IO.File]::WriteAllText($file.FullName, $content, [System.Text.Encoding]::UTF8)
}
Write-Output "Done"
