
$root = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons"
$files = Get-ChildItem -Path $root -Filter *.html -Recurse

function Fix-File($filePath) {
    try {
        $content = [System.IO.File]::ReadAllText($filePath, [System.Text.Encoding]::UTF8)
        
        # Define replacements that are SAFE for the PS parser
        $fixes = @{
            "CERÃ" + [char]0x20 + "MICA" = "CERÁMICA"
            "CERÃ" + [char]0x81 + "MICA" = "CERÁMICA"
            "CER" + [char]0xC3 + [char]0x81 + "MICA" = "CERÁMICA"
            "UNIÃ" + [char]0x93 = "UNIÓ"
            "PABELLÃ" + [char]0x93 + "N" = "PABELLÓN"
            "INÃ" + [char]0x89 + "S" = "INÉS"
            "MIRÃ" + [char]0x93 = "MIRÓ"
        }

        foreach ($key in $fixes.Keys) {
            $content = $content.Replace($key, $fixes[$key])
        }

        # Fix the Arrow icon specifically â†—
        # Standard encoding mangles often look like â†—
        $content = $content.Replace("â†—", "↗")
        # Also clean up standard 2-byte Mojibake
        $content = $content.Replace("Ã³", "ó")
        $content = $content.Replace("Ã¡", "á")
        $content = $content.Replace("Ã©", "é")
        $content = $content.Replace("Ã­", "í")
        $content = $content.Replace("Ã±", "ñ")

        [System.IO.File]::WriteAllText($filePath, $content, [System.Text.Encoding]::UTF8)
    } catch {
        Write-Error "Failed to process $filePath : $($_.Exception.Message)"
    }
}

foreach ($file in $files) {
    if ($file.FullName.Contains(".system_generated")) { continue }
    Fix-File $file.FullName
}
Write-Output "Encoding restoration complete."
