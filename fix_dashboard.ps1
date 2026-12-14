$path = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\js\dashboard.js"
$content = Get-Content -Path $path -Raw

# 1. Fix the double single-quotes introduced by Add-Content
$content = $content -replace "''", "'"

# 2. Fix the mangled team name quotes
$content = $content -replace "'4a \\A\\ (Grup 6)'", "'4a `"A`" (Grup 6)'"
$content = $content -replace "'4a \\B\\ (Grup 5)'", "'4a `"B`" (Grup 5)'"

# 3. Fix the missing quotes for Pau D'angelo (if applicable)
$content = $content -replace "\\Pau Dangelo\\", "'Pau D\'angelo'"

# 4. Cleanup common encoding artifacts (best effort)
$content = $content -replace "", "í"

# 5. Save back as UTF-8
[System.IO.File]::WriteAllText($path, $content, [System.Text.Encoding]::UTF8)
