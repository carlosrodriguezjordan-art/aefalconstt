$path = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\js\dashboard_deflated.js"
$target = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\js\dashboard_scrubbed.js"

# Read as bytes to be sure
$bytes = [System.IO.File]::ReadAllBytes($path)
$list = New-Object System.Collections.Generic.List[byte]

# Looking for the byte that represents 'Ã­'. 
# Based on common mangling, it might be 0xAD or 0xC3 0xAD (UTF-8 for í).
# Let's just remove anything that isn't standard ASCII or the target characters we want.
# Actually, let's keep it simple: if it's very frequent, it's the corruption.

foreach ($b in $bytes) {
    # 173 is 0xAD (Soft Hyphen)
    # 237 is 0xED (part of some encodings)
    if ($b -ne 173 -and $b -ne 237) {
        $list.Add($b)
    }
}

[System.IO.File]::WriteAllBytes($target, $list.ToArray())
