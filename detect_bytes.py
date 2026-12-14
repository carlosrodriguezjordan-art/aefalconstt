with open(r'c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\teams.html', 'rb') as f:
    content = f.read()
    # Find "Concentraci"
    pos = content.find(b'Concentraci')
    if pos != -1:
        print(content[pos:pos+20])
