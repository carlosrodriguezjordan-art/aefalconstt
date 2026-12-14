import re

def main():
    try:
        with open('teams.html', 'r', encoding='utf-8') as f:
            content = f.read()
            
        print("Total size:", len(content))
        
        leagues = re.findall(r'<div id=\"(league-[^\"]+)\"', content)
        print("Leagues found:", leagues)
        
        tables = re.findall(r'<table', content)
        print("Tables found:", len(tables))
        
        league_contents = re.split(r'<div id=\"league-', content)
        for i in range(1, len(league_contents)):
            league_id = league_contents[i].split('"')[0]
            tables_in_league = len(re.findall(r'<table', league_contents[i]))
            print(f"League {league_id} has {tables_in_league} tables")
            
    except Exception as e:
        print("Error:", e)

if __name__ == '__main__':
    main()
