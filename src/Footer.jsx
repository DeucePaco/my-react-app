import React from "react";

function Footer() {
    const currentYear = new Date().getFullYear();

    const container = {
        background: "linear-gradient(135deg, #0f172a 0%, #111827 100%)",
        color: "#e5e7eb",
        padding: "48px 24px 16px 24px",
        marginTop: "48px"
    };

    const inner = {
        maxWidth: 1200,
        margin: "0 auto",
        display: "flex",
        gap: 32,
        flexWrap: "wrap",
        alignItems: "flex-start",
        justifyContent: "space-between"
    };

    const column = {
        minWidth: 220,
        flex: "1 1 260px"
    };

    const title = {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: 700,
        letterSpacing: 0.3,
        textTransform: "uppercase",
        marginBottom: 12
    };

    const link = {
        color: "#cbd5e1",
        textDecoration: "none",
        fontSize: 14,
        margin: "6px 0",
        display: "inline-block"
    };

    const linkHover = {
        color: "#ffffff"
    };

    const socialBtn = {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 40,
        height: 40,
        marginRight: 8,
        borderRadius: 9999,
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.08)",
        color: "#e5e7eb",
        cursor: "pointer"
    };

    const newsletter = {
        display: "flex",
        gap: 8,
        marginTop: 8
    };

    const input = {
        flex: 1,
        padding: "10px 14px",
        borderRadius: 8,
        border: "1px solid rgba(255,255,255,0.12)",
        background: "rgba(255,255,255,0.06)",
        color: "#e5e7eb",
        outline: "none"
    };

    const button = {
        padding: "10px 16px",
        borderRadius: 8,
        border: "1px solid rgba(255,255,255,0.12)",
        background: "#22c55e",
        color: "#0b1220",
        fontWeight: 700,
        cursor: "pointer"
    };

    const bottomBar = {
        borderTop: "1px solid rgba(255,255,255,0.08)",
        marginTop: 24,
        paddingTop: 16,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        flexWrap: "wrap"
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Intégration email à faire selon votre backend/outil (Mailchimp, etc.)
        alert("Merci ! Vous êtes inscrit à la newsletter.");
    };

    const LinkItem = ({ href, children }) => (
        <a
            href={href}
            style={link}
            onMouseEnter={(e) => (e.currentTarget.style.color = linkHover.color)}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#cbd5e1")}
        >
            {children}
        </a>
    );

    const SocialIcon = ({ label, children }) => (
        <a
            aria-label={label}
            href="#"
            style={socialBtn}
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.12)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.06)")}
        >
            {children}
        </a>
    );

    return(
        <footer style={container}>
            <div style={inner}>
                <section style={column}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                        <span style={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: 36,
                            height: 36,
                            borderRadius: 8,
                            background: "#22c55e",
                            color: "#0b1220",
                            fontWeight: 900
                        }}>R</span>
                        <h3 style={{ margin: 0, color: "#ffffff" }}>React Udemy</h3>
                    </div>
                    <p style={{ marginTop: 0, color: "#cbd5e1", lineHeight: 1.6 }}>
                        Apprendre. Construire. Déployer. Une base solide pour vos projets React.
                    </p>
                    <div style={{ marginTop: 12 }}>
                        <SocialIcon label="Twitter">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22 5.92c-.77.35-1.6.58-2.47.69.89-.53 1.57-1.37 1.89-2.37-.83.5-1.74.86-2.71 1.06A4.13 4.13 0 0 0 12 8.1c0 .32.04.64.1.94A11.72 11.72 0 0 1 3.15 4.7a4.1 4.1 0 0 0-.56 2.08 4.12 4.12 0 0 0 1.83 3.43 4.09 4.09 0 0 1-1.86-.52v.05c0 2 1.45 3.7 3.36 4.08-.35.1-.73.15-1.12.15-.27 0-.53-.03-.78-.07.53 1.66 2.08 2.86 3.92 2.89A8.28 8.28 0 0 1 2 19.54 11.7 11.7 0 0 0 8.29 21c7.55 0 11.68-6.26 11.68-11.68v-.53c.8-.58 1.49-1.3 2.03-2.12Z" fill="currentColor"/>
                            </svg>
                        </SocialIcon>
                        <SocialIcon label="GitHub">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.71-2.78.61-3.37-1.18-3.37-1.18-.45-1.15-1.1-1.46-1.1-1.46-.9-.61.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.84.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.26.1-2.62 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.9-1.29 2.74-1.02 2.74-1.02.55 1.36.2 2.37.1 2.62.64.7 1.02 1.59 1.02 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.86 0 1.34-.01 2.42-.01 2.75 0 .27.18.58.69.48A10 10 0 0 0 12 2Z" fill="currentColor"/>
                            </svg>
                        </SocialIcon>
                        <SocialIcon label="LinkedIn">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M6.94 6.5a1.94 1.94 0 1 1 0-3.88 1.94 1.94 0 0 1 0 3.88ZM3.75 21.25h6.39V9.56H3.75v11.69ZM13.88 21.25h6.37v-6.25c0-3.34-1.78-4.9-4.15-4.9-1.92 0-2.78 1.06-3.26 1.8v-1.55h-6.3v10.9h6.34v-6.05c0-1.6.3-3.14 2.14-3.14 1.82 0 1.86 1.7 1.86 3.23v5.96Z" fill="currentColor"/>
                            </svg>
                        </SocialIcon>
                    </div>
                </section>

                <nav style={column} aria-label="Navigation">
                    <div style={title}>Navigation</div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "8px" }}>
                        <LinkItem href="#features">Fonctionnalités</LinkItem>
                        <LinkItem href="#pricing">Tarifs</LinkItem>
                        <LinkItem href="#docs">Documentation</LinkItem>
                        <LinkItem href="#blog">Blog</LinkItem>
                    </div>
                </nav>

                <nav style={column} aria-label="Ressources">
                    <div style={title}>Ressources</div>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                        <LinkItem href="#guides">Guides</LinkItem>
                        <LinkItem href="#tutorials">Tutoriels</LinkItem>
                        <LinkItem href="#community">Communauté</LinkItem>
                        <LinkItem href="#support">Support</LinkItem>
                    </div>
                </nav>

                <section style={column}>
                    <div style={title}>Newsletter</div>
                    <p style={{ marginTop: 0, color: "#cbd5e1", lineHeight: 1.6 }}>
                        Recevez chaque semaine des astuces React, des modèles et des nouveautés.
                    </p>
                    <form onSubmit={handleSubmit} style={newsletter}>
                        <input
                            type="email"
                            name="email"
                            placeholder="Votre email"
                            aria-label="Votre email"
                            required
                            style={input}
                        />
                        <button type="submit" style={button}>S'abonner</button>
                    </form>
                </section>
            </div>

            <div style={{ ...inner, ...bottomBar }}>
                <small style={{ color: "#9ca3af" }}>© {currentYear} React Udemy. Tous droits réservés.</small>
                <div>
                    <a href="#privacy" style={{ ...link, marginRight: 12 }}>Confidentialité</a>
                    <a href="#terms" style={link}>Conditions</a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;