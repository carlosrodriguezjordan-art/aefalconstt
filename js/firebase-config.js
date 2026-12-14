// js/firebase-config.js
// Cargamos la configuración compatible con file:/// para que no haya errores de módulos (CORS)

const firebaseConfig = {
  apiKey: "AIzaSyCAOSUmG5Z_PVfJ6T_ocUeLEe4NtPumA38",
  authDomain: "web-ae-falcons.firebaseapp.com",
  projectId: "web-ae-falcons",
  storageBucket: "web-ae-falcons.firebasestorage.app",
  messagingSenderId: "11153653431",
  appId: "1:11153653431:web:3b9c2d94f3d6cab8ac5732"
};

// Inicializar la aplicación global (esta variable 'firebase' vendrá de los scripts CDN)
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

// Exportar globalmente
window.db = firebase.firestore();
window.auth = firebase.auth();

// Función global para registrar actividad
window.logActivity = async function(action, details) {
    try {
        const currentUser = window.Auth ? window.Auth.getCurrentUser() : null;
        const logEntry = {
            action: action,
            details: details || {},
            userId: currentUser ? currentUser.id : 'anonymous',
            userName: currentUser ? currentUser.name : 'Anónimo',
            timestamp: firebase.firestore.FieldValue.serverTimestamp(),
            userAgent: navigator.userAgent,
            url: window.location.href
        };
        await window.db.collection("activity_logs").add(logEntry);
        console.log("Actividad registrada:", action);
    } catch (e) {
        console.error("Error al registrar actividad:", e);
    }
};

/**
 * Descarga usuarios, calendario y convocatorias desde Firebase y actualiza
 * mockData + localStorage. Así cualquier página (pública o privada) trabaja
 * siempre con los datos reales del servidor.
 */
window.syncDataFromFirebase = async function() {
    if (!window.db) return;
    try {
        // 1. Usuarios
        const usersSnap = await window.db.collection('users').get();
        if (!usersSnap.empty) {
            const firebaseUsers = usersSnap.docs.map(d => ({ id: d.id, ...d.data() }));
            if (window.mockData) window.mockData.users = firebaseUsers;
            localStorage.setItem('mockUsers', JSON.stringify(firebaseUsers));
        }

        // 2. Calendario
        const calSnap = await window.db.collection('calendar').get();
        if (!calSnap.empty) {
            const firebaseCal = calSnap.docs.map(d => ({ ...d.data() }));
            if (window.mockData) window.mockData.calendar = firebaseCal;
            localStorage.setItem('mockCalendar', JSON.stringify(firebaseCal));
        }

        // 3. Convocatorias — estructura en Firestore:
        //    colección 'callups' → doc por equipo → { matches: { matchId: {selected,reserve} } }
        const callupsSnap = await window.db.collection('callups').get();
        if (!callupsSnap.empty) {
            const allCallups = {};
            callupsSnap.docs.forEach(doc => {
                const data = doc.data();
                if (data.matches) Object.assign(allCallups, data.matches);
            });
            localStorage.setItem('teamCallups', JSON.stringify(allCallups));
        }

        console.log('[Firebase] Sync OK: users, calendar, callups');
    } catch (e) {
        console.warn('[Firebase] syncDataFromFirebase error:', e.message);
    }
};
