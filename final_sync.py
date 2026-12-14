import re
import os

def extract_league_content(file_path, league_id):
    if not os.path.exists(file_path):
        return None
    with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()
    
    # Try different regex to capture the inner content
    patterns = [
        rf'(?s)<div id="{league_id}".*?>(.*?)</div>\s*<script>',
        rf'(?s)<div id="{league_id}".*?>(.*?)</div>\s*$',
        rf'(?s)<div id="{league_id}".*?>(.*?)</div>'
    ]
    
    for pattern in patterns:
        match = re.search(pattern, content)
        if match:
            return match.group(1)
    return None

def main():
    with open('teams.html', 'r', encoding='utf-8') as f:
        teams_content = f.read()
    
    mapping = {
        'league-copaf': 'copaf.html',
        'league-segb': 'segb.html',
        'league-tera': 'tera.html',
        'league-terb': 'terb.html',
        'league-quaa': 'quaa.html',
        'league-dhf': 'dhf.html',
        'league-primf': 'primf.html',
        'league-vet4b': 'vet4b.html'
    }
    
    # 1. Update from individual files
    for league_id, file_path in mapping.items():
        inner = extract_league_content(file_path, league_id)
        if inner:
            pattern = rf'(?s)(<div id="{league_id}".*?>).*?(</div>\s*(?:<!--|$))'
            # Note: the closure of the div is tricky if there are nested divs. 
            # But the league-content divs are usually top-level in their section.
            # We use a greedy approach but restricted by the next marker.
            # Actually, let's just replace the whole div if we can find it.
            teams_content = re.sub(rf'(?s)<div id="{league_id}".*?>.*?</div>', f'<div id="{league_id}" class="league-content" style="margin-top: 40px; display: none;">{inner}</div>', teams_content)

    # 2. Update league-quaab from teams_fixed2.html
    quaab_inner = extract_league_content('teams_fixed2.html', 'league-quaab')
    if quaab_inner:
        teams_content = re.sub(r'(?s)<div id="league-quaab".*?>.*?</div>', f'<div id="league-quaab" class="league-content" style="margin-top: 40px; display: none;">{quaab_inner}</div>', teams_content)

    # 3. Update league-termn with Jornada 20
    termn_table = """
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
"""
    teams_content = re.sub(r'(?s)(<div id="league-termn".*?<table.*?>).*?</table>', rf'\1{termn_table}</table>', teams_content)

    # 4. Cleanup mojibake
    replacements = {
        'Ã¢â‚¬Â¢': '•',
        'Ã¢â‚¬â„¢': "'",
        'Ã¡': 'á',
        'Ã³': 'ó',
        'Ãº': 'ú',
        'Ã©': 'é',
        'Ã±': 'ñ',
        'Ã': 'à',
        'â†—': '↗'
    }
    for old, new in replacements.items():
        teams_content = teams_content.replace(old, new)

    with open('teams.html', 'w', encoding='utf-8') as f:
        f.write(teams_content)
    
    print("Sync completed successfully via Python.")

if __name__ == "__main__":
    main()
