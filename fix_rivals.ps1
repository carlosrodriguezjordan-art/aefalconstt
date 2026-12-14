$files = @("teams.html", "next.html", "next_test.html", "copaf.html")

$replacementText = @"
<div class="card" style="padding: 15px; border-left: 4px solid #555; background: rgba(0,0,0,0.2);">
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;"><span>Concentración 6 • 18/04/2026 10:00</span><span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Visitante</span></div>
                <div style="display: flex; justify-content: space-between; align-items: center;"><strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">Lluïsos de Gràcia</strong><span style="font-size: 1.2rem; font-weight: bold; color: #999; white-space: nowrap;">-</span></div>
            </div>
            <div class="card" style="padding: 15px; border-left: 4px solid #555; background: rgba(0,0,0,0.2);">
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;"><span>Concentración 6 • 18/04/2026 12:00</span><span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Visitante</span></div>
                <div style="display: flex; justify-content: space-between; align-items: center;"><strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">CTT Vilassar B</strong><span style="font-size: 1.2rem; font-weight: bold; color: #999; white-space: nowrap;">-</span></div>
            </div>
            <div class="card" style="padding: 15px; border-left: 4px solid #555; background: rgba(0,0,0,0.2);">
                <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;"><span>Concentración 6 • 18/04/2026 16:00</span><span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Local</span></div>
                <div style="display: flex; justify-content: space-between; align-items: center;"><strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">El Centre-NYX</strong><span style="font-size: 1.2rem; font-weight: bold; color: #999; white-space: nowrap;">-</span></div>
            </div>
"@

foreach ($filePath in $files) {
    if (Test-Path $filePath) {
        $content = Get-Content -Path $filePath -Raw -Encoding UTF8
        
        $content = $content.Replace("LluÃ¯sos de GrÃ cia", "Lluïsos de Gràcia")
        
        $pattern = '(?s)<div class="card" style="padding: 15px; border-left: 4px solid #555; background: rgba\(0,0,0,0\.2\);">\s*<div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0\.8rem; color: #888;"><span>Concentración 6 • 18/04/2026 10:00</span><span style="text-transform: uppercase; font-size: 0\.7rem; letter-spacing: 1px;">Visitante</span></div>\s*<div style="display: flex; justify-content: space-between; align-items: center;"><strong style="color: white; font-size: 0\.95rem; line-height: 1\.2; padding-right: 10px;">Lluïsos de Gràcia</strong><span style="font-size: 1\.2rem; font-weight: bold; color: #999; white-space: nowrap;">-</span></div>\s*</div>'
        
        # Only replace if matches pattern, preventing duplication if run twice
        if ($content -match $pattern -and ($content -notmatch "CTT Vilassar B" -or $filePath -eq "next.html" -or $filePath -eq "next_test.html" -or ($filePath -eq "teams.html" -and $content -notmatch 'Concentración 6 • 18/04/2026 12:00'))) {
			$newContent = $content -replace $pattern, $replacementText
            $content = $newContent
        }

        Set-Content -Path $filePath -Value $content -Encoding UTF8
        Write-Host "$filePath fixed successfully."
    }
}
