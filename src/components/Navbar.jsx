import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, User, Menu, X, Rocket } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'glass scrolled' : ''}`}>
            <div className="container navbar-content">
                {/* Logo */}
                <motion.div
                    className="logo-container"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="logo-icon">
                        <Rocket size={24} color="var(--accent-color)" />
                    </div>
                    <span className="logo-text gradient-text">TakımDeposu</span>
                </motion.div>

                {/* Desktop Links */}
                <motion.div
                    className="nav-links desktop-only"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    <a href="#" className="nav-link active">Ana Sayfa</a>
                    <a href="#kategoriler" className="nav-link">Kategoriler</a>
                    <a href="#kampanyalar" className="nav-link">Kampanyalar</a>
                    <a href="#hakkimizda" className="nav-link">Hakkımızda</a>
                </motion.div>

                {/* Actions */}
                <motion.div
                    className="nav-actions"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <button className="icon-btn desktop-only">
                        <User size={20} />
                    </button>
                    <button className="icon-btn relative">
                        <ShoppingCart size={20} />
                        <span className="badge">0</span>
                    </button>
                    <button
                        className="mobile-menu-btn mobile-only"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </motion.div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        className="mobile-menu glass"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                    >
                        <div className="mobile-links">
                            <a href="#" className="nav-link mobile">Ana Sayfa</a>
                            <a href="#kategoriler" className="nav-link mobile">Kategoriler</a>
                            <a href="#kampanyalar" className="nav-link mobile">Kampanyalar</a>
                            <a href="#hakkimizda" className="nav-link mobile">Hakkımızda</a>
                            <div className="mobile-actions">
                                <button className="btn-primary full-width">Giriş Yap</button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
