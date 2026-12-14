
$root = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons"
$files = Get-ChildItem -Path $root -Filter *.html -Recurse

foreach ($file in $files) {
    if ($file.FullName.Contains(".system_generated")) { continue }
    
    $bytes = [System.IO.File]::ReadAllBytes($file.FullName)
    $hex = [System.BitConverter]::ToString($bytes)
    
    # 1. UNIÃ" (55-4E-49-C3-93)
    if ($hex.Contains("55-4E-49-C3-93")) {
        $hex = $hex.Replace("55-4E-49-C3-93", "55-4E-49-C3-93") # It's already UNIÓ
    }

    # 2. CERÃ MICA (Often C3-81 is misread as C3-A1 or space is inserted)
    # CERÃ MICA (43-45-52-C3-20-4D-49-43-41)
    if ($hex.Contains("43-45-52-C3-20-4D-49-43-41")) {
        $hex = $hex.Replace("43-45-52-C3-20-4D-49-43-41", "43-45-52-C3-81-4D-49-43-41")
    }

    # 3. â†— (C3-A2-E2-80-A0-E2-80-94) -> ↗ (E2-86-97)
    if ($hex.Contains("C3-A2-E2-80-A0-E2-80-94")) {
        $hex = $hex.Replace("C3-A2-E2-80-A0-E2-80-94", "E2-86-97")
    }

    $newBytes = $hex.Split('-') | ForEach-Object { [System.Convert]::ToByte($_, 16) }
    [System.IO.File]::WriteAllBytes($file.FullName, $newBytes)
}
Write-Output "Done"
