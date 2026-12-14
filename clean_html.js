const fs = require('fs');

const teamsPath = 'teams.html';
let content = fs.readFileSync(teamsPath, 'utf8');

const replacements = [
    [/ÃƒÂ³/g, 'ó'],
    [/ÃƒÂ¡/g, 'á'],
    [/ÃƒÂ©/g, 'é'],
    [/ÃƒÂ/g, 'í'], // This might be dangerous if 'ÃƒÂ' is a prefix for others
    [/ÃƒÂ±/g, 'ñ'],
    [/ÃƒÂº/g, 'ú'],
    [/ÃƒÂ/g, 'à'],
    [/ÃƒÂ/g, 'è'],
    [/â€¢/g, '•'],
    [/â€™/g, "'"],
    [/Ã³/g, 'ó'],
    [/Ã¡/g, 'á'],
    [/Ã©/g, 'é'],
    [/Ã/g, 'í'],
    [/Ã±/g, 'ñ'],
    [/Ãº/g, 'ú'],
    [/Ã/g, 'à'],
    [/Ã¨/g, 'è'],
    [/Ã/g, 'ó'], // Another variant
    [/Ã/g, 'í'], 
    [/Ã/g, 'é'],
    [/Ã/g, 'á'],
    [/Ã/g, 'ñ'],
    [/â—/g, '•'],
    [/Â/g, ''], // Often a ghost character from UTF-8 to ISO
    [/â€/g, '—'],
    [/Âº/g, 'º'],
    [/Âª/g, 'ª'],
    [/Ãƒâ€š/g, ''],
    [/Ã¢â‚¬Â¢/g, '•']
];

// Special team names that are known to be corrupted
content = content.replace(/LluÃƒÂ¯sos/g, 'Lluïsos');
content = content.replace(/GrÃƒÂ cia/g, 'Gràcia');
content = content.replace(/ColÃƒÂ²nia/g, 'Colònia');
content = content.replace(/GÃƒÂ¼ell/g, 'Güell');
content = content.replace(/PenedÃƒÂ¨s/g, 'Penedès');
content = content.replace(/ArbÃƒÂºcies/g, 'Arbúcies');
content = content.replace(/CerÃƒÂ¡mica/g, 'Cerámica');
content = content.replace(/MirÃƒÂ³/g, 'Miró');
content = content.replace(/RubÃƒÂ/g, 'Rubí');

// Specific corrupted fragments from previous grep
content = content.replace(/InformaciÃ…Ã‚/g, 'Información');
content = content.replace(/TÃ…Ã‚cnico/g, 'Técnico');
content = content.replace(/PrÃ…Ã‚xima/g, 'Próxima');
content = content.replace(/categorÃ…Ã‚as/g, 'categorías');
content = content.replace(/DivisiÃ…Ã‚/g, 'División');

// Run the generic replacements
replacements.forEach(([regex, replacement]) => {
    content = content.replace(regex, replacement);
});

// Final cleanup of common artifacts
content = content.replace(/â€/g, ' ');
content = content.replace(/â€/g, ''); 

fs.writeFileSync(teamsPath, content, 'utf8');
console.log('Cleanup complete.');
