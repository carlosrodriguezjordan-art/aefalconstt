import sys

def fix_teams():
    with open("teams.html", "r", encoding="utf-8") as f:
        teams = f.read()
    
    old_card = """                        <div class="card" style="padding: 15px; border-left: 4px solid #f44336; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada 19 • 18/04/26</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Local</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">CETT ESPARREGUERA</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: #999; white-space: nowrap;">Pendiente</span>
                            </div>
                        </div>"""
    
    new_card = """                        <div class="card" style="padding: 15px; border-left: 4px solid #4CAF50; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada 19 • 18/04/26</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Local</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">CETT ESPARREGUERA</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: #4CAF50; white-space: nowrap;">4-2</span>
                            </div>
                        </div>"""
                        
    teams = teams.replace(old_card, new_card)
    with open("teams.html", "w", encoding="utf-8") as f:
        f.write(teams)
        
    print("Fixed teams.html")

    # Fix teams_clean.html
    # Find the section in teams.html between CTT VILANOVA I LA GELTRU (Jornada 6) and Jornada 20
    with open("teams_clean.html", "r", encoding="utf-8") as f:
        teams_clean = f.read()
    
    # We will just extract the entire <div id="league-segb-results">...</div> from teams.html
    # and put it into teams_clean.html
    
    start_marker = 'id="league-segb-results"'
    end_marker = 'id="league-tercn-results"'
    
    start_idx_teams = teams.find(start_marker)
    end_idx_teams = teams.find(end_marker)
    
    if start_idx_teams != -1 and end_idx_teams != -1:
        correct_section = teams[start_idx_teams:end_idx_teams]
        
        start_idx_clean = teams_clean.find(start_marker)
        end_idx_clean = teams_clean.find(end_marker)
        
        if start_idx_clean != -1 and end_idx_clean != -1:
            teams_clean = teams_clean[:start_idx_clean] + correct_section + teams_clean[end_idx_clean:]
            with open("teams_clean.html", "w", encoding="utf-8") as f:
                f.write(teams_clean)
            print("Fixed teams_clean.html by copying the results section from teams.html")
        else:
            print("Could not find markers in teams_clean.html")
    else:
        print("Could not find markers in teams.html")

if __name__ == "__main__":
    fix_teams()
