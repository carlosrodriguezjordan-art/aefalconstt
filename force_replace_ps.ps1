$files = @("next.html", "next_test.html", "teams.html", "copaf.html")

$target_block = @"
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
        $lines = Get-Content -Path $filePath -Encoding UTF8
        $newLines = @()
        $skip = 0
        $replaced = $false

        for ($i=0; $i -lt $lines.Length; $i++) {
            if ($skip -gt 0) {
                $skip--
                continue
            }
            if ($lines[$i] -match 'Concentración 6 • 18/04/2026 10:00' -and -not $replaced) {
                # We found the line that starts the card details
                # It's inside a div. We go back one line to the <div class="card" ...>
                # and skip next few lines
                # Wait, the card div might be exactly $lines[$i-1]
                if ($newLines[$newLines.Count-1] -match '<div class="card"') {
                    $newLines.RemoveAt($newLines.Count-1) # Remove the <div class="card">
                } elseif ($lines[$i] -match '<div class="card"') {
                    # It's on the same line
                }
                
                # We add the target block
                $newLines += $target_block
                
                # Now skip until we see </div></div> or equivalent.
                # Actually, the block in next.html is:
                # <div flex>...
                # <div flex>... </div>
                # </div>
                
                # So we skip the next two lines usually?
                $skip = 2
                $replaced = $false # If there are more we can replace them too, but $replaced=$true would only do it once. Let's say $true
                $replaced = $true
            } else {
                $newLines += $lines[$i]
            }
        }
        
        # Write back line by line, then string replace the broken chars globally
        $out = $newLines -join "`n"
        $out = $out.Replace('LluÃ¯sos de GrÃ cia', 'Lluïsos de Gràcia')
        Set-Content -Path $filePath -Value $out -Encoding UTF8
        Write-Host "Updated $($filePath)"
    }
}
