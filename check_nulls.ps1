$bytes = [System.IO.File]::ReadAllBytes("c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\js\dashboard_clean.js")
$nullCount = 0
foreach ($b in $bytes) {
    if ($b -eq 0) { $nullCount++ }
}
"Null count: $nullCount"
"Total bytes: $($bytes.Length)"
