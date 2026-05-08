import React from 'react';
import { motion } from 'framer-motion';
import { Truck, ShieldCheck, HeadphonesIcon, RefreshCcw } from 'lucide-react';
import './Features.css';

const featuresData = [
    {
        icon: <Truck size={32} />,
        title: 'Aynı Gün Kargo',
        description: 'Saat 15:00\'e kadar verilen tüm siparişlerde aynı gün kargo imkanı sunuyoruz.'
    },
    {
        icon: <ShieldCheck size={32} />,
        title: 'Orijinal Yedek Parça',
        description: 'Satışa sunduğumuz tüm ürünler üretici garantili ve %100 orijinaldir.'
    },
    {
        icon: <HeadphonesIcon size={32} />,
        title: '7/24 Uzman Desteği',
        description: 'Alanında uzman kadromuz, parça seçimi konusunda size yardımcı olmaya hazır.'
    },
    {
        icon: <RefreshCcw size={32} />,
        title: 'Kolay İade',
        description: 'Uyumsuz veya beklentiyi karşılamayan ürünler için sorgusuz sualsiz iade hakkı.'
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const Features = () => {
    return (
        <section id="features" className="features-section">
            <div className="container">

                <div className="section-header text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="section-title"
                    >
                        Neden <span className="gradient-text-accent">Bizi Seçmelisiniz?</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="section-desc"
                    >
                        Aracınızın tamir ve servis ihtiyaçlarında zaman ve kalite kilit roldedir. İşte size sunduğumuz avantajlar:
                    </motion.p>
                </div>

                <motion.div
                    className="features-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {featuresData.map((feature, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            className="feature-card glass"
                            whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0,0,0,0.4)" }}
                        >
                            <div className="feature-icon-wrapper">
                                {feature.icon}
                                <div className="icon-glow"></div>
                            </div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-description">{feature.description}</p>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
};

export default Features;
