import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Tag, ArrowRight } from 'lucide-react';
import './Campaigns.css';

const campaignData = [
    {
        id: 1,
        badge: 'Haftanın Fırsatı',
        title: 'Performans Motor Parçalarında %40 İndirim',
        description: 'Aracınızın motor gücünü artıracak premium piston, mil ve conta setlerinde dev fırsat. Seçili ürünlerde cuma gecesine kadar geçerli.',
        image: '/engine.png',
        timeRemaining: 172800, // 48 hours in seconds
        accent: '#ff3b30'
    },
    {
        id: 2,
        badge: 'Sınırlı Stok',
        title: 'Süspansiyon Sistemlerinde Net %25 Avantaj',
        description: 'Yol tutuşunu maksimuma çıkaran orijinal Bilstein ve Eibach süspansiyon sistemleri geldi.',
        image: '/suspension.png',
        timeRemaining: 86400, // 24 hours
        accent: '#005fe6'
    }
];

const CountdownTimer = ({ seconds }) => {
    const [timeLeft, setTimeLeft] = useState(seconds);

    useEffect(() => {
        if (timeLeft <= 0) return;
        const intervalId = setInterval(() => {
            setTimeLeft(prev => prev - 1);
        }, 1000);
        return () => clearInterval(intervalId);
    }, [timeLeft]);

    const h = Math.floor(timeLeft / 3600);
    const m = Math.floor((timeLeft % 3600) / 60);
    const s = timeLeft % 60;

    return (
        <div className="countdown-container glass">
            <Clock size={16} className="clock-icon" />
            <span className="time-block">{h.toString().padStart(2, '0')}<span>s</span></span> :
            <span className="time-block">{m.toString().padStart(2, '0')}<span>d</span></span> :
            <span className="time-block">{s.toString().padStart(2, '0')}<span>s</span></span>
        </div>
    );
};

const Campaigns = () => {
    return (
        <section id="kampanyalar" className="campaigns-section">
            <div className="container">
                <div className="section-header text-center" style={{ marginBottom: '4rem' }}>
                    <motion.div
                        className="badge-pill glass mx-auto"
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ marginBottom: '1.5rem', display: 'inline-flex' }}
                    >
                        <Tag size={16} color="var(--accent-color)" /> ÖZEL İNDİRİMLER
                    </motion.div>
                    <motion.h2
                        className="section-title"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        Büyük <span className="gradient-text-accent">Fırsatlar</span>
                    </motion.h2>
                </div>

                <div className="campaigns-grid">
                    {campaignData.map((campaign, idx) => (
                        <motion.div
                            key={campaign.id}
                            className="campaign-card"
                            initial={{ opacity: 0, x: idx === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            whileHover={{ scale: 1.02 }}
                        >
                            <div className="campaign-bg">
                                <img src={campaign.image} alt={campaign.title} />
                                <div className="campaign-overlay"></div>
                            </div>

                            <div className="campaign-content">
                                <div className="campaign-top">
                                    <span className="campaign-badge" style={{ backgroundColor: campaign.accent }}>
                                        {campaign.badge}
                                    </span>
                                    <CountdownTimer seconds={campaign.timeRemaining} />
                                </div>

                                <div className="campaign-body">
                                    <h3>{campaign.title}</h3>
                                    <p>{campaign.description}</p>
                                </div>

                                <div className="campaign-footer">
                                    <button className="btn campaign-btn">
                                        Fırsatı Yakala <ArrowRight size={18} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Campaigns;
