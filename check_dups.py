import re
from collections import Counter

try:
    with open('teams.html', 'r', encoding='utf-8') as f:
        content = f.read()
        
    # Find all id="..."
    ids = re.findall(r'id="([^"]+)"', content)
    
    # Count occurrences
    counts = Counter(ids)
    duplicates = {k: v for k, v in counts.items() if v > 1}
    
    if duplicates:
        print("Duplicate IDs found:")
        for k, v in duplicates.items():
            print(f"  {k}: {v} times")
    else:
        print("No duplicate IDs found. The file is clean.")
        
    # Also specifically check for league-*
    leagues = [id for id in ids if id.startswith('league-')]
    print("\nLeague sections found:")
    for l in leagues:
        print(f"  {l}")
except Exception as e:
    print(f"Error: {e}")
