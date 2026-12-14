$file = "c:\Users\acer\.gemini\antigravity\scratch\ae-falcons\teams.html"
$content = Get-Content $file -Raw

$start = "<!-- PRIMERA DIVISION FEMENINA (Grup 3) -->"
$end = "<!-- CUARTA A B (Grup 5) -->"

$idxStart = $content.IndexOf($start)
$idxEnd = $content.IndexOf($end)

if ($idxStart -ge 0 -and $idxEnd -gt $idxStart) {
    $pre = $content.Substring(0, $idxStart)
    $block = $content.Substring($idxStart, $idxEnd - $idxStart)
    $post = $content.Substring($idxEnd)

    $block = $block -replace "Jornada ", "Concentración "
    $block = $block -replace "Pendiente • 25/04/2026", "Concentración 6 • 25/04/2026"
    $block = $block -replace "Pendiente • 26/04/2026", "Concentración 6 • 26/04/2026"

    $newContent = $pre + $block + $post
    Set-Content $file $newContent -Encoding UTF8
    Write-Host "Success"
} else {
    Write-Host "Markers not found"
}
