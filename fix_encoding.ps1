
$replacements = @{
    'CERMICA' = 'CERÁMICA';
    'CER?MICA' = 'CERÁMICA';
    'CERÃ MICA' = 'CERÁMICA';
    'CERáÂ MICA' = 'CERÁMICA';
    'LLU?SOS' = 'LLUÏSOS';
    'LLUÃ SOS' = 'LLUÏSOS';
    'Llusos' = 'Lluïsos';
    'LluÃ¯sos' = 'Lluïsos';
    'GRCIA' = 'GRÀCIA';
    'GRÃ€CIA' = 'GRÀCIA';
    'Grcia' = 'Gràcia';
    'GrÃ cia' = 'Gràcia';
    'RUB?' = 'RUBÍ';
    'RUBÃ ' = 'RUBÍ';
    'RUB' = 'RUBÍ';
    'PEÃ''A' = 'PEÑA';
    'PENA' = 'PEÑA';
    'ARBÃšCIES' = 'ARBÚCIES';
    'ARBsCIES' = 'ARBÚCIES';
    'MATARÃ“' = 'MATARÓ';
    'MATAR"' = 'MATARÓ';
    'TORELLÃ“' = 'TORELLÓ';
    'TORELL"' = 'TORELLÓ';
    'UNIÃ“' = 'UNIÓ';
    'UNI' = 'UNIÓ';
    'CASTELLGALÃ ' = 'CASTELLGALÍ';
    'CASTELLGAL?' = 'CASTELLGALÍ';
    'CASTELLGAL' = 'CASTELLGALÍ';
    'CAMÃ  EL VESTUARI' = 'CAMÍ EL VESTUARI';
    'CAM EL VESTUARI' = 'CAMÍ EL VESTUARI';
    'AÃ''AVINGO' = 'AÑAVINGO';
    'ðŸ“„' = '↗';
    'Ã°Å¸â€œ' = '↗';
    '📄' = '↗';
    '?? Ver Fuente Oficial' = '↗ Ver Fuente Oficial';
    'ðŸ“ž' = '📞';
    'âœ‰ï¸ ' = '✉️';
    'ðŸ“ ' = '📍';
    'TelÃ©fono' = 'Teléfono';
    'DirecciÃ³n' = 'Dirección';
    'famlia' = 'familia';
    'Mnim' = 'Mínim';
    'informaci' = 'informació';
    'Espaol' = 'Español';
    'EspaÃ±ol' = 'Español';
    'Catal' = 'Català';
    'CatalÃ ' = 'Català';
    'Prxima' = 'Próxima';
    'PrÃ³xima' = 'Próxima';
    'Staff TǸcnico' = 'Staff Técnico';
    'TelǸfono' = 'Teléfono';
    'nǧmero' = 'número'
}

Get-ChildItem -Path '.' -Filter '*.html' -Recurse | ForEach-Object {
    $content = Get-Content $_.FullName -Raw -Encoding UTF8
    $changed = $false
    foreach ($key in $replacements.Keys) {
        if ($content.Contains($key)) {
            $content = $content.Replace($key, $replacements[$key])
            $changed = $true
        }
    }
    if ($changed) {
        $content | Set-Content $_.FullName -Encoding UTF8
        Write-Host "Fixed: $($_.FullName)"
    }
}
