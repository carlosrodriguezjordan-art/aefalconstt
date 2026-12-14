$target = "teams.html"
$content = Get-Content $target -Raw -Encoding UTF8

# Function to get the INNER content of the league div from source files
function Get-LeagueInner($file, $id) {
    if (Test-Path $file) {
        $c = Get-Content $file -Raw
        # Remove any leading/trailing junk and find the div with the id
        if ($c -match "(?s)<div id=`"$id`".*?>(.*)</div>\s*$") {
            return $matches[1]
        }
        # Fallback: if no ID match, just take everything between first <div> and last </div>
        if ($c -match "(?s)<div.*?>(.*)</div>\s*$") {
            return $matches[1]
        }
    }
    return "<!-- Content for $id not found in $file -->"
}

$leagues = @(
    @('dhf', 'dhf.html'),
    @('primf', 'primf.html'),
    @('copaf', 'copaf.html'),
    @('termn', 'termn.html'),
    @('pref', 'table_9.html'),
    @('segb', 'segb.html'),
    @('tera', 'tera.html'),
    @('terb', 'terb.html'),
    @('quaa', 'quaa.html'),
    @('quaab', 'teams_fixed2.html'),
    @('vet4b', 'vet4b.html')
)

$newLeaguesHtml = ""
foreach ($l in $leagues) {
    $id = "league-" + $l[0]
    $file = $l[1]
    
    $inner = Get-LeagueInner $file $id
    $newLeaguesHtml += "<div id=`"$id`" class=`"league-content`" style=`"margin-top: 40px; display: none;`" data-source=`"$file`">`n"
    $newLeaguesHtml += $inner
    $newLeaguesHtml += "`n</div><!-- end $id -->`n`n"
}

$headerPart = $content.Substring(0, $content.IndexOf("<!-- COPA CATALANA FEMENINA"))
$footerPart = $content.Substring($content.IndexOf("<footer>"))

$finalContent = $headerPart + $newLeaguesHtml + $footerPart

# Master Mojibake Cleanup
$finalContent = $finalContent -replace 'Ã¢â‚¬Â¢', '•'
$finalContent = $finalContent -replace 'Ã¢â‚¬â„¢', "'"
$finalContent = $finalContent -replace 'Ã¡', 'á'
$finalContent = $finalContent -replace 'Ã³', 'ó'
$finalContent = $finalContent -replace 'Ãº', 'ú'
$finalContent = $finalContent -replace 'Ã©', 'é'
$finalContent = $finalContent -replace 'Ã±', 'ñ'
$finalContent = $finalContent -replace 'Ã', 'à'

Set-Content $target -Value $finalContent -Encoding UTF8
Write-Host "Reconstruction V2 completed."
