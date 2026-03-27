import React from "react";
import Button from "./sauve/Button";
import Card from "./sauve/Card";

function Header(){
    {/*
    const column = {
        minWidth: 220,
        flex: "1 1 260px"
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
*/}
    return(

        <header>
            <h1>
                This my WebSite
            </h1>
            {/*
            <nav style={column} aria-label="Navigation">
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "8px" }}>
                        <LinkItem href="#features">Fonctionnalités</LinkItem>
                        <LinkItem href="#pricing">Tarifs</LinkItem>
                        <LinkItem href="#docs">Documentation</LinkItem>
                        <LinkItem href="#blog">Blog</LinkItem>
                    </div>
            </nav>
*/}
            <nav>

                <li><a href="https:www.okaliabeauty.store">Home</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Contact</a></li>
                <li><a href="#">Services</a></li><br />
                {/*<Card />*/}
            </nav>
            
        </header>
    );
}
export default Header;