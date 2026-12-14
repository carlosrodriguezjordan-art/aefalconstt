$content = Get-Content 'teams.html' -Raw -Encoding UTF8

# Define replacements for common mojibake found in the user's edits
$replacements = @{
    'MIRÃ“' = 'MIRÓ'
    'GANXETS' = 'GANXETS'
    'LLUÃ SOS' = 'LLUÏSOS'
    'GRÃ€CIA' = 'GRÀCIA'
    'NATACIÃ“' = 'NATACIÓ'
    'RUBÃ' = 'RUBÍ'
    'ARBÃšCIES' = 'ARBÚCIES'
    'Ã¢â€ â€”' = ''
    'ConcentraciÃ³n' = 'Concentración'
    'PrÃ³xima' = 'Próxima'
    'ClasificaciÃ³n' = 'Clasificación'
    'Ã­Â©' = '©'
}

foreach ($key in $replacements.Keys) {
    $content = $content -replace $key, $replacements[$key]
}

Set-Content 'teams.html' -Value $content -Encoding UTF8
Write-Host "Cleaned up all names and mojibake."
