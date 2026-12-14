
$path = "c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\rfetm.html"
$bytes = [System.IO.File]::ReadAllBytes($path)
$string = [System.Text.Encoding]::GetEncoding("ISO-8859-1").GetString($bytes)
$index = $string.IndexOf("LLEDONERA")
if ($index -ne -1) {
    $start = [Math]::Max(0, $index - 50)
    $len = [Math]::Min($string.Length - $start, 150)
    $snippet = $string.Substring($start, $len)
    Write-Output "Snippet (ISO-8859-1): $snippet"
    
    # Check specifically for CERÁMICA or mangled versions
    $cerIdx = $string.IndexOf("CER", $index)
    if ($cerIdx -ne -1) {
        $cerSnippet = $string.Substring($cerIdx, 20)
        Write-Output "CER Snippet: $cerSnippet"
        $hex = ""
        for ($i=0; $i -lt 10; $i++) {
            $hex += "{0:X2} " -f $bytes[$cerIdx + $i]
        }
        Write-Output "Hex bytes from CER: $hex"
    }
} else {
    Write-Output "LLEDONERA not found"
}
