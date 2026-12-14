import sys
import re

def fix_mojibake(text):
    # Tenta decodificar recurrentemente
    previous = None
    current = text
    while current != previous:
        previous = current
        try:
            current = current.encode('latin1').decode('utf-8')
        except (UnicodeEncodeError, UnicodeDecodeError):
            break
    return current

def main():
    try:
        with open('teams.html', 'r', encoding='utf-8') as f:
            content = f.read()
    except Exception as e:
        print("Could not read teams.html with utf-8:", e)
        return

    # Proceso general para reemplazar cosas muy raras
    fixed_content = fix_mojibake(content)
    
    # También podemos ver si hay múltiples divs id="league-dhf"
    count_dhf = content.count('id="league-dhf"')
    print(f"Count of id='league-dhf': {count_dhf}")
    
    # A ver las clasificaciones
    tables = re.findall(r'<table class="standings-table"', content)
    print(f"Count of tables: {len(tables)}")
    
    with open('teams_fixed.html', 'w', encoding='utf-8') as f:
        f.write(fixed_content)

if __name__ == "__main__":
    main()
