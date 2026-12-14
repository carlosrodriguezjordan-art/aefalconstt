$content = Get-Content 'teams.html' -Raw
$content = [regex]::Replace($content, '<tr>(\s*<td class="pos">\d+<\/td>\s*<td>(?:<strong.*?>)?(?:<span.*?>)?.*FALCONS.*?)', '<tr class="highlight">$1')
Set-Content 'teams.html' $content -Encoding UTF8
