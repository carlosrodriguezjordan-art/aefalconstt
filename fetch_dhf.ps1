$url = "https://rfetm.es/resultados/2025-2026/view.php?liga=Mg==&grupo=2&subgrupo=S&jornada=0&sexo=F"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$response = Invoke-WebRequest -Uri $url -UseBasicParsing
$content = $response.Content

Set-Content "c:\Users\acer\.gemini\antigravity\scratch\ae-falcons\dhf_raw.html" -Value $content -Encoding UTF8
Write-Host "Saved raw HTML"
