$submenu = @'
            <li>
                <a href="teams.html" data-i18n="nav_teams">Equipos</a>
                <ul class="submenu">
                    <li><a href="teams.html#dhf">D. Honor Femenina</a></li>
                    <li><a href="teams.html#primf">Primera División Fem.</a></li>
                    <li><a href="teams.html#copaf">Copa Catalana Fem.</a></li>
                    <li><a href="teams.html#termn">Tercera Nacional Masc.</a></li>
                    <li><a href="teams.html#pref">Preferente</a></li>
                    <li><a href="teams.html#segb">Segunda B</a></li>
                    <li><a href="teams.html#tera">Tercera A</a></li>
                    <li><a href="teams.html#terb">Tercera B</a></li>
                    <li><a href="teams.html#quaa">4a "A" (G6)</a></li>
                    <li><a href="teams.html#quaab">4a "B" (G5)</a></li>
                    <li><a href="teams.html#vet4b">Veteranos 4a 'B'</a></li>
                </ul>
            </li>
'@

$oldPattern = '<li><a href="teams.html" data-i18n="nav_teams">Equipos Senior</a></li>\s*<li><a href="teams.html\?cat=vet" data-i18n="nav_veterans">Veteranos</a></li>'

Get-ChildItem -Filter *.html | ForEach-Object {
    $content = Get-Content $_.FullName -Raw
    $newContent = [regex]::Replace($content, $oldPattern, $submenu)
    
    if ($newContent -ne $content) {
        $newContent | Set-Content $_.FullName -Encoding utf8
        Write-Host "Updated $($_.Name)"
    } else {
        # Try individual line if the gap is different
        $oldPattern2 = '<li><a href="teams.html" data-i18n="nav_teams">[^<]+</a></li>'
        $newContent = [regex]::Replace($content, $oldPattern2, $submenu)
        
        $oldPattern3 = '<li><a href="teams.html\?cat=vet" data-i18n="nav_veterans">[^<]+</a></li>'
        $newContent = [regex]::Replace($newContent, $oldPattern3, "")
        
        if ($newContent -ne $content) {
            $newContent | Set-Content $_.FullName -Encoding utf8
            Write-Host "Updated (pattern 2) $($_.Name)"
        }
    }
}
