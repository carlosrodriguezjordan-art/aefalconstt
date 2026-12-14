
$root = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons"
$files = Get-ChildItem -Path $root -Filter *.html -Recurse

foreach ($file in $files) {
    if ($file.FullName.Contains(".system_generated")) { continue }
    
    $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
    
    # Use direct character strings, but NO special shell characters in variable definitions
    # Replace one by one to avoid complex regex/parser issues
    $content = $content.Replace("CERÃ MICA", "CERÁMICA")
    $content = $content.Replace("UNIÃ“", "UNIÓ")
    $content = $content.Replace("MÃ­nim", "Mínim")
    $content = $content.Replace("famÃ­lia", "família")
    $content = $content.Replace("Ã³", "ó")
    $content = $content.Replace("Ã¡", "á")
    $content = $content.Replace("Ã©", "é")
    $content = $content.Replace("Ã­", "í")
    $content = $content.Replace("Ã±", "ñ")
    $content = $content.Replace("â†—", "↗")
    
    [System.IO.File]::WriteAllText($file.FullName, $content, [System.Text.Encoding]::UTF8)
}
Write-Output "Cleanup complete"
