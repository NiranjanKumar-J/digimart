// Browser-only demonstration. This is not production authentication.
window.DigiMartDemoAuth = {
    async hash(password, salt) {
        const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
        const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: Uint8Array.from(salt), iterations: 210000, hash: "SHA-256" }, key, 256);
        return Array.from(new Uint8Array(bits), byte => byte.toString(16).padStart(2, "0")).join("");
    },
    newSalt() {
        return Array.from(crypto.getRandomValues(new Uint8Array(16)));
    },
    readUser() {
        try {
            const user = JSON.parse(localStorage.getItem("digimartUser"));
            if (user && typeof user.password === "string") {
                // Do not keep passwords stored by versions of the old demo.
                localStorage.removeItem("digimartUser");
                localStorage.removeItem("digimartLoggedIn");
                return null;
            }
            return user;
        } catch {
            return null;
        }
    }
};
