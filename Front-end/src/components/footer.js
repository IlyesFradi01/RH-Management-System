import React from "react";

const Footer = () => {
    const currentYear = new Date().getFullYear();
    
    return (
        <div className="Footer"> 
            <p style={{ margin: 0, fontSize: '0.9rem' }}>
                © {currentYear} HR Management System. All rights reserved.
            </p>
        </div>
    );
}

export default Footer;