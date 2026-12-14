$content = Get-Content 'teams.html' -Raw -Encoding UTF8

$depth = 0
$lines = $content -split "`r?`n"
for ($i = 0; $i -lt $lines.Count; $i++) {
    $line = $lines[$i]
    $openCount = ([regex]::Matches($line, '<div\b[^>]*>')).Count
    $closeCount = ([regex]::Matches($line, '</div>')).Count
    
    $depth += ($openCount - $closeCount)
    
    if ($depth -lt 0) {
        Write-Host "Found extra </div> on line $($i+1): $line"
        $depth = 0 # reset to continue finding
    }
}
Write-Host "Final depth: $depth"
