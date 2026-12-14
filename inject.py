import codecs

try:
    with codecs.open("teams.html", "r", "utf-8") as f:
        html = f.read()

    with codecs.open("segb.html", "r", "utf-8") as f:
        new_block = f.read()

    start_marker = "<!-- SEGUNDA B (Grup 2) -->"
    end_marker = "<!-- TERCERA A (Grup 1) -->"

    start_idx = html.find(start_marker)
    end_idx = html.find(end_marker)

    if start_idx != -1 and end_idx != -1:
        new_html = html[:start_idx] + new_block + "\n            " + html[end_idx:]
        with codecs.open("teams.html", "w", "utf-8") as f:
            f.write(new_html)
        print("Success: Injected Segunda B content.")
    else:
        print(f"Error: Markers not found. Start: {start_idx}, End: {end_idx}")
except Exception as e:
    print("Error:", e)
