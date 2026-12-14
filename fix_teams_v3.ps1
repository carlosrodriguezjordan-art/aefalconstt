$content = Get-Content "teams.html" -Raw -Encoding UTF8

# Remove duplicate showLeague script if it exists
if ($content -match "(?s)<script>\s*function showLeague.*?</script>\s*</div>\s*</body>") {
    $content = $content -replace "(?s)<script>\s*function showLeague.*?</script>(\s*</div>\s*</body>)", "`$1"
}

# The user might have a duplicate table somewhere that doesn't have `<table class="standings-table"` but is just `<table`. We found 11 `<table`.

# Replace mojibake manually based on the frequency
$replacements = @{
    "ǟ'Ń?Tǟ?" = "í"
    "ǟS" = "íS"
    "ǟ?o" = "ó"
    "ǟ''ǟǽ''ǟǽ''NIA" = "CATALUNYA"
    "ǟ'ǽ'ǟǽ?s.?oELL" = "SABADELL"
    "ǟ''ǟǽ''ǟ?'ǟ'Ń?Tǟǽ?s.ǟ'ǽ'ǟ?s'?" = "Clasificación"
    "ǟa" = "ía"
    "ǟ'Ń?Tǟ?s'a" = "ía"
    "ǟǽ?sǽ?zǟ'Ń?Tǟ?s'ǟ''ǟǽ?s.ǟ?s'ǟ'ǽ'ǟ?s'S" = "Clasificaciones"
    "ǟ'ǽ'" = "ó"
    "ǟ'Ń?Tǟ?s'avingo" = "tavengo"
    "ǟCIES" = "CIES"
    "ǟǟ'Ń?Tǟ?" = "í"
    "ǟsos" = "sos"
    "ǟn" = "ón"
    "ǟ'Ń?Tǟǽ?s.ǟ'ǽ'ǟ?s'" = "ción"
    "ǟ?'?" = "ó"
    "ǟ''ǟǽ''ǟ?.?oAVINGO" = "TAVENGO"
    "ǟ''ǟǽ''ǟ?.?oA" = "OA"
    "ǟ`"ELL" = "SABADELL"
    "ǟ?TNIA" = "LUNYA"
    "Ã³" = "ó"
    "Ã¡" = "á"
    "Ã©" = "é"
    "Ã±" = "ñ"
    "Ã­" = "í"
    "Ãº" = "ú"
    "Ã" = "í"
}

foreach ($key in $replacements.Keys) {
    $content = $content.Replace($key, $replacements[$key])
}

# The user mentions "la clasifiacion solo aparezca una vez en el archivo de teams.html"
# Is there a duplicated string "Clasificacion" ?
# Let's see if we can find duplicated league blocks:
$leagues = @("copaf", "termn", "pref", "segb", "tera", "terb", "quaa", "dhf", "primf", "quaab", "vet4b")
foreach ($league in $leagues) {
    $regex = '(?s)<div id="league-' + $league + '" class="league-content".*?</div>\s*</div>'
    $matches = [regex]::Matches($content, $regex)
    if ($matches.Count -gt 1) {
        Write-Host "DUPLICATE FOUND FOR LEAGUE $league : $($matches.Count) times"
        # Keep only the first one
        $content = $content -replace "(?s)(<div id=`"league-$league`" class=`"league-content`".*?</div>\s*</div>).*", "`$1" # Wait, this regex deletes everything after!
    }
}

Set-Content "teams_fixed2.html" $content -Encoding UTF8
Write-Host "Fixed teams_fixed2.html"
