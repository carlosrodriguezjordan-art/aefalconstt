$files = @("index.html", "teams.html", "coaches.html", "activities.html", "info.html", "login.html")
$baseDir = "c:\Users\acer\.gemini\antigravity\scratch\ae-falcons\"
$encANSI = [System.Text.Encoding]::GetEncoding(1252)
$encUTF8 = [System.Text.Encoding]::UTF8

foreach ($f in $files) {
    $path = Join-Path $baseDir $f
    if (Test-Path $path) {
        $corruptText = [System.IO.File]::ReadAllText($path, $encUTF8)
        $restoredBytes = $encANSI.GetBytes($corruptText)
        [System.IO.File]::WriteAllBytes($path, $restoredBytes)
        Write-Host "Restored $f"
    }
}
