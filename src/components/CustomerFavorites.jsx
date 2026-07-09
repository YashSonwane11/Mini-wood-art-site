import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MessageCircle } from 'lucide-react';
import { getWhatsAppLink } from '../utils/whatsapp';

// Images imports
import imgDamruCharm from '../assets/WhatsApp Image 2026-07-09 at 2.17.08 PM.jpeg';
import imgPinkBow from '../assets/WhatsApp Image 2026-07-09 at 2.17.09 PM (1).jpeg';
import imgSunflowerBouquet from '../assets/WhatsApp Image 2026-07-09 at 2.17.09 PM.jpeg';
import imgSunflowerHanging from '../assets/WhatsApp Image 2026-07-09 at 2.17.10 PM.jpeg';
import imgBunnyCharm from '../assets/WhatsApp Image 2026-07-09 at 2.17.14 PM.jpeg';

const CustomerFavorites = memo(({ setSelectedProduct }) => {
  const favorites = [
    {
      id: 101,
      name: 'Maroon Damru Charm',
      category: '🌷 Aesthetic Collection',
      image: imgDamruCharm,
      tag: 'Traditional 🕉️',
      description: 'Handcrafted crochet damru charm in a rich maroon color. Perfect for car hanging or as a unique bag accessory.',
      options: ['Available in various colors', 'Adjustable hanging cord', 'Traditional design'],
    },
    {
      id: 102,
      name: 'Pink Bow Keychain',
      category: '🐰 Cute Collection',
      image: imgPinkBow,
      tag: 'Cute 🎀',
      description: 'Adorable pink crochet bow keychain. Adds a sweet and lovely touch to your keys or bags.',
      options: ['Available in custom colors', 'Silver key ring included', 'Perfect for gifting'],
    },
    {
      id: 103,
      name: 'Single Sunflower Bouquet',
      category: '💐 Bouquet Collection',
      image: imgSunflowerBouquet,
      tag: 'Sunshine 🌻',
      description: 'A beautiful single crochet sunflower wrapped elegantly as a mini bouquet. A wonderful gift to brighten someone\'s day.',
      options: ['Custom wrapper colors', 'Everlasting bloom', 'Personalized message tag'],
    },
    {
      id: 104,
      name: 'Sunflower Hanging Charm',
      category: '🌼 Floral Collection',
      image: imgSunflowerHanging,
      tag: 'Vibrant 🌻',
      description: 'Bright and cheerful sunflower hanging charm. Bring sunshine and positive vibes wherever you go.',
      options: ['Adjustable string length', 'Ideal for car mirror hanging', 'Hand-stitched details'],
    },
    {
      id: 105,
      name: 'Bunny Bag Charm',
      category: '🐰 Cute Collection',
      image: imgBunnyCharm,
      tag: 'Playful 🐰',
      description: 'Cute white bunny head crochet charm. A playful and aesthetic accessory for your tote bags or backpacks.',
      options: ['Available with different expressions', 'Key ring or lobster clasp', 'Soft and durable yarn'],
    }
  ];

  const handleWhatsappInquiry = (productName) => {
    window.open(getWhatsAppLink(productName), '_blank');
  };

  return (
    <section id="favorites" className="py-20 bg-secondary/20 relative overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute left-0 top-1/2 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-primary/20 text-primary text-[10px] font-bold tracking-widest uppercase mb-4"
          >
            <Sparkles className="h-3 w-3 fill-primary" />
            Most Loved Designs
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-text-dark mb-4"
          >
            Customer Favorites
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-body text-sm text-text-dark/75 leading-relaxed"
          >
            Our best-selling handmade crochet accessories. Crafted stitch by stitch with meticulous attention to detail.
          </motion.p>
        </div>

        {/* Favorites Carousel/Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-center">
          {favorites.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.02, 
                boxShadow: '0 20px 30px rgba(75, 55, 47, 0.08)' 
              }}
              onClick={() => setSelectedProduct(product)}
              className="group cursor-pointer bg-white rounded-3xl p-3 pb-5 shadow-soft border border-primary/5 transition-all duration-300 relative flex flex-col justify-between"
            >
              {/* Image & Tag */}
              <div className="relative overflow-hidden aspect-[4/4.5] rounded-2xl">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  loading="lazy"
                />
                <div className="absolute top-2.5 left-2.5 bg-white/95 shadow-soft border border-primary/10 rounded-full px-2.5 py-0.5 font-body text-[9px] font-bold text-text-dark">
                  {product.tag}
                </div>
              </div>

              {/* Product Info & Badges */}
              <div className="pt-4 flex flex-col flex-grow">
                {/* Badges */}
                <div className="flex items-center gap-1 mb-2">
                  <span className="px-2 py-0.5 rounded bg-secondary text-primary font-body text-[8px] font-bold uppercase tracking-wider">
                    ❤️ Handmade
                  </span>
                  <span className="px-2 py-0.5 rounded bg-accent/10 text-accent font-body text-[8px] font-bold uppercase tracking-wider">
                    ✨ Custom
                  </span>
                </div>

                <h3 className="font-heading text-base font-bold text-text-dark tracking-wide group-hover:text-primary transition-colors duration-200">
                  {product.name}
                </h3>
                
                <p className="font-body text-[9px] text-text-dark/45 uppercase tracking-wider mt-0.5">
                  {product.category.replace(/[^a-zA-Z0-9\s]/g, '').trim()}
                </p>
              </div>

              {/* Action Button */}
              <div className="mt-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleWhatsappInquiry(product.name);
                  }}
                  className="w-full py-2.5 bg-[#25D366] text-white font-body text-xs font-bold rounded-xl flex items-center justify-center gap-1 hover:opacity-90 transition-all duration-300 cursor-pointer shadow-soft"
                >
                  <MessageCircle className="h-3.5 w-3.5 fill-current" />
                  Enquire on WhatsApp
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default CustomerFavorites;
