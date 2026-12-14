$text = Get-Content 'teams.html' -Raw -Encoding UTF8
$bytes = [System.Text.Encoding]::GetEncoding(1252).GetBytes($text)
$original = [System.Text.Encoding]::UTF8.GetString($bytes)
Set-Content 'teams.html' $original -Encoding UTF8
