import React from "react";

function Xeader() {

    const headerStyles = {
        container: {
            background: "#747bff",
            color: "black",
            paddding: "20px",
            textAlign: "center",
            fontSize: "1.2em",
            borderRadius: "8px",
            border: "1px solid transparent",

        },
       menu: {
        fontFamily: "Arial, Helvetica, sans-serif",
        fontWeight: "900",
        textDecoration: "inherit",
        display: "flex",
        justifyContent: "center",   // centre les liens
        gap: "20px",                // espace entre les liens
        listStyle: "none",          // enlève les puces
        padding: 0,
        margin: 0,
       },

       li: {
        fontFamily: "Arial, Helvetica, sans-serif",
        fontWeight: "700",
        color: "Orange",

       },
       li1: {
        fontFamily: "Arial, Helvetica, sans-serif",
        fontWeight: "700",
        color: "white",

       },
       li2: {
        fontFamily: "Arial, Helvetica, sans-serif",
        fontWeight: "900",
        color: "green",

       }
};

    return (
            <header style={headerStyles.container}>
                <h1>
                    Portail Étudiants
                </h1>
                <h3>
                    Le Meilleurs a franchir pour sa reussite
                </h3>
                <nav style={headerStyles.menu}>
                    <li><a style={headerStyles.li} href="#">Home</a></li>
                    <li><a style={headerStyles.li1} href="/Studentlist">Students</a></li>
                    <li><a style={headerStyles.li2} href="#">About</a></li>
                </nav>

            </header>
    );
}

export default Xeader;