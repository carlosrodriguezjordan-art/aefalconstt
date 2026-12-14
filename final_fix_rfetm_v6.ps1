
$path = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\rfetm.html"
$content = [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8)

# Team Names
$content = $content.Replace("MIRÃ" + [char]0x93 + " GANXETS REUS", "MIRÓ GANXETS REUS")
$content = $content.Replace("UNIÃ" + [char]0x93 + " ESPORTIVA SANT CUGAT", "UNIÓ ESPORTIVA SANT CUGAT")
$content = $content.Replace("LA LLEDONERA APE CERÃ MICA", "LA LLEDONERA APE CERÁMICA")

# Venue Details
$content = $content.Replace("pavellÃ" + [char]0xb3 + " municipal nÃºmero 1", "pavelló municipal número 1")
$content = $content.Replace("Sant Cugat del VallÃ" + [char]0xa8 + "s", "Sant Cugat del Vallès")
$content = $content.Replace("CastellÃ" + [char]0xb3 + "n de la Plana", "Castellón de la Plana")
$content = $content.Replace("CastellÃ" + [char]0xb3 + " de la Plana", "Castelló de la Plana")
$content = $content.Replace("Santa Eulalia del RÃ" + [char]0xad + "o", "Santa Eulalia del Río")
$content = $content.Replace("PABELLÃ" + [char]0x93 + "N CIUDAD DEPORTIVA", "PABELLÓN CIUDAD DEPORTIVA")

# Misc
$content = $content.Replace("INÃ" + [char]0x89 + "S ANDRÃ" + [char]0x89 + "S MARCO", "INÉS ANDRÉS MARCO")

[System.IO.File]::WriteAllText($path, $content, [System.Text.Encoding]::UTF8)
Write-Output "Successfully fixed encoding in rfetm.html"
