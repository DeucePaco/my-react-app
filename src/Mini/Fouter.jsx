import React from "react";

function Fouter() {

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
    }

    const SocialIcon = ({ label, children }) => (
        <a
            aria-label={label}
            href="#"
            style={socialBtn}
        >
            {children}
        </a>
    );
     
    const currentYear = new Date().getFullYear();

    return (
        <footer style={{ background: "linear-gradient(135deg, #0f172a 0%, #111827 100%)",
                        color: "#e5e7eb",
                        padding: "48px 24px 16px 24px",
                        marginTop: "48px"
                    }}>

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
                    </section>   
                </div>     

            <nav style={{   justifyContent: "center",   // centre les liens
                            listStyle: "none",    
                        }}>
                <div style={title}>Ressources</div>
                <div style={{   display: "flex", 
                                flexDirection: "column"    
                            }}>
                    <ul>
                        <li><a href="#guides">Guides</a></li>
                        <li><a href="#tutorials">Tutoriels</a></li>
                        <li><a href="#community">Communauté</a></li>
                        <li><a href="#support">Support</a></li>
                    </ul>
                
                    
                </div>
            </nav>
            <small style={{ color: "#9ca3af" }}>© {currentYear} Student Portal. All rights reserved. </small>
            
        </footer>
        
        
    );
}

export default Fouter;