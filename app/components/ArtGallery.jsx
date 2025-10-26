'use client';
import {useQuery} from "@tanstack/react-query";

import React, { useState } from 'react';
import { Search, ArrowLeft } from 'lucide-react';

const ArtGallery = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [hoveredCard, setHoveredCard] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const categories = [
    { 
      id: 1, 
      name: 'PAINTINGS', 
      subtitle: '& PRINTS', 
      img: 'https://picsum.photos/seed/paintings/600/600',
      description: 'Discover stunning paintings and prints from talented artists around the world. From classical oil paintings to modern abstract art, explore a diverse collection that brings color and life to any space.'
    },
    { 
      id: 2, 
      name: 'PHOTOGRAPHY', 
      subtitle: '', 
      img: 'https://picsum.photos/seed/photography/600/600',
      description: 'Capturing moments in time through the lens. Browse through breathtaking landscape photography, intimate portraits, and artistic documentary work from professional photographers worldwide.'
    },
    { 
      id: 3, 
      name: 'DRAWINGS', 
      subtitle: '& ILLUSTRATION', 
      img: 'https://picsum.photos/seed/drawings/600/600',
      description: 'Hand-crafted drawings and illustrations showcasing incredible skill and creativity. From pencil sketches to digital illustrations, find unique artwork that tells a story.'
    },
    { 
      id: 4, 
      name: 'DIGITAL ART', 
      subtitle: '', 
      img: 'https://picsum.photos/seed/digitalart/600/600',
      description: 'Experience the cutting edge of artistic expression through digital media. Contemporary digital artists push boundaries with innovative techniques and stunning visual effects.'
    },
    { 
      id: 5, 
      name: 'SCULPTURE', 
      subtitle: '& CARVINGS', 
      img: 'https://picsum.photos/seed/sculpture/600/600',
      description: 'Three-dimensional art that transforms space. Explore sculptures and carvings in various materials including stone, wood, metal, and clay from master craftspeople.'
    },
    { 
      id: 6, 
      name: 'CERAMICS', 
      subtitle: '& POTTERY', 
      img: 'https://picsum.photos/seed/ceramics/600/600',
      description: 'Functional art meets aesthetic beauty. Discover handcrafted ceramic pieces and pottery that blend traditional techniques with contemporary design.'
    },
    { 
      id: 7, 
      name: 'GLASS', 
      subtitle: '', 
      img: 'https://picsum.photos/seed/glass/600/600',
      description: 'Luminous and delicate glass artworks that play with light and color. From blown glass sculptures to stained glass panels, explore this mesmerizing medium.'
    },
    { 
      id: 8, 
      name: 'JEWELRY', 
      subtitle: '', 
      img: 'https://picsum.photos/seed/jewelry/600/600',
      description: 'Wearable art crafted with precision and passion. Browse unique jewelry pieces from artisan designers working with precious metals, gems, and innovative materials.'
    },
    { 
      id: 9, 
      name: 'FURNITURE', 
      subtitle: '', 
      img: 'https://picsum.photos/seed/furniture/600/600',
      description: 'Functional sculptures for your living space. Explore custom-made furniture pieces that combine craftsmanship, comfort, and artistic vision.'
    },
    { 
      id: 10, 
      name: 'TEXTILE', 
      subtitle: '& APPAREL', 
      img: 'https://picsum.photos/seed/textile/600/600',
      description: 'Fiber arts and wearable creations that showcase texture and pattern. From handwoven textiles to custom apparel, discover the art of fabric and thread.'
    },
    { 
      id: 11, 
      name: 'ANTIQUES', 
      subtitle: '& COLLECTIBLES', 
      img: 'https://picsum.photos/seed/antiques/600/600',
      description: 'Treasures from the past with stories to tell. Explore curated collections of antiques and collectibles that carry history and timeless beauty.'
    },
    { 
      id: 12, 
      name: 'CRAFTS', 
      subtitle: '& OTHER ART', 
      img: 'https://picsum.photos/seed/crafts/600/600',
      description: 'Diverse artistic expressions that defy categorization. Discover unique handmade crafts and mixed media artworks from creative artisans worldwide.'
    }
  ];

  const filteredCategories = categories.filter(cat =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cat.subtitle.toLowerCase().includes(searchTerm.toLowerCase())
  );
