
$path = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\rfetm.html"
$content = [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8)
$fixed = $content.Replace("LA LLEDONERA APE CERÃ MICA", "LA LLEDONERA APE CERÁMICA")
$fixed = $fixed.Replace("UNIÃ“ ESPORTIVA SANT CUGAT", "UNIÓ ESPORTIVA SANT CUGAT")
$fixed = $fixed.Replace("pavellÃ³ municipal nÃºmero 1", "pavelló municipal número 1")
$fixed = $fixed.Replace("Sant Cugat del VallÃ¨s", "Sant Cugat del Vallès")
$fixed = $fixed.Replace("CastellÃ³n de la Plana", "Castellón de la Plana")
$fixed = $fixed.Replace("CastellÃ³ de la Plana", "Castelló de la Plana")
$fixed = $fixed.Replace("CastellÃ³n", "Castellón")
$fixed = $fixed.Replace("PABELLÃ“N CIUDAD DEPORTIVA", "PABELLÓN CIUDAD DEPORTIVA")

[System.IO.File]::WriteAllText($path, $fixed, [System.Text.Encoding]::UTF8)
Write-Output "Fixed rfetm.html multiple strings"
