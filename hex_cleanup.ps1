
$root = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons"
$files = Get-ChildItem -Path $root -Filter *.html -Recurse

foreach ($file in $files) {
    if ($file.FullName.Contains(".system_generated")) { continue }
    
    $bytes = [System.IO.File]::ReadAllBytes($file.FullName)
    $hex = [System.BitConverter]::ToString($bytes)
    
    # Define replacements in HEX to avoid PS parser breaking
    $replacements = @{
        # CERÃ MICA (C3-83-C2-81) -> CERÁMICA (C3-81)
        "C3-83-C2-81" = "C3-81"
        # CERÃ MICA (C3-83-20) -> CERÁMICA (C3-81)
        "C3-83-20" = "C3-81"
        # UNIÃ“ (C3-83-C2-93) -> UNIÓ (C3-93)
        "C3-83-C2-93" = "C3-93"
        # PABELLÃ“N (C3-83-C2-93) -> PABELLÓN (C3-93)
        # â†— (C3-A2-E2-80-A0-E2-80-94) -> ↗ (E2-86-97)
        "C3-A2-E2-80-A0-E2-80-94" = "E2-86-97"
        # Standard Mojibake: Ã³ (C3-83-C2-B3) -> ó (C3-B3)
        "C3-83-C2-B3" = "C3-B3"
        # Ã¡ (C3-83-C2-A1) -> á (C3-A1)
        "C3-83-C2-A1" = "C3-A1"
        # Ã© (C3-83-C2-A9) -> é (C3-A9)
        "C3-83-C2-A9" = "C3-A9"
        # Ã­ (C3-83-C2-AD) -> í (C3-AD)
        "C3-83-C2-AD" = "C3-AD"
        # Ã± (C3-83-C2-B1) -> ñ (C3-B1)
        "C3-83-C2-B1" = "C3-B1"
    }

    foreach ($target in $replacements.Keys) {
        if ($hex.Contains($target)) {
            $hex = $hex.Replace($target, $replacements[$target])
        }
    }

    $newBytes = $hex.Split('-') | ForEach-Object { [System.Convert]::ToByte($_, 16) }
    [System.IO.File]::WriteAllBytes($file.FullName, $newBytes)
}
Write-Output "Binary cleanup done"
