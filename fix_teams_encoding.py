import os

file_path = "teams.html"

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Character fixes
replacements = {
    "ConcentraciÃ³n": "Concentración",
    "â€¢": "•",
    "CTT RubÃ­": "CTT Rubí",
    "LluÃ¯sos de GrÃ cia": "Lluïsos de Gràcia",
    "LLUÃ SOS DE GRÀCIA": "LLUÏSOS DE GRÀCIA",
    "CTT VILANOVA DEL CAMÃ ": "CTT VILANOVA DEL CAMÍ",
    "CatalÃ ": "Català",
    "CTT JOSEP M. PALÃ‰S": "CTT JOSEP M. PALÉS"
}

for old, new in replacements.items():
    content = content.replace(old, new)

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)

print("teams.html fixed successfully.")
