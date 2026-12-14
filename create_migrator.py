
import os
import json

# This script prepares a batch update for Firebase using your data.js content.
# Since I cannot directly "push" to your Firebase Console (which requires manual login/init),
# I will create a standalone HTML/JS tool that you can open once to perform the initial migration.

data_file = r"c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\js\data.js"

with open(data_file, 'r', encoding='utf-8') as f:
    js_content = f.read()

# I will create a migration tool that you can run in your browser.
# This tool will use the Firebase SDK to upload the data.

migration_html = f"""
<!DOCTYPE html>
<html>
<head>
    <title>AE Falcons - Firebase Migrator</title>
    <style>
        body {{ font-family: sans-serif; padding: 40px; line-height: 1.6; background: #1a1a1a; color: white; }}
        .container {{ max-width: 800px; margin: 0 auto; background: #2a2a2a; padding: 30px; border-radius: 10px; }}
        input {{ width: 100%; padding: 10px; margin: 10px 0; background: #333; color: white; border: 1px solid #555; }}
        button {{ padding: 15px 30px; background: #AA1416; color: white; border: none; cursor: pointer; font-weight: bold; width: 100%; }}
        #log {{ margin-top: 20px; white-space: pre-wrap; font-family: monospace; font-size: 12px; height: 300px; overflow-y: scroll; border: 1px solid #444; padding: 10px; }}
        .step {{ margin-bottom: 20px; border-bottom: 1px solid #444; padding-bottom: 10px; }}
    </style>
</head>
<body>
    <div class="container">
        <h1>🚀 Firebase Data Migrator</h1>
        
        <div class="step">
            <h3>Paso 1: Pega tu Firebase Config</h3>
            <p>Obtenlo en Firebase Console > Configuración del Proyecto > Tu App.</p>
            <textarea id="config" style="width:100%; height:150px; background:#333; color:#0f0; border:1px solid #555;">
// Pega aquí el objeto firebaseConfig, ejemplo:
{{
  "apiKey": "...",
  "authDomain": "...",
  "projectId": "...",
  "storageBucket": "...",
  "messagingSenderId": "...",
  "appId": "..."
}}
            </textarea>
        </div>

        <button id="migrateBtn">ENVIAR DATOS A FIREBASE</button>
        
        <div id="log">Esperando instrucciones...</div>
    </div>

    <script type="module">
        import {{ initializeApp }} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
        import {{ getFirestore, doc, setDoc, collection, addDoc }} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

        // ELIMINAMOS EL CÓDIGO JS QUE NO SEA DATA
        {js_content}

        document.getElementById('migrateBtn').addEventListener('click', async () => {{
            const logEl = document.getElementById('log');
            const configText = document.getElementById('config').value.trim();
            
            logEl.innerHTML = "Iniciando migración...\\n";
            
            try {{
                const config = JSON.parse(configText.replace(/\\/\\/.*|\\s+/g, (m) => m.startsWith('//') ? '' : m));
                const app = initializeApp(config);
                const db = getFirestore(app);

                // Función para subir una lista a una colección
                async function uploadCollection(name, data) {{
                    logEl.innerHTML += `Subiendo colección: ${{name}}...\\n`;
                    for (const item of data) {{
                        const docId = item.id ? String(item.id) : null;
                        if (docId) {{
                            await setDoc(doc(db, name, docId), item);
                        }} else {{
                            await addDoc(collection(db, name), item);
                        }}
                    }}
                    logEl.innerHTML += `✅ ${{name}} subida con éxito.\\n`;
                }}

                // Subir todo lo contenido en mockData
                await uploadCollection('users', mockData.users);
                await uploadCollection('news', mockData.news);
                await uploadCollection('calendar', mockData.calendar);
                await uploadCollection('videos', mockData.videos);
                await uploadCollection('messages', mockData.messages);
                await uploadCollection('fctt_calendar', mockData.fctt_calendar);
                
                // Rankings por separado
                logEl.innerHTML += "Subiendo rankings...\\n";
                await setDoc(doc(db, 'settings', 'rankings'), mockData.rankings);
                logEl.innerHTML += "✅ Rankings subidos.\\n";

                logEl.innerHTML += "\\n🎉 ¡MIGRACIÓN COMPLETADA! Todos los usuarios ahora verán estos datos desde Firebase.";
                
            }} catch (err) {{
                logEl.innerHTML += `❌ ERROR: ${{err.message}}\\n`;
                console.error(err);
            }}
        }});
    </script>
</body>
</html>
"""

output_path = r"c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons\firebase_migrator.html"
with open(output_path, 'w', encoding='utf-8') as f:
    f.write(migration_html)

print(f"Migrator created at: {output_path}")
