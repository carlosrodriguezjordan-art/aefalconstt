
$root = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons"
$files = Get-ChildItem -Path $root -Filter *.html -Recurse

function Fix-Content($content) {
    # Helper to replace using hex values to avoid shell/parser Mojibake
    $fixes = @(
        # General Mojibake (UTF-8 bytes read as ISO-8859-1)
        @{ Target = "$([char]0xC3)$([char]0xA1)"; Replace = "á" },
        @{ Target = "$([char]0xC3)$([char]0x81)"; Replace = "Á" },
        @{ Target = "$([char]0xC3)$([char]0xA9)"; Replace = "é" },
        @{ Target = "$([char]0xC3)$([char]0x89)"; Replace = "É" },
        @{ Target = "$([char]0xC3)$([char]0xAD)"; Replace = "í" },
        @{ Target = "$([char]0xC3)$([char]0x8D)"; Replace = "Í" },
        @{ Target = "$([char]0xC3)$([char]0xB3)"; Replace = "ó" },
        @{ Target = "$([char]0xC3)$([char]0x93)"; Replace = "Ó" },
        @{ Target = "$([char]0xC3)$([char]0xBA)"; Replace = "ú" },
        @{ Target = "$([char]0xC3)$([char]0x9A)"; Replace = "Ú" },
        @{ Target = "$([char]0xC3)$([char]0xB1)"; Replace = "ñ" },
        @{ Target = "$([char]0xC3)$([char]0x91)"; Replace = "Ñ" },
        @{ Target = "$([char]0xC2)$([char]0xBF)"; Replace = "¿" },
        @{ Target = "$([char]0xC2)$([char]0xA1)"; Replace = "¡" },
        # Specific RFETM arrows â†— (â=C3A2, †=E280A0, —=E28094)
        @{ Target = "â†—"; Replace = "↗" },
        @{ Target = "Ã³"; Replace = "ó" },
        @{ Target = "Ã¡"; Replace = "á" },
        @{ Target = "Ã©"; Replace = "é" },
        @{ Target = "Ã±"; Replace = "ñ" },
        @{ Target = "Ã­"; Replace = "í" }
    )

    foreach ($fix in $fixes) {
        $content = $content.Replace($fix.Target, $fix.Replace)
    }
    
    # Specific CERÂ MICA -> CERÁMICA (Common case where a space is inserted)
    $content = $content.Replace("CERÃ MICA", "CERÁMICA")
    $content = $content.Replace("CER" + [char]0xC3 + " MICA", "CERÁMICA")
    $content = $content.Replace("PABELLÃ" + [char]0x93 + "N", "PABELLÓN")
    $content = $content.Replace("PABELLÃ" + [char]0xB3 + "N", "PABELLÓN")
    
    return $content
}

foreach ($file in $files) {
    if ($file.FullName.Contains(".system_generated")) { continue }
    
    $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
    $newContent = Fix-Content $content
    
    if ($content -ne $newContent) {
        [System.IO.File]::WriteAllText($file.FullName, $newContent, [System.Text.Encoding]::UTF8)
        Write-Output "Fixed: $($file.Name)"
    }
}
