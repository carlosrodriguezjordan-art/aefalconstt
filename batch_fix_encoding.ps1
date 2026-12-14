
$root = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons"
$files = Get-ChildItem -Path $root -Filter *.html -Recurse

foreach ($file in $files) {
    if ($file.FullName.Contains(".system_generated")) { continue }
    
    $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
    
    # Common Mojibake in these files
    $content = $content.Replace("MÃ" + [char]0xad + "nim", "Mínim")
    $content = $content.Replace("famÃ" + [char]0xad + "lia", "família")
    $content = $content.Replace("ElectrÃ" + [char]0xb3 + "nico", "Electrónico")
    $content = $content.Replace("TelÃ" + [char]0xa9 + "fono", "Teléfono")
    $content = $content.Replace("nÃºmero", "número")
    $content = $content.Replace("Â¡", "¡")
    $content = $content.Replace("Â¿", "¿")
    $content = $content.Replace("Ã" + [char]0xb3 + "n", "ón")
    $content = $content.Replace("PrÃ" + [char]0xb3 + "xima", "Próxima")
    
    [System.IO.File]::WriteAllText($file.FullName, $content, [System.Text.Encoding]::UTF8)
    Write-Output "Fixed: $($file.Name)"
}
