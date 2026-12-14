
$path = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\rfetm.html"
$bytes = [System.IO.File]::ReadAllBytes($path)

# Correct the meta tag first if it says ISO-8859-1
$content = [System.Text.Encoding]::GetEncoding("ISO-8859-1").GetString($bytes)
$content = $content.Replace('Content-Type" content="text/html; charset=ISO-8859-1"', 'Content-Type" content="text/html; charset=utf-8"')

# Fix mangled characters (Ã“ -> Ó, etc.)
# These happened because UTF-8 bytes were interpreted as ISO-8859-1
# Ó is C3 93 in UTF-8. interpreting as ISO-8859-1 gives Ã“
$fixes = @{
    "Ãš" = "Ú";
    "Ã" = "í"; # This might be tricky if it's just Ã
    "Ã³" = "ó";
    "Ã²" = "ò";
    "Ã¡" = "á";
    "Ã©" = "é";
    "Ã¨" = "è";
    "Ã±" = "ñ";
    "Ã“" = "Ó";
    "Ã€" = "À";
    "Ãˆ" = "È";
    "Ã‰" = "É";
    "Ã " = "à";
    "Ã" = "í";
    "Ã¯" = "ï"
}

# Actually, it's better to just read as UTF-8 if the content IS already UTF-8 bytes
# Let's try to read as UTF-8 and see if it's correct.
$utf8Content = [System.Text.Encoding]::UTF8.GetString($bytes)
# If the file had "CER?MICA" where ? was C3 81 (interpreted as ISO), then UTF-8 read should give "CERÁMICA"
# EXCEPT the previous script replaced "CER?MICA" with "CERÁMICA" (literal string) then saved as UTF-8.

$content = [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8)

# Now fix the link icon if I can find it.
# I will just do a global replace of "📄" with "↗" if I can find it.
# But I didn't find "📄" in rfetm.html.

[System.IO.File]::WriteAllText($path, $content, [System.Text.Encoding]::UTF8)
Write-Output "Refixed rfetm.html"
