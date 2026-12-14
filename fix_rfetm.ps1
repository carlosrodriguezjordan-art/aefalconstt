
$path = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\rfetm.html"
$bytes = [System.IO.File]::ReadAllBytes($path)

# Look for b'CER\xC3\x81MICA' (mangled UTF-8 in ISO-8859-1 file)
# In bytes: 43 45 52 C3 81 4D 49 43 41
$targetBytes = [byte[]](0x43, 0x45, 0x52, 0xC3, 0x81, 0x4D, 0x49, 0x43, 0x41)
# Correct UTF-8 for CERÁMICA: 43 45 52 C3 81 4D ... wait, UTF-8 for Á is C3 81.
# If the file is decoded as ISO-8859-1, C3 81 becomes Ã.
# If I write the file as UTF-8, I should just fix the text.

$content = [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::GetEncoding("ISO-8859-1"))
$fixed = $content.Replace("CER?MICA", "CERÁMICA")
[System.IO.File]::WriteAllText($path, $fixed, [System.Text.Encoding]::UTF8)
Write-Output "Fixed rfetm.html"
