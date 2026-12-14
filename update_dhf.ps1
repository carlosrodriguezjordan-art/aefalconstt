$inFile = "c:\Users\acer\.gemini\antigravity\scratch\ae-falcons\teams.html"

$newTable = @"
        <table class="standings-table" style="font-size: 0.95rem;">
            <thead>
                <tr><th class="pos">Pos</th><th>Equip</th><th style="text-align: center;">EJ</th><th style="text-align: center;">EG</th><th style="text-align: center;">EP</th><th style="text-align: center;">PF</th><th style="text-align: center;">PC</th><th style="text-align: center;">Pts</th></tr>
            </thead>
            <tbody>
                <tr><td class="pos">1</td><td>COVICSA-CTT SANTA EULARIA</td><td style="text-align: center;">16</td><td style="text-align: center;">12</td><td style="text-align: center;">4</td><td style="text-align: center;">68</td><td style="text-align: center;">31</td><td style="text-align: center;"><strong>24</strong></td></tr>
                <tr><td class="pos">2</td><td>GIRBAU VIC T.T.</td><td style="text-align: center;">14</td><td style="text-align: center;">12</td><td style="text-align: center;">2</td><td style="text-align: center;">59</td><td style="text-align: center;">25</td><td style="text-align: center;"><strong>24</strong></td></tr>
                <tr><td class="pos">3</td><td>MIRÓ GANXETS REUS</td><td style="text-align: center;">14</td><td style="text-align: center;">9</td><td style="text-align: center;">5</td><td style="text-align: center;">49</td><td style="text-align: center;">37</td><td style="text-align: center;"><strong>18</strong></td></tr>
                <tr><td class="pos">4</td><td>AUTOESCOLA TATCHEPOL RIPOLLET</td><td style="text-align: center;">14</td><td style="text-align: center;">8</td><td style="text-align: center;">6</td><td style="text-align: center;">47</td><td style="text-align: center;">41</td><td style="text-align: center;"><strong>16</strong></td></tr>
                <tr><td class="pos">5</td><td>UNIÓ ESPORTIVA SANT CUGAT</td><td style="text-align: center;">14</td><td style="text-align: center;">7</td><td style="text-align: center;">7</td><td style="text-align: center;">45</td><td style="text-align: center;">42</td><td style="text-align: center;"><strong>14</strong></td></tr>
                <tr><td class="pos">6</td><td>CAN MARIO'S BADALONA</td><td style="text-align: center;">13</td><td style="text-align: center;">6</td><td style="text-align: center;">7</td><td style="text-align: center;">38</td><td style="text-align: center;">44</td><td style="text-align: center;"><strong>12</strong></td></tr>
                <tr><td class="pos">7</td><td>C.T.T. MEDITERRANEO-VALENCIA</td><td style="text-align: center;">16</td><td style="text-align: center;">6</td><td style="text-align: center;">10</td><td style="text-align: center;">39</td><td style="text-align: center;">62</td><td style="text-align: center;"><strong>12</strong></td></tr>
                <tr class="highlight"><td class="pos">8</td><td><strong style="color:white;">FALCONS SABADELL - SMATSA AGORA GRUP</strong></td><td style="text-align: center;">13</td><td style="text-align: center;">5</td><td style="text-align: center;">8</td><td style="text-align: center;">43</td><td style="text-align: center;">38</td><td style="text-align: center;"><strong>10</strong></td></tr>
                <tr><td class="pos">9</td><td>SON CLADERA TTC</td><td style="text-align: center;">14</td><td style="text-align: center;">5</td><td style="text-align: center;">9</td><td style="text-align: center;">31</td><td style="text-align: center;">53</td><td style="text-align: center;"><strong>10</strong></td></tr>
                <tr><td class="pos">10</td><td>LA LLEDONERA APE CERÁMICA</td><td style="text-align: center;">14</td><td style="text-align: center;">1</td><td style="text-align: center;">13</td><td style="text-align: center;">20</td><td style="text-align: center;">66</td><td style="text-align: center;"><strong>2</strong></td></tr>
            </tbody>
        </table>
"@

$html = [System.IO.File]::ReadAllText($inFile, [System.Text.Encoding]::UTF8)

# We want to replace the FIRST occurrence of <table class="standings-table"...> in the league-dhf block.
$newHtml = [regex]::Replace($html, '(?s)(<div id="league-dhf"[^>]*>.*?<div style="overflow-x: auto;">\s*)<table class="standings-table".*?</table>', "`$1$newTable")

[System.IO.File]::WriteAllText($inFile, $newHtml, [System.Text.Encoding]::UTF8)
Write-Host "Updated DHF classification."
