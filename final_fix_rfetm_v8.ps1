
$path = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\rfetm.html"
$content = [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8)

# Team Names
$content = $content.Replace("MIRÃ" + [char]0x93 + " GANXETS REUS", "MIR" + [char]0xD3 + " GANXETS REUS")
$content = $content.Replace("UNIÃ" + [char]0x93 + " ESPORTIVA SANT CUGAT", "UNI" + [char]0xD3 + " ESPORTIVA SANT CUGAT")
$content = $content.Replace("UNIÃ" + [char]0x93 + " ESPORTIVA", "UNI" + [char]0xD3 + " ESPORTIVA")
$content = $content.Replace("LA LLEDONERA APE CERÃ MICA", "LA LLEDONERA APE CER" + [char]0xC1 + "MICA")
$content = $content.Replace("CERÃ MICA", "CER" + [char]0xC1 + "MICA")

# Venue Details
$content = $content.Replace("pavellÃ" + [char]0xb3 + " municipal nÃºmero 1", "pavell" + [char]0xF3 + " municipal n" + [char]0xFA + "mero 1")
$content = $content.Replace("Sant Cugat del VallÃ" + [char]0xa8 + "s", "Sant Cugat del Vall" + [char]0xE8 + "s")
$content = $content.Replace("CastellÃ" + [char]0xb3 + "n de la Plana", "Castell" + [char]0xF3 + "n de la Plana")
$content = $content.Replace("CastellÃ" + [char]0xb3 + " de la Plana", "Castell" + [char]0xF3 + " de la Plana")
$content = $content.Replace("CastellÃ" + [char]0xb3 + "n", "Castell" + [char]0xF3 + "n")
$content = $content.Replace("Santa Eulalia del RÃ" + [char]0xad + "o", "Santa Eulalia del R" + [char]0xED + "o")
$content = $content.Replace("PABELLÃ" + [char]0x93 + "N CIUDAD DEPORTIVA", "PABELL" + [char]0xD3 + "N CIUDAD DEPORTIVA")

# Administrative
$content = $content.Replace("INÃ" + [char]0x89 + "S ANDRÃ" + [char]0x89 + "S MARCO", "IN" + [char]0xC9 + "S ANDR" + [char]0xC9 + "S MARCO")
$content = $content.Replace("JOAN GARCÃ A SALAMANCA", "JOAN GARC" + [char]0xED + "A SALAMANCA")

# Icons
$content = $content.Replace("<img src='imag/impresora.png' height='22'>", "<span style='color: #AA1416; font-size: 1.2rem;'>↗</span>")

[System.IO.File]::WriteAllText($path, $content, [System.Text.Encoding]::UTF8)
Write-Output "Successfully fixed encoding and icons in rfetm.html"
