
$root = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons"
$files = Get-ChildItem -Path $root -Filter *.html -Recurse

foreach ($file in $files) {
    if ($file.FullName.Contains(".system_generated")) { continue }
    
    $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
    
    # Simple, direct replacements. NO HASH TABLES or complex logic to avoid PS parser breaking on mangled chars
    $content = $content.Replace("CERÃ MICA", "CERÁMICA")
    $content = $content.Replace("UNIÃ“", "UNIÓ")
    $content = $content.Replace("PABELLÃ“N", "PABELLÓN")
    $content = $content.Replace("INÃ‰S", "INÉS")
    $content = $content.Replace("MIRÃ“", "MIRÓ")
    $content = $content.Replace("Ã³", "ó")
    $content = $content.Replace("Ã¡", "á")
    $content = $content.Replace("Ã©", "é")
    $content = $content.Replace("Ã­", "í")
    $content = $content.Replace("Ã±", "ñ")
    $content = $content.Replace("â†—", "↗")
    
    [System.IO.File]::WriteAllText($file.FullName, $content, [System.Text.Encoding]::UTF8)
    Write-Output "Fixed: $($file.Name)"
}
