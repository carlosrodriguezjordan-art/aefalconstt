$file = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\js\dashboard.js"
$target = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\js\dashboard_ascii.js"

$bytes = [System.IO.File]::ReadAllBytes($file)
$clean = New-Object System.Collections.Generic.List[byte]

foreach ($b in $bytes) {
    # Keep printable ASCII (32-126), LF (10), CR (13), HT (9)
    if (($b -ge 32 -and $b -le 126) -or $b -eq 10 -or $b -eq 13 -or $b -eq 9) {
        $clean.Add($b)
    }
}

[System.IO.File]::WriteAllBytes($target, $clean.ToArray())
"Sanitized to ASCII-only (mostly). Size: $($clean.Count) bytes."
