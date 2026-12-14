import os

path = r'c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\js\dashboard_recovered.js'
target = r'c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\js\dashboard_clean_final.js'

with open(path, 'rb') as f:
    data = f.read()

# The character causing 'Ã\xad' in output is often 0xAD or similar.
# In the view_file it looks like it's interleaved.
# Let's try to reconstruct the string by taking only non-0xAD bytes if they are interleaved.
# Or better: let's see which byte is most common (the corruptor).

from collections import Counter
counts = Counter(data)
# The most common byte is likely the corruptor if it's interleaved.
# Standard ASCII chars like ' ', 'e', etc. will be less common than the corruptor if it's everywhere.

# In the view_file, it shows Ã­ which is C3 AD in UTF-8.
# Wait, if it's interleaved as bytes, let's just filter out bytes > 127 if we want pure ASCII recovery (mostly).
# But we have Spanish characters like 'ñ' (C3 B1).

clean_data = bytearray()
for i in range(len(data)):
    # If it's the corruptor (let's check 0xAD first)
    if data[i] == 0xAD:
        continue
    # Many manglings result in 0xC2 or 0xC3 followed by something.
    # Looking at the pattern: Ã\xad / Ã\xad / Ã\xad
    # 'Ã\xad' is UTF-8 for 0xED in Latin-1 or U+00AD if interpreted oddly.
    # Let's try skipping every other byte if it's perfectly interleaved? No, that's risky.
    
    # Actually, the view_file output shows Ã­ between EVERY char.
    # 1: Ã­/Ã­/Ã­ Ã­jÃ­sÃ­...
    # This means the byte 0xAD is inserted before/after every char.
    clean_data.append(data[i])

# Let's try a simpler approach: Just remove the specific byte that maps to 'Ã­'.
# If 'Ã­' is C3 AD, then we remove C3 and AD? 
# No, let's look at the raw bytes.

final_bytes = data.replace(b'\xad', b'')
# Also check for 0xC2 if it was 0xC2 0xAD
final_bytes = final_bytes.replace(b'\xc2', b'')
# Also check for 0xED (which is the direct mapping for index 237)
final_bytes = final_bytes.replace(b'\xed', b'')

with open(target, 'wb') as f:
    f.write(final_bytes)

print(f"Scrubbed. Original size: {len(data)}, New size: {len(final_bytes)}")
