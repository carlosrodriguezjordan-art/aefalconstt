$content = Get-Content 'teams.html' -Raw -Encoding UTF8

function ExtractTable($filePath) {
    if (Test-Path $filePath) {
        $c = Get-Content $filePath -Raw
        if ($c -match '(?s)<table.*?>.*?</table>') {
            return $matches[0]
        }
    }
    return $null
}

$mapping = @{
    'league-copaf' = 'copaf.html'
    'league-dhf' = 'dhf.html'
    'league-primf' = 'primf.html'
    'league-tera' = 'tera.html'
    'league-terb' = 'terb.html'
    'league-segb' = 'segb.html'
    'league-vet4b' = 'vet4b.html'
    'league-quaa' = 'quaa.html'
}

# Tables for which I don't have a specific file, I'll use the table_*.html that I matched correctly
$specialTables = @{
    'league-termn' = @"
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
    'league-pref' = Get-Content 'table_9.html' -Raw
    'league-quaab' = Get-Content 'table_7.html' -Raw
}

foreach ($id in $mapping.Keys) {
    $table = ExtractTable($mapping[$id])
    if ($table) {
        $pattern = '(?s)(<div id=\"' + $id + '\".*?<table.*?>).*?</table>'
        $replacement = '$1' + $table.Substring($table.IndexOf('>')+1).Replace('</table>', '') + '</table>'
        $content = [regex]::Replace($content, $pattern, $replacement)
    }
}

foreach ($id in $specialTables.Keys) {
    $table = $specialTables[$id]
    $pattern = '(?s)(<div id=\"' + $id + '\".*?<table.*?>).*?</table>'
    $replacement = '$1' + $table.Substring($table.IndexOf('>')+1).Replace('</table>', '') + '</table>'
    $content = [regex]::Replace($content, $pattern, $replacement)
}

Set-Content 'teams.html' -Value $content -Encoding UTF8
Write-Host "Restored tables from source files."
