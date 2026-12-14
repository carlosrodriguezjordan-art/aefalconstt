
$root = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons"
$files = Get-ChildItem -Path $root -Filter *.html -Recurse

function Fix-File($filePath) {
    $bytes = [System.IO.File]::ReadAllBytes($filePath)
    $hex = [System.BitConverter]::ToString($bytes)
    
    # 1. CERÂ MICA -> CERÁMICA
    # CER (43-45-52)
    # Ã (C3)
    #   (20)
    # M (4D)
    # I (49)
    # C (43)
    # A (41)
    # Replace C3-20 with C3-81 (Á)
    if ($hex.Contains("43-45-52-C3-20-4D-49-43-41")) {
        $hex = $hex.Replace("43-45-52-C3-20-4D-49-43-41", "43-45-52-C3-81-4D-49-43-41")
    }
    
    # 2. UNIÃ“ -> UNIÓ (55-4E-49-C3-93)
    if ($hex.Contains("55-4E-49-C3-93")) {
        # Already correct UTF-8? Only if C3-93 is there. 
        # If mangled, it's often C3-A2-E2-80-A0...
    }
    
    # 3. ICON â†— -> ↗ (E2-86-97)
    # Mangled â†— is often C3-A2-E2-80-A0-E2-80-94
    if ($hex.Contains("C3-A2-E2-80-A0-E2-80-94")) {
        $hex = $hex.Replace("C3-A2-E2-80-A0-E2-80-94", "E2-86-97")
    }
    
    $newBytes = $hex.Split('-') | ForEach-Object { [System.Convert]::ToByte($_, 16) }
    [System.IO.File]::WriteAllBytes($filePath, $newBytes)
}

foreach ($file in $files) {
    if ($file.FullName.Contains(".system_generated")) { continue }
    Fix-File $file.FullName
    Write-Output "Processed: $($file.Name)"
}
