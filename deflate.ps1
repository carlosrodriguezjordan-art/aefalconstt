$path = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\js\dashboard.js"
$target = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\js\dashboard_deflated.js"

$bytes = [System.IO.File]::ReadAllBytes($path)
$list = New-Object System.Collections.Generic.List[byte]

foreach ($b in $bytes) {
    if ($b -ne 0 -and $b -ne 255 -and $b -ne 254) {
        $list.Add($b)
    }
}

[System.IO.File]::WriteAllBytes($target, $list.ToArray())
