$content = Get-Content 'teams.html' -Raw -Encoding UTF8

function ExtractLeagueContent($filePath, $leagueId) {
    if (Test-Path $filePath) {
        $c = Get-Content $filePath -Raw
        # Find the div with the specific ID and extract its inner HTML or the whole div
        # We want the content INSIDE the div id="league-..."
        if ($c -match "(?s)<div id=`"$leagueId`".*?>(.*?)</div>\s*<script>") {
            return $matches[1]
        }
        elseif ($c -match "(?s)<div id=`"$leagueId`".*?>(.*?)</div>\s*$") {
            return $matches[1]
        }
        elseif ($c -match "(?s)<div id=`"$leagueId`".*?>(.*?)</div>") {
            return $matches[1]
        }
    }
    return $null
}

$mapping = @{
    'league-copaf' = 'copaf.html'
    'league-segb' = 'segb.html'
    'league-tera' = 'tera.html'
    'league-terb' = 'terb.html'
    'league-quaa' = 'quaa.html'
    'league-dhf' = 'dhf.html'
    'league-primf' = 'primf.html'
    'league-vet4b' = 'vet4b.html'
}

# 1. Update from individual files
$mapping.GetEnumerator() | ForEach-Object {
    $id = $_.Key
    $file = $_.Value
    $inner = ExtractLeagueContent $file $id
    if ($inner) {
        $pattern = '(?s)<div id="' + $id + '"[^>]*>.*?</div>'
        $replacement = '<div id="' + $id + '" class="league-content" style="margin-top: 40px; display: none;">' + $inner + '</div>'
        $content = [regex]::Replace($content, $pattern, $replacement)
    }
}

# 2. Update league-quaab from teams_fixed2.html
$quaab_inner = ExtractLeagueContent 'teams_fixed2.html' 'league-quaab'
if ($quaab_inner) {
    $pattern = '(?s)<div id="league-quaab"[^>]*>.*?</div>'
    $replacement = '<div id="league-quaab" class="league-content" style="margin-top: 40px; display: none;">' + $quaab_inner + '</div>'
    $content = [regex]::Replace($content, $pattern, $replacement)
}

# 3. Update league-termn with the Jornada 20 data (Manual inject to ensure accuracy)
$termn_table = @"
                    <table class="standings-table" style="font-size: 0.95rem;">
                        <thead>
                            <tr><th class="pos">Pos</th><th>Equip</th><th style="text-align: center;">EJ</th><th style="text-align: center;">EG</th><th style="text-align: center;">EP</th><th style="text-align: center;">PF</th><th style="text-align: center;">PC</th><th style="text-align: center;">Pts</th></tr>
                        </thead>
                        <tbody>
                            <tr><td class="pos">1</td><td>CTT OLOT - FAIBO</td><td style="text-align: center;">20</td><td style="text-align: center;">16</td><td style="text-align: center;">4</td><td style="text-align: center;">81</td><td style="text-align: center;">44</td><td style="text-align: center;"><strong>32</strong></td></tr>
                            <tr><td class="pos">2</td><td>CTT BARCELONA</td><td style="text-align: center;">20</td><td style="text-align: center;">15</td><td style="text-align: center;">5</td><td style="text-align: center;">79</td><td style="text-align: center;">46</td><td style="text-align: center;"><strong>30</strong></td></tr>
                            <tr><td class="pos">3</td><td>CTT VILABLAREIX SFY</td><td style="text-align: center;">20</td><td style="text-align: center;">13</td><td style="text-align: center;">7</td><td style="text-align: center;">81</td><td style="text-align: center;">44</td><td style="text-align: center;"><strong>26</strong></td></tr>
                            <tr><td class="pos">4</td><td>C.T.T. LA BISBAL</td><td style="text-align: center;">20</td><td style="text-align: center;">13</td><td style="text-align: center;">7</td><td style="text-align: center;">72</td><td style="text-align: center;">54</td><td style="text-align: center;"><strong>26</strong></td></tr>
                            <tr><td class="pos">5</td><td>FALCONS SBD - SMATSA AGORA GRUP</td><td style="text-align: center;">20</td><td style="text-align: center;">12</td><td style="text-align: center;">8</td><td style="text-align: center;">67</td><td style="text-align: center;">60</td><td style="text-align: center;"><strong>24</strong></td></tr>
                            <tr><td class="pos">6</td><td>CTT POBLENOU</td><td style="text-align: center;">20</td><td style="text-align: center;">11</td><td style="text-align: center;">9</td><td style="text-align: center;">60</td><td style="text-align: center;">66</td><td style="text-align: center;"><strong>22</strong></td></tr>
                            <tr><td class="pos">7</td><td>TARINAS CALELLA</td><td style="text-align: center;">20</td><td style="text-align: center;">10</td><td style="text-align: center;">10</td><td style="text-align: center;">59</td><td style="text-align: center;">65</td><td style="text-align: center;"><strong>20</strong></td></tr>
                            <tr><td class="pos">8</td><td>UE SANT CUGAT</td><td style="text-align: center;">20</td><td style="text-align: center;">8</td><td style="text-align: center;">12</td><td style="text-align: center;">53</td><td style="text-align: center;">73</td><td style="text-align: center;"><strong>16</strong></td></tr>
                            <tr><td class="pos">9</td><td>TT PARETS</td><td style="text-align: center;">20</td><td style="text-align: center;">7</td><td style="text-align: center;">13</td><td style="text-align: center;">55</td><td style="text-align: center;">68</td><td style="text-align: center;"><strong>14</strong></td></tr>
                            <tr><td class="pos">10</td><td>TT ELS 8 LA GARRIGA</td><td style="text-align: center;">20</td><td style="text-align: center;">7</td><td style="text-align: center;">13</td><td style="text-align: center;">55</td><td style="text-align: center;">72</td><td style="text-align: center;"><strong>14</strong></td></tr>
                            <tr><td class="pos">11</td><td>T.T. PRAT LISANT</td><td style="text-align: center;">20</td><td style="text-align: center;">5</td><td style="text-align: center;">15</td><td style="text-align: center;">53</td><td style="text-align: center;">75</td><td style="text-align: center;"><strong>10</strong></td></tr>
                            <tr><td class="pos">12</td><td>CTT ARBÚCIES</td><td style="text-align: center;">20</td><td style="text-align: center;">3</td><td style="text-align: center;">17</td><td style="text-align: center;">38</td><td style="text-align: center;">86</td><td style="text-align: center;"><strong>6</strong></td></tr>
                        </tbody>
                    </table>
"@
$pattern_termn = '(?s)(<div id=\"league-termn\".*?<table.*?>).*?</table>'
$content = [regex]::Replace($content, $pattern_termn, '$1' + $termn_table.Substring($termn_table.IndexOf('>')+1).Replace('</table>', '') + '</table>')

# 4. Clean corrupted characters (Skipped here due to encoding issues, will do via tool)

Set-Content 'teams.html' -Value $content -Encoding UTF8
Write-Host "Sync completed."
