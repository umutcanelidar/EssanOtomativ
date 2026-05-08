import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import './Showcase.css';

const categories = [
    {
        id: 1,
        name: 'Fren Sistemleri',
        image: 'https://images.unsplash.com/photo-1635398282361-9f9393e9eac1?auto=format&fit=crop&w=500&q=80',
        itemCount: '1,200+ Ürün'
    },
    {
        id: 2,
        name: 'Motor Parçaları',
        image: 'https://images.unsplash.com/photo-1606555198884-bb97bd66acc4?auto=format&fit=crop&w=500&q=80',
        itemCount: '3,400+ Ürün'
    },
    {
        id: 3,
        name: 'Süspansiyon',
        image: 'https://images.unsplash.com/photo-1629851614275-0e318cf301f2?auto=format&fit=crop&w=500&q=80',
        itemCount: '850+ Ürün'
    },
    {
        id: 4,
        name: 'Elektrik & Akü',
        image: 'https://images.unsplash.com/photo-1590439162986-778ea2ca2e6b?auto=format&fit=crop&w=500&q=80',
        itemCount: '920+ Ürün'
    }
];

const Showcase = () => {
    return (
        <section id="kategoriler" className="showcase-section">
            <div className="container">
                <div className="showcase-header">
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="section-title"
                        >
                            Kategorilere Göz Atın
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="section-desc text-left"
                        >
                            İhtiyacınız olan parçayı hızlıca bulun.
                        </motion.p>
                    </div>
                    <motion.button
                        className="btn btn-outline"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        Tümünü Gör <ArrowUpRight size={18} />
                    </motion.button>
                </div>

                <div className="showcase-grid">
                    {categories.map((cat, index) => (
                        <motion.div
                            key={cat.id}
                            className="category-card"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover="hover"
                        >
                            <div className="category-img-wrapper">
                                <motion.div className="overlay" variants={{ hover: { opacity: 0.4 } }}></motion.div>
                                <motion.img
                                    src={cat.image}
                                    alt={cat.name}
                                    variants={{ hover: { scale: 1.1 } }}
                                    transition={{ duration: 0.4 }}
                                />
                            </div>
                            <div className="category-content">
                                <h3>{cat.name}</h3>
                                <span className="item-count">{cat.itemCount}</span>
                                <motion.div
                                    className="arrow-icon-circle"
                                    variants={{
                                        hover: { x: 5, y: -5, backgroundColor: "var(--accent-color)" }
                                    }}
                                >
                                    <ArrowUpRight size={20} />
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Showcase;
