$file = "teams_fixed2.html"
$content = Get-Content $file -Raw -Encoding UTF8

# Remove redundant script
$redundantScript = @'
            <script>
                function showLeague(event, id) {
                    // Hide all league contents
                    document.querySelectorAll('.league-content').forEach(el => el.style.display = 'none');
                    // Show target content
                    document.getElementById('league-' + id).style.display = 'block';
                    
                    // Update active button
                    document.querySelectorAll('.league-btn').forEach(btn => btn.classList.remove('active'));
                    event.currentTarget.classList.add('active');
                }
            </script>
'@

# We need to escape special characters for regex if we use -replace with regex
# But here we can use .Replace if we have the exact string
# However, white spaces can be tricky.

# Let's use a simpler approach: Find by line content and remove.
$lines = Get-Content $file -Encoding UTF8
$newLines = New-Object System.Collections.Generic.List[string]
$skip = $false

for ($i=0; $i -lt $lines.Count; $i++) {
    $line = $lines[$i]
    
    if ($line -match "function showLeague\(event, id\)") {
        $skip = $true
    }
    
    if ($skip) {
        if ($line -match "</script>") {
            $skip = $false
            continue
        }
        continue
    }
    
    # Fix footer mojibake
    if ($line -match "Todos los derechos reservados") {
        $line = '        <p class="text-gray" style="margin-top: 10px;" data-i18n="footer_rights">© 2026 Todos los derechos reservados.</p>'
    }
    
    # Remove excessive empty lines at end
    if ($i -gt ($lines.Count - 25) -and [string]::IsNullOrWhiteSpace($line)) {
        continue
    }

    $newLines.Add($line)
}

Set-Content $file -Value $newLines -Encoding UTF8
Write-Host "Cleanup done."
