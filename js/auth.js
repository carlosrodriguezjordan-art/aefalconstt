// js/auth.js

class Auth {
    static async login(username, password) {
        const uTrim = username.trim();
        const pTrim = password.trim();
        
        try {
            if (window.auth) {
                await window.auth.signInAnonymously();
            }

            const usersRef = window.db.collection("users");
            const querySnapshot = await usersRef.where("username", "==", uTrim).where("password", "==", pTrim).get();
            
            if (!querySnapshot.empty) {
                const userDoc = querySnapshot.docs[0];
                const userData = { ...userDoc.data(), id: userDoc.id };
                
                localStorage.setItem('currentUser', JSON.stringify(userData));
                if (window.logActivity) window.logActivity('login', { username: uTrim });
                return true;
            }
            throw new Error("Credencials no trobades a Firebase");
        } catch (error) {
            console.warn("Login fallido en Firebase, probando local:", error.message);
            const users = JSON.parse(localStorage.getItem('mockUsers')) || (window.mockData ? window.mockData.users : []);
            const u = users.find(u => u.username === uTrim && u.password === pTrim);
            if (u) {
                localStorage.setItem('currentUser', JSON.stringify(u));
                return true;
            }
            return false;
        }
    }

    static async changePassword(username, email, newPassword) {
        try {
            const usersRef = window.db.collection("users");
            const querySnapshot = await usersRef.where("username", "==", username).where("email", "==", email).get();
            
            if (!querySnapshot.empty) {
                const userDoc = querySnapshot.docs[0];
                await window.db.collection("users").doc(userDoc.id).update({ password: newPassword });
                return true;
            }
            return false;
        } catch (error) {
            console.error("Error changing password:", error);
            return false;
        }
    }

    static logout() {
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    }

    static getCurrentUser() {
        const user = localStorage.getItem('currentUser');
        return user ? JSON.parse(user) : null;
    }

    static requireAuth() {
        const user = this.getCurrentUser();
        if (!user) {
            window.location.href = 'login.html';
        }
        return user;
    }
}

window.Auth = Auth;
