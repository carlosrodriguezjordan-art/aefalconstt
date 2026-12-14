$filepath = "next.html"
$lines = Get-Content -Path $filepath -Encoding UTF8

$target_block = @"
                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 15px;">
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
        </div>
"@

$newLines = @()
for ($i=0; $i -lt $lines.Length; $i++) {
    if ($i -ge 120 -and $i -le 123) {
        if ($i -eq 120) {
            $newLines += $target_block
        }
    } else {
        $newLines += $lines[$i]
    }
}

$out = $newLines -join "`n"
Set-Content -Path $filepath -Value $out -Encoding UTF8
Write-Host "Replaced lines 121-124 in next.html successfully."
