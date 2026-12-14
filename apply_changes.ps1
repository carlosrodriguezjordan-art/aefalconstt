$utf8 = [System.Text.Encoding]::UTF8
$content = [System.IO.File]::ReadAllText('teams.html', $utf8)
$tera = [System.IO.File]::ReadAllText('tera.html', $utf8)

# Replace old TERA block
$startMarker = '<!-- TERCERA A (Grup 1) -->'
$endMarker = '<!-- TERCERA B (Grup 1) -->'

$startIdx = $content.IndexOf($startMarker)
$endIdx = $content.IndexOf($endMarker)

if ($startIdx -ge 0 -and $endIdx -gt $startIdx) {
    $before = $content.Substring(0, $startIdx)
    $after = $content.Substring($endIdx)
    
    # Check if there is a SECOND league-tera after the replacement point
    $secondTeraIdx = $after.IndexOf('league-tera')
    
    $content = $before + $tera + "`r`n`r`n            " + $after
    [System.IO.File]::WriteAllText('teams.html', $content, $utf8)
    Write-Output "SUCCESS: Replaced first TERA block at position $startIdx (end at $endIdx)"
    
    if ($secondTeraIdx -ge 0) {
        Write-Output "WARNING: Found second league-tera reference at offset $secondTeraIdx in remaining content - needs cleanup"
    }
} else {
    Write-Output "ERROR: Could not find markers. Start=$startIdx End=$endIdx"
}

# Verify no duplicates
$content2 = [System.IO.File]::ReadAllText('teams.html', $utf8)
$count = ([regex]::Matches($content2, 'league-tera')).Count
Write-Output "Total league-tera occurrences: $count"
