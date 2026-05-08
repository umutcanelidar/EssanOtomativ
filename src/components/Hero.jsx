import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Settings, ShieldCheck, Zap } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero-section">
            {/* Background elements */}
            <div className="hero-bg-glow glow-1"></div>
            <div className="hero-bg-glow glow-2"></div>

            <div className="container hero-container">

                {/* Left Content */}
                <div className="hero-content">
                    <motion.div
                        className="badge-pill glass"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="pulse-dot"></span>
                        YENİ NESİL OTOMOTİV TEKNOLOJİSİ
                    </motion.div>

                    <motion.h1
                        className="hero-title"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        Aracınızın<br />
                        <span className="gradient-text-accent">Potansiyelini</span><br />
                        Ortaya Çıkarın
                    </motion.h1>

                    <motion.p
                        className="hero-subtitle"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        TakımDeposu ile en kaliteli oto servis ekipmanlarına ve yedek parçalara anında ulaşın. Profesyonellerin birinci tercihi.
                    </motion.p>

                    <motion.div
                        className="hero-actions"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        <button className="btn btn-primary btn-lg">
                            Ürünleri İncele <ArrowRight size={20} />
                        </button>
                        <button className="btn btn-glass btn-lg glass">
                            Fırsatları Gör
                        </button>
                    </motion.div>

                    <motion.div
                        className="hero-stats"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.6 }}
                    >
                        <div className="stat-item">
                            <h4>10K+</h4>
                            <p>Orijinal Parça</p>
                        </div>
                        <div className="stat-item">
                            <h4>24S</h4>
                            <p>Hızlı Kargo</p>
                        </div>
                        <div className="stat-item">
                            <h4>%100</h4>
                            <p>Müşteri Memnuniyeti</p>
                        </div>
                    </motion.div>
                </div>

                {/* Right Visual Image */}
                <motion.div
                    className="hero-visual"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, type: "spring" }}
                >
                    <div className="visual-wrapper">
                        <img
                            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80"
                            alt="Premium Car"
                            className="hero-image"
                        />
                        {/* Floating UI Elements */}
                        <motion.div
                            className="floating-card c-1 glass"
                            animate={{ y: [0, -15, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                        >
                            <ShieldCheck className="text-accent" />
                            <span>Güvenlik</span>
                        </motion.div>
                        <motion.div
                            className="floating-card c-2 glass"
                            animate={{ y: [0, 15, 0] }}
                            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                        >
                            <Zap className="text-accent" />
                            <span>Performans</span>
                        </motion.div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Hero;
