$files = @("next.html", "next_test.html")

foreach ($filePath in $files) {
    if (Test-Path $filePath) {
        $content = Get-Content -Path $filePath -Raw -Encoding UTF8

        $content = $content.Replace("ConcentraciÃ³n", "Concentración")
        $content = $content.Replace("â€¢", "•")
        $content = $content.Replace("CTT RubÃ­", "CTT Rubí")
        $content = $content.Replace("LluÃ¯sos de GrÃ cia", "Lluïsos de Gràcia")
        $content = $content.Replace("LLUÃ SOS DE GRÀCIA", "LLUÏSOS DE GRÀCIA")
        $content = $content.Replace("CTT VILANOVA DEL CAMÃ ", "CTT VILANOVA DEL CAMÍ")
        $content = $content.Replace("CatalÃ ", "Català")
        $content = $content.Replace("CTT JOSEP M. PALÃ‰S", "CTT JOSEP M. PALÉS")
        $content = $content.Replace("EspaÃ±ol", "Español")
        $content = $content.Replace("InformaciÃ³n", "Información")
        $content = $content.Replace("PrÃ³xima Jornada", "Próxima Jornada")
        $content = $content.Replace("Staff TÃ©cnico", "Staff Técnico")
        $content = $content.Replace("InstalÂ·lacions", "Instal·lacions")

        Set-Content -Path $filePath -Value $content -Encoding UTF8
        Write-Host "$filePath fixed successfully."
    }
}
