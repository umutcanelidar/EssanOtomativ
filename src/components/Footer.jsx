import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Globe, Mail, Heart, MessageSquare, Search, PhoneCall } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="site-footer">
            {/* CTA SECTION */}
            <div className="cta-wrapper container">
                <motion.div
                    className="cta-glass glass"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="cta-content">
                        <h2 className="cta-title">Aracınız İçin <span className="gradient-text-accent">En İyisini</span> İstiyorsanız, Doğru Yerdesiniz.</h2>
                        <p className="cta-desc">Binlerce orijinal yedek parça ve oto servis ekipmanı TakımDeposu güvencesiyle tek tık uzağınızda.</p>
                    </div>
                    <div className="cta-actions">
                        <button className="btn btn-primary btn-lg">Hemen Alışverişe Başla</button>
                        <button className="btn btn-glass btn-lg glass"><PhoneCall size={20} style={{ marginRight: '8px' }} /> Bizi Arayın</button>
                    </div>
                </motion.div>
            </div>

            {/* FOOTER LINKS MAIN */}
            <div className="footer-main">
                <div className="container footer-grid">
                    <div className="footer-brand">
                        <div className="logo-container" style={{ marginBottom: '1.5rem' }}>
                            <div className="logo-icon">
                                <Rocket size={24} color="var(--accent-color)" />
                            </div>
                            <span className="logo-text gradient-text">TakımDeposu</span>
                        </div>
                        <p className="brand-desc">
                            Otomotiv servis ekipmanları, lifleri ve profesyonel el aletlerinde Türkiye'nin bir numaralı tedarik sitesi. Profesyoneller için tasarlandı.
                        </p>
                        <div className="social-links">
                            <a href="#" className="social-btn"><Globe size={20} /></a>
                            <a href="#" className="social-btn"><MessageSquare size={20} /></a>
                            <a href="#" className="social-btn"><Heart size={20} /></a>
                            <a href="#" className="social-btn"><Mail size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h4>Kategoriler</h4>
                        <ul>
                            <li><a href="#">Motor Parçaları</a></li>
                            <li><a href="#">Fren Sistemleri</a></li>
                            <li><a href="#">Süspansiyon</a></li>
                            <li><a href="#">Oto Lift Sistemleri</a></li>
                            <li><a href="#">Elektrikli El Aletleri</a></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4>Kurumsal</h4>
                        <ul>
                            <li><a href="#">Hakkımızda</a></li>
                            <li><a href="#">İletişim</a></li>
                            <li><a href="#">Sıkça Sorulan Sorular</a></li>
                            <li><a href="#">Garanti Şartları</a></li>
                            <li><a href="#">İade ve Değişim</a></li>
                        </ul>
                    </div>

                    <div className="footer-newsletter">
                        <h4>Bültene Abone Olun</h4>
                        <p>Kampanya ve fırsatlardan anında haberdar olmak için mail adresinizi bırakın.</p>
                        <div className="search-bar">
                            <input type="email" placeholder="E-posta adresiniz..." />
                            <button><Search size={20} /></button>
                        </div>
                    </div>
                </div>
            </div>

            {/* COPYRIGHT */}
            <div className="footer-copyright text-center">
                <p>&copy; {new Date().getFullYear()} TakımDeposu. Tüm Hakları Saklıdır.</p>
            </div>
        </footer>
    );
};

export default Footer;
