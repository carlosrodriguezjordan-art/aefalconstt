$Utf8NoBom = New-Object System.Text.UTF8Encoding $False
$linesTeams = [System.IO.File]::ReadAllLines("$pwd\teams.html")
$linesClean = [System.IO.File]::ReadAllLines("$pwd\teams_clean.html")

$linesToCopy = $linesTeams[693..822]
$newLines = @()
$newLines += $linesClean[0..693]
$newLines += $linesToCopy
$newLines += $linesClean[812..($linesClean.Length - 1)]

[System.IO.File]::WriteAllLines("$pwd\teams_clean.html", [string[]]$newLines, $Utf8NoBom)
Write-Host "Replaced lines 695-812 in teams_clean.html with lines 694-823 from teams.html"