const { isPending, error, data } = useQuery({
        queryKey: ['repoData'],
        queryFn: () =>
            fetch(`https://api.unsplash.com/photos?page=${currentPage}`, {headers: {Authorization: 'Client-ID jkq8xwfWDiGfvSsvfth66GYbom4YUJZvO16D_8hhYH8'}}).then((res) =>
                res.json(),
       
            ),
    })
    console.log('data:', data)

  if (selectedCategory) {
    return (
      <div style={styles.container}>
        <div style={styles.detailContainer}>
          <button
            onClick={() => setSelectedCategory(null)}
            style={styles.backButton}
          >
            <ArrowLeft size={20} />
            Back to Gallery
          </button>

          <div style={styles.detailCard}>
            <div style={styles.detailGrid}>
              <div style={styles.detailImageContainer}>
                <img
                  src={selectedCategory.img}
                  alt={selectedCategory.name}
                  style={styles.detailImage}
                />
                <div style={styles.imageOverlay}></div>
              </div>

              <div style={styles.detailContent}>
                <h1 style={styles.detailTitle}>
                  {selectedCategory.name}
                </h1>
                {selectedCategory.subtitle && (
                  <p style={styles.detailSubtitle}>
                    {selectedCategory.subtitle}
                  </p>
                )}
                
                <div style={styles.divider}></div>

                <p style={styles.detailDescription}>
                  {selectedCategory.description}
                </p>

                <div style={styles.buttonGroup}>
                  <button style={styles.primaryButton}>
                    Browse Collection
                  </button>
                  <button style={styles.secondaryButton}>
                    View Artists
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <div style={styles.heroOverlay}></div>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>
            SIMPLY ART. SIMPLY BEAUTIFUL.
          </h1>
          <p style={styles.heroSubtitle}>
            For seventeen years, artists and buyers have trusted my web site to buy and sell fine art online
          </p>
          
          <div style={styles.searchBar}>
            <input
              type="text"
              placeholder="Enter keywords..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={styles.searchInput}
            />
            <button style={styles.searchButton}>
              <Search color="#1f2937" size={20} />
            </button>
          </div>
        </div>
      </div>

      <div style={styles.categoriesSection}>
        <h2 style={styles.categoriesTitle}>
          CATEGORIES
        </h2>
        
        <div style={styles.grid}>
          {filteredCategories.map((category) => (
            <div
              key={category.id}
              style={{
                ...styles.card,
                ...(hoveredCard === category.id ? styles.cardHover : {})
              }}
              onMouseEnter={() => setHoveredCard(category.id)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => setSelectedCategory(category)}
            >
              <img
                src={category.img}
                alt={category.name}
                style={{
                  ...styles.cardImage,
                  ...(hoveredCard === category.id ? styles.cardImageHover : {})
                }}
              />
              <div 
                style={{
                  ...styles.cardOverlay,
                  background: hoveredCard === category.id 
                    ? 'linear-gradient(to bottom right, rgba(251, 191, 36, 0.8), rgba(31, 41, 55, 0.8))' 
                    : 'rgba(31, 41, 55, 0.5)'
                }}
              ></div>
              <div style={styles.cardContent}>
                <h3 style={styles.cardTitle}>
                  {category.name}
                </h3>
                {category.subtitle && (
                  <p style={styles.cardSubtitle}>
                    {category.subtitle}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredCategories.length === 0 && (
          <div style={styles.noResults}>
            <p>No categories found matching "{searchTerm}"</p>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f9fafb',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  hero: {
    position: 'relative',
    height: '400px',
    background: 'linear-gradient(135deg, #1f2937 0%, #374151 50%, #1f2937 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to bottom, rgba(31, 41, 55, 0.6), rgba(31, 41, 55, 0.4))',
  },
  heroContent: {
    position: 'relative',
    zIndex: 10,
    textAlign: 'center',
    color: 'white',
    padding: '0 20px',
    maxWidth: '900px',
    width: '100%',
  },
  heroTitle: {
    fontSize: '3.5rem',
    fontWeight: 'bold',
    marginBottom: '16px',
    letterSpacing: '-0.025em',
  },
  heroSubtitle: {
    fontSize: '1.25rem',
    marginBottom: '32px',
    color: '#e5e7eb',
    fontWeight: '300',
  },
  searchBar: {
    display: 'flex',
    maxWidth: '800px',
    margin: '0 auto',
    backgroundColor: 'white',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  },
  searchInput: {
    flex: 1,
    padding: '16px 24px',
    fontSize: '1.125rem',
    border: 'none',
    outline: 'none',
    color: '#1f2937',
  },
  searchButton: {
    backgroundColor: '#fbbf24',
    border: 'none',
    padding: '0 32px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
  categoriesSection: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '64px 20px',
  },
  categoriesTitle: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '48px',
    letterSpacing: '-0.025em',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '24px',
  },
  card: {
    position: 'relative',
    height: '280px',
    borderRadius: '12px',
    overflow: 'hidden',
    cursor: 'pointer',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    transition: 'box-shadow 0.3s',
  },
  cardHover: {
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.5s',
  },
  cardImageHover: {
    transform: 'scale(1.1)',
  },
  cardOverlay: {
    position: 'absolute',
    inset: 0,
    transition: 'all 0.3s',
  },
  cardContent: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    padding: '16px',
  },
  cardTitle: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    letterSpacing: '0.05em',
    textAlign: 'center',
    margin: 0,
  },
  cardSubtitle: {
    fontSize: '1rem',
    letterSpacing: '0.05em',
    opacity: 0.9,
    fontWeight: '300',
    margin: '4px 0 0 0',
  },
  noResults: {
    textAlign: 'center',
    padding: '80px 0',
    color: '#6b7280',
    fontSize: '1.25rem',
  },
  detailContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '32px 20px',
  },
  backButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: '#4b5563',
    background: 'none',
    border: 'none',
    fontSize: '1.125rem',
    fontWeight: '500',
    cursor: 'pointer',
    marginBottom: '32px',
    padding: '8px 0',
    transition: 'color 0.3s',
  },
  detailCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    overflow: 'hidden',
    border: '1px solid #e5e7eb',
  },
  detailGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 0,
  },
  detailImageContainer: {
    position: 'relative',
    minHeight: '400px',
    backgroundColor: '#1f2937',
  },
  detailImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  imageOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to top, rgba(31, 41, 55, 0.4), transparent)',
  },
  detailContent: {
    padding: '48px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    background: 'linear-gradient(to bottom right, #f9fafb, #f3f4f6)',
  },
  detailTitle: {
    fontSize: '3rem',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '8px',
    letterSpacing: '-0.025em',
  },
  detailSubtitle: {
    fontSize: '1.25rem',
    color: '#fbbf24',
    marginBottom: '24px',
    fontWeight: '500',
    letterSpacing: '0.05em',
  },
  divider: {
    height: '4px',
    width: '80px',
    backgroundColor: '#fbbf24',
    marginBottom: '32px',
  },
  detailDescription: {
    fontSize: '1.125rem',
    color: '#4b5563',
    lineHeight: '1.75',
    marginBottom: '32px',
  },
  buttonGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  primaryButton: {
    width: '100%',
    backgroundColor: '#1f2937',
    color: 'white',
    padding: '16px 32px',
    borderRadius: '8px',
    border: 'none',
    fontSize: '1.125rem',
    fontWeight: '600',
    cursor: 'pointer',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.3s',
  },
  secondaryButton: {
    width: '100%',
    backgroundColor: 'transparent',
    color: '#1f2937',
    padding: '16px 32px',
    borderRadius: '8px',
    border: '2px solid #1f2937',
    fontSize: '1.125rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s',
  },
};

export default ArtGallery;

