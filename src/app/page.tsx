"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Palette, 
  Download, 
  RefreshCw, 
  Zap, 
  Info, 
  ChevronRight,
  Loader2,
  CheckCircle2,
  Building2,
  Briefcase,
  Rocket
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface BrandAnalysis {
  dallePrompt: string;
  primaryColor: { hex: string; meaning: string };
  secondaryColors: { hex: string; label: string }[];
  rationale: string;
}

interface GenerationResult {
  imageUrl: string;
  analysis: BrandAnalysis;
}

export default function BrandForge() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [formData, setFormData] = useState({
    brandName: '',
    tagline: '',
    industry: 'Technology',
    personality: 'Modern & Minimalist',
    colorVibe: 'Sleek & Professional'
  });

  const industries = [
    'Technology', 'Healthcare', 'Finance', 'Education', 
    'Food & Beverage', 'Retail', 'Real Estate', 'Entertainment',
    'Eco-friendly', 'Luxury Fashion', 'Sports', 'Automotive'
  ];

  const personalities = [
    'Modern & Minimalist', 'Playful & Energetic', 'Elegant & Sophisticated',
    'Rugged & Outdoorsy', 'Trustworthy & Traditional', 'Futuristic & Tech-focused'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.brandName) return;

    setLoading(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Generation failed');

      const data = await response.json();
      setResult(data);
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: [data.analysis.primaryColor.hex, '#6366f1', '#a855f7']
      });
    } catch (error) {
      console.error(error);
      alert('Failed to generate logo. Please check your API key.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!result) return;
    try {
      const response = await fetch(result.imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${formData.brandName}-logo.png`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  return (
    <main>
      <div className="container">
        {/* Header */}
        <header style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <div style={{ 
                background: 'var(--primary)', 
                padding: '0.5rem', 
                borderRadius: '10px',
                color: 'white'
              }}>
                <Zap size={24} />
              </div>
              <span style={{ fontWeight: 800, fontSize: '1.2rem', letterSpacing: '1px' }}>BRANDFORGE AI</span>
            </div>
            <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>
              Forge Your <span className="premium-gradient">Brand Identity</span>
            </h1>
            <p style={{ color: 'var(--muted-foreground)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
              Professional logo generation with AI-driven color psychology insights. 
              Build a scalable brand in seconds.
            </p>
          </motion.div>
        </header>

        <div className="grid-layout">
          {/* Left: Input Form */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card" 
            style={{ padding: '2.5rem' }}
          >
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label className="input-label">Brand Name</label>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="e.g. Lumina Tech"
                  value={formData.brandName}
                  onChange={e => setFormData({...formData, brandName: e.target.value})}
                  required
                />
              </div>

              <div className="input-group">
                <label className="input-label">Tagline (Optional)</label>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="e.g. Illuminating the future"
                  value={formData.tagline}
                  onChange={e => setFormData({...formData, tagline: e.target.value})}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="input-group">
                  <label className="input-label">Industry</label>
                  <select 
                    className="input-field"
                    value={formData.industry}
                    onChange={e => setFormData({...formData, industry: e.target.value})}
                  >
                    {industries.map(i => <option key={i} value={i}>{i}</option>)}
                  </select>
                </div>
                <div className="input-group">
                  <label className="input-label">Personality</label>
                  <select 
                    className="input-field"
                    value={formData.personality}
                    onChange={e => setFormData({...formData, personality: e.target.value})}
                  >
                    {personalities.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
              </div>

              <div className="input-group">
                <label className="input-label">Preferred Vibe / Style</label>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="e.g. High-end, Dark mode, Organic..."
                  value={formData.colorVibe}
                  onChange={e => setFormData({...formData, colorVibe: e.target.value})}
                />
              </div>

              <button 
                type="submit" 
                className="btn btn-primary" 
                style={{ width: '100%', marginTop: '1rem', gap: '0.5rem' }}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Forging Brand...
                  </>
                ) : (
                  <>
                    <Sparkles size={20} />
                    Generate Identity
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Right: Results Display */}
          <div style={{ position: 'sticky', top: '2rem' }}>
            <AnimatePresence mode="wait">
              {!result && !loading && (
                <motion.div 
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="glass-card"
                  style={{ 
                    height: '100%', 
                    minHeight: '500px',
                    display: 'flex', 
                    flexDirection: 'column',
                    alignItems: 'center', 
                    justifyContent: 'center',
                    padding: '2rem',
                    textAlign: 'center',
                    borderStyle: 'dashed',
                    borderWidth: '2px'
                  }}
                >
                  <div style={{ 
                    width: '64px', 
                    height: '64px', 
                    background: 'var(--accent)', 
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--primary)',
                    marginBottom: '1.5rem'
                  }}>
                    <Rocket size={32} />
                  </div>
                  <h3 style={{ marginBottom: '0.5rem' }}>Ready to Forge?</h3>
                  <p style={{ color: 'var(--muted-foreground)' }}>
                    Fill in your brand details to generate a professional logo and custom color palette.
                  </p>
                </motion.div>
              )}

              {loading && (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="glass-card"
                  style={{ 
                    height: '100%', 
                    minHeight: '500px',
                    display: 'flex', 
                    flexDirection: 'column',
                    alignItems: 'center', 
                    justifyContent: 'center',
                    padding: '2rem'
                  }}
                >
                  <div className="logo-preview-container loading-shimmer" style={{ width: '100%', height: '300px', marginBottom: '2rem' }}>
                    <Loader2 size={48} className="animate-spin" style={{ color: 'var(--border)' }} />
                  </div>
                  <div style={{ width: '100%' }}>
                    <div className="loading-shimmer" style={{ height: '24px', width: '60%', borderRadius: '4px', marginBottom: '1rem' }} />
                    <div className="loading-shimmer" style={{ height: '16px', width: '90%', borderRadius: '4px', marginBottom: '0.5rem' }} />
                    <div className="loading-shimmer" style={{ height: '16px', width: '80%', borderRadius: '4px' }} />
                  </div>
                </motion.div>
              )}

              {result && !loading && (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="animate-fade-in"
                >
                  <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
                    <div className="logo-preview-container" style={{ marginBottom: '1.5rem' }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img 
                        src={result.imageUrl} 
                        alt="Generated Logo" 
                        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                      />
                    </div>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <button onClick={handleDownload} className="btn btn-secondary" style={{ gap: '0.5rem' }}>
                        <Download size={18} /> PNG
                      </button>
                      <button onClick={handleSubmit} className="btn btn-secondary" style={{ gap: '0.5rem' }}>
                        <RefreshCw size={18} /> Regenerate
                      </button>
                    </div>
                  </div>

                  <div className="glass-card" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                      <Palette size={20} className="premium-gradient" />
                      <h3 style={{ fontSize: '1.25rem' }}>Brand Psychology</h3>
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <div 
                          style={{ 
                            width: '40px', 
                            height: '40px', 
                            borderRadius: '8px', 
                            backgroundColor: result.analysis.primaryColor.hex,
                            boxShadow: 'var(--shadow-md)'
                          }} 
                        />
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Primary: {result.analysis.primaryColor.hex}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--muted-foreground)' }}>{result.analysis.primaryColor.meaning}</div>
                        </div>
                      </div>

                      <div className="palette-grid">
                        {result.analysis.secondaryColors.map((color, idx) => (
                          <div key={idx} className="color-swatch" style={{ backgroundColor: color.hex }}>
                            <span title={color.label}>{color.hex}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={{ background: 'var(--accent)', padding: '1.25rem', borderRadius: 'var(--radius)', border: '1px solid rgba(var(--primary-rgb), 0.1)' }}>
                      <div style={{ display: 'flex', gap: '0.75rem' }}>
                        <Info size={18} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '2px' }} />
                        <p style={{ fontSize: '0.9rem', color: 'var(--secondary-foreground)', lineHeight: 1.6 }}>
                          {result.analysis.rationale}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Footer Features */}
        <div style={{ 
          marginTop: '6rem', 
          display: 'grid', 
          gridTemplateColumns: 'repeat(3, 1fr)', 
          gap: '2rem',
          paddingBottom: '4rem'
        }}>
          {[
            { 
              icon: <CheckCircle2 size={24} />, 
              title: 'Vector Quality', 
              desc: 'High-resolution outputs suitable for both web and large-scale print.' 
            },
            { 
              icon: <Building2 size={24} />, 
              title: 'Industry Aligned', 
              desc: 'Context-aware designs that resonate with your specific market segment.' 
            },
            { 
              icon: <Zap size={24} />, 
              title: 'Instant Iteration', 
              desc: 'Refine your brand identity in real-time with our rapid generation engine.' 
            }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + (i * 0.1) }}
              className="glass-card" 
              style={{ padding: '2rem' }}
            >
              <div style={{ color: 'var(--primary)', marginBottom: '1rem' }}>{feature.icon}</div>
              <h4 style={{ marginBottom: '0.5rem' }}>{feature.title}</h4>
              <p style={{ color: 'var(--muted-foreground)', fontSize: '0.9rem' }}>{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </main>
  );
}
