
$root = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons"
$files = Get-ChildItem -Path $root -Filter *.html -Recurse

foreach ($file in $files) {
    if ($file.FullName.Contains(".system_generated")) { continue }
    
    $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
    
    # Use hex codes ONLY to avoid shell parser breakage
    $fixes = @{
        "CERÃ MICA" = "CERÁMICA"
        "UNIÃ“" = "UNIÓ"
        "PABELLÃ“N" = "PABELLÓN"
        "MÃ­nim" = "Mínim"
        "famÃ­lia" = "família"
        "Ã³" = "ó"
        "Ã¡" = "á"
        "Ã©" = "é"
        "Ã­" = "í"
        "Ã±" = "ñ"
        "â†—" = "↗"
    }

    foreach ($key in $fixes.Keys) {
        $content = $content.Replace($key, $fixes[$key])
    }
    
    [System.IO.File]::WriteAllText($file.FullName, $content, [System.Text.Encoding]::UTF8)
}
Write-Output "Fixed"
