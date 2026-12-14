$target = "teams.html"
$content = Get-Content $target -Raw -Encoding UTF8

# Function to get content from a source file
function Get-LeagueDiv($file, $id) {
    if (Test-Path $file) {
        $c = Get-Content $file -Raw
        if ($c -match "(?s)(<div id=`"$id`".*?</div>)") {
            return $matches[1]
        }
    }
    return ""
}

# The leagues in order
$leagues = @(
    @('dhf', 'dhf.html'),
    @('primf', 'primf.html'),
    @('copaf', 'copaf.html'),
    @('termn', 'termn.html'),
    @('pref', 'table_9.html'),
    @('segb', 'segb.html'),
    @('tera', 'tera.html'),
    @('terb', 'terb.html'),
    @('quaa', 'quaa.html'),
    @('quaab', 'teams_fixed2.html'),
    @('vet4b', 'vet4b.html')
)

$newLeaguesHtml = ""
foreach ($l in $leagues) {
    $id = "league-" + $l[0]
    $file = $l[1]
    
    if ($l[0] -eq "termn") {
        # Special case: use J20 table
        $inner = @"
<div id="league-termn" class="league-content" style="margin-top: 40px; display: none;">
    <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 15px; flex-wrap: wrap; gap: 15px;">
        <h2 class="font-heading" style="margin: 0;">FALCONS SBD - SMATSA AGORA GRUP <span class="text-primary" style="font-size: 1rem; margin-left:15px; vertical-align: middle;">(Tercera Nacional Masculina - Grup 3)</span></h2>
        <a href="https://fctt.cat/lligues/grup-3/" target="_blank" class="btn btn-outline" style="padding: 6px 15px; font-size: 0.8rem; border-color: #555;">↗ Ver fuente oficial</a>
    </div>
    <div style="overflow-x: auto;">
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
    </div>
    <div class="matches-section" style="margin-top: 50px;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #333; padding-bottom: 10px; margin-bottom: 20px;">
            <h3 class="font-heading" style="margin: 0;">Calendario y Resultados</h3>
            <span class="text-gray" style="font-size: 0.85rem;">Partidos Tercera Nacional Masculina</span>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 15px;">
            <!-- Match cards should come from termn.html -->
            $((Get-Content termn.html -Raw) -replace '(?s).*?<div class="matches-section".*?>(.*?)</div>.*', '$1')
        </div>
    </div>
</div>
"@
        $newLeaguesHtml += $inner + "`n"
    } else {
        $div = Get-LeagueDiv $file $id
        if ($div) {
            $newLeaguesHtml += $div + "`n"
        }
    }
}

# 3. Combine parts
$headerPart = $content.Substring(0, $content.IndexOf("<!-- COPA CATALANA FEMENINA"))
$footerPart = $content.Substring($content.IndexOf("<footer>"))

$finalContent = $headerPart + $newLeaguesHtml + "`n" + $footerPart

Set-Content $target -Value $finalContent -Encoding UTF8
Write-Host "Reconstruction completed."
