$htmlFiles = Get-ChildItem -Path . -Filter *.html | Where-Object { $_.Name -ne "firebase_setup.html" }
$navLinkToAdd = '            <li><a href="index.html#news" data-i18n="nav_news">Noticias</a></li>'
$pattern = '(<li><a href="index\.html" data-i18n="nav_home">Inicio</a></li>)'

foreach ($file in $htmlFiles) {
    $content = Get-Content -Path $file.FullName -Raw -Encoding UTF8
    if ($content -match $pattern -and $content -notmatch 'data-i18n="nav_news"') {
        $newContent = $content -replace $pattern, "`$1`n$navLinkToAdd"
        Set-Content -Path $file.FullName -Value $newContent -Encoding UTF8
        Write-Host "Updated $($file.Name)"
    }
}

$jsFile = "js\public.js"
if (Test-Path $jsFile) {
    $jsContent = Get-Content -Path $jsFile -Raw -Encoding UTF8
    if ($jsContent -notmatch "'nav_news'") {
        $jsContent = $jsContent -replace "'nav_home': 'Inici',", "'nav_home': 'Inici',`n        'nav_news': 'Notícies',"
        $jsContent = $jsContent -replace "'nav_home': 'Inicio',", "'nav_home': 'Inicio',`n        'nav_news': 'Noticias',"
        $jsContent = $jsContent -replace "'nav_home': 'Home',", "'nav_home': 'Home',`n        'nav_news': 'News',"
        Set-Content -Path $jsFile -Value $jsContent -Encoding UTF8
        Write-Host "Updated js\public.js"
    }
}
