$file = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\js\dashboard_recovered.js"
$target = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\js\dashboard_clean.js"

$bytes = [System.IO.File]::ReadAllBytes($file)
$newBytes = New-Object System.Collections.Generic.List[byte]

foreach ($b in $bytes) {
    # Filter out:
    # 173 (0xAD) - Soft Hyphen
    # 237 (0xED) - Common mangled character
    # 194 (0xC2) - Successive UTF-8 lead byte often found in mangled files
    if ($b -ne 173 -and $b -ne 237 -and $b -ne 194) {
        $newBytes.Add($b)
    }
}

[System.IO.File]::WriteAllBytes($target, $newBytes.ToArray())
"Cleaned file created at $target"
