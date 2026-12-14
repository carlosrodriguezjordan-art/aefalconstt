
$path = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\rfetm.html"
$content = [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8)

# Team Names
$content = $content.Replace("MIRÃ“ GANXETS REUS", "MIRÓ GANXETS REUS")
$content = $content.Replace("UNIÃ“ ESPORTIVA SANT CUGAT", "UNIÓ ESPORTIVA SANT CUGAT")
$content = $content.Replace("LA LLEDONERA APE CERÃ MICA", "LA LLEDONERA APE CERÁMICA")

# Venue Details
$content = $content.Replace("pavellÃ³ municipal nÃºmero 1", "pavelló municipal número 1")
$content = $content.Replace("Sant Cugat del VallÃ¨s", "Sant Cugat del Vallès")
$content = $content.Replace("CastellÃ³n de la Plana", "Castellón de la Plana")
$content = $content.Replace("CastellÃ³ de la Plana", "Castelló de la Plana")
$content = $content.Replace("Santa Eulalia del RÃ­o", "Santa Eulalia del Río")
$content = $content.Replace("PABELLÃ“N CIUDAD DEPORTIVA", "PABELLÓN CIUDAD DEPORTIVA")

# Misc
$content = $content.Replace("INÃ‰S ANDRÃ‰S MARCO", "INÉS ANDRÉS MARCO")

[System.IO.File]::WriteAllText($path, $content, [System.Text.Encoding]::UTF8)
Write-Output "Successfully fixed encoding in rfetm.html"
