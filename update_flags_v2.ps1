$svg_ca = '<svg viewBox="0 0 9 6" xmlns="http://www.w3.org/2000/svg"><rect width="9" height="6" fill="#f1bf00"/><rect width="9" height="0.66" y="0.66" fill="#d32f2f"/><rect width="9" height="0.66" y="2.0" fill="#d32f2f"/><rect width="9" height="0.66" y="3.33" fill="#d32f2f"/><rect width="9" height="0.66" y="4.66" fill="#d32f2f"/></svg>'
$svg_es = '<svg viewBox="0 0 750 500" xmlns="http://www.w3.org/2000/svg"><rect width="750" height="500" fill="#c60b1e"/><rect width="750" height="250" y="125" fill="#ffc400"/></svg>'
$svg_en = '<svg viewBox="0 0 60 30" xmlns="http://www.w3.org/2000/svg"><path d="M0,0 v30 h60 v-30 z" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" stroke-width="4"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></svg>'

$new_switcher = @"
            <div class="lang-switcher">
                <a href="#" class="lang-icon" data-lang="ca" title="Català">
                    $svg_ca
                </a>
                <a href="#" class="lang-icon active" data-lang="es" title="Español">
                    $svg_es
                </a>
                <a href="#" class="lang-icon" data-lang="en" title="English">
                    $svg_en
                </a>
            </div>
"@

$pattern = '(?s)<div class="lang-switcher">.*?</div>'

Get-ChildItem *.html | ForEach-Object {
    $content = [System.IO.File]::ReadAllText($_.FullName, [System.Text.Encoding]::UTF8)
    if ($content -match $pattern) {
        $new_content = [regex]::Replace($content, $pattern, $new_switcher)
        [System.IO.File]::WriteAllText($_.FullName, $new_content, [System.Text.Encoding]::UTF8)
    }
}
