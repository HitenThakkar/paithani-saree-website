import { useEffect, useState, useRef } from 'react'
import { 
  Menu, 
  X, 
  Phone, 
  Instagram, 
  Facebook, 
  MessageCircle,
  ArrowRight,
  Star,
  MapPin,
  Mail,
  Check,
  ExternalLink
} from 'lucide-react'
import './App.css'

// Product data
const products = [
  { id: 1, name: "Royal Blue Peacock Paithani", price: "₹25,999", image: "/images/product-1.jpg", motif: "Peacock Design" },
  { id: 2, name: "Maroon Lotus Paithani", price: "₹28,499", image: "/images/product-2.jpg", motif: "Lotus Border" },
  { id: 3, name: "Emerald Parrot Paithani", price: "₹26,999", image: "/images/product-3.jpg", motif: "Parrot Motif" },
  { id: 4, name: "Purple Mango Paithani", price: "₹24,999", image: "/images/product-4.jpg", motif: "Kairi Design" },
  { id: 5, name: "Pink Bangadi Mor Paithani", price: "₹29,999", image: "/images/product-5.jpg", motif: "Bangle Peacock" },
  { id: 6, name: "Mustard Traditional Paithani", price: "₹22,999", image: "/images/product-6.jpg", motif: "Classic Border" },
  { id: 7, name: "Black Gold Paithani", price: "₹32,999", image: "/images/product-7.jpg", motif: "All Over Zari" },
  { id: 8, name: "Dual Tone Red-Orange Paithani", price: "₹27,499", image: "/images/product-8.jpg", motif: "Double Pallu" },
]

// Testimonials data
const testimonials = [
  { id: 1, name: "Priya Sharma", location: "Mumbai", text: "The most beautiful Paithani I've ever owned. The craftsmanship is exquisite and the zari work is stunning. Perfect for my daughter's wedding!", rating: 5 },
  { id: 2, name: "Anjali Deshmukh", location: "Pune", text: "Authentic handwoven Paithani with such intricate details. You can feel the tradition in every thread. Highly recommended!", rating: 5 },
  { id: 3, name: "SnePatil", location: "Nagpur", text: "Ordered for my anniversary. The saree arrived beautifully packaged and exceeded all expectations. True heritage piece!", rating: 5 },
  { id: 4, name: "Meera Kulkarni", location: "Thane", text: "The customer service was excellent and the saree quality is unmatched. Will definitely order again for festive occasions.", rating: 5 },
  { id: 5, name: "Radha Iyer", location: "Bangalore", text: "As a Maharashtrian living away from home, this Paithani connects me to my roots. Absolutely beautiful craftsmanship!", rating: 5 },
  { id: 6, name: "Lakshmi Nair", location: "Chennai", text: "The gold zari work is mesmerizing. Wore it for Diwali and received so many compliments. Worth every penny!", rating: 5 },
]

// Instagram images
const instagramImages = [
  "/images/instagram-1.jpg",
  "/images/instagram-2.jpg",
  "/images/instagram-3.jpg",
  "/images/instagram-4.jpg",
  "/images/instagram-5.jpg",
  "/images/instagram-6.jpg",
]

function App() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set())
  const heroRef = useRef<HTMLElement>(null)

  // Handle scroll for navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]))
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const whatsappNumber = "7507957055"
  const whatsappLink = `https://wa.me/${whatsappNumber}`
  const instagramLink = "https://www.instagram.com/paithanisareeofficial?igsh=MXEzYmRwcGZzcnFvYg=="

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? 'glass-nav py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); scrollToSection('home') }}
              className="flex items-center gap-2"
            >
              <div className="w-10 h-10 bg-maroon rounded-full flex items-center justify-center">
                <span className="text-gold font-display font-bold text-lg">P</span>
              </div>
              <span className={`font-display font-semibold text-xl transition-colors duration-300 ${isScrolled ? 'text-maroon' : 'text-maroon'}`}>
                Paithani Saree
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('home')} className="nav-link">Home</button>
              <button onClick={() => scrollToSection('about')} className="nav-link">About</button>
              <button onClick={() => scrollToSection('collection')} className="nav-link">Collection</button>
              <button onClick={() => scrollToSection('testimonials')} className="nav-link">Reviews</button>
              <button onClick={() => scrollToSection('contact')} className="nav-link">Contact</button>
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm"
              >
                <Phone className="w-4 h-4" />
                Order on WhatsApp
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-maroon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="px-4 py-4 bg-white/95 backdrop-blur-lg border-t border-maroon/10">
            <div className="flex flex-col gap-4">
              <button onClick={() => scrollToSection('home')} className="text-left py-2 text-maroon font-medium">Home</button>
              <button onClick={() => scrollToSection('about')} className="text-left py-2 text-maroon font-medium">About</button>
              <button onClick={() => scrollToSection('collection')} className="text-left py-2 text-maroon font-medium">Collection</button>
              <button onClick={() => scrollToSection('testimonials')} className="text-left py-2 text-maroon font-medium">Reviews</button>
              <button onClick={() => scrollToSection('contact')} className="text-left py-2 text-maroon font-medium">Contact</button>
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm mt-2"
              >
                <Phone className="w-4 h-4" />
                Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        id="home" 
        ref={heroRef}
        className="relative min-h-screen flex items-center pt-20 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #fcedef 0%, #fff 50%, #fcedef 100%)' }}
      >
        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-maroon/5 rounded-full blur-3xl" />
        
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 py-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className={`space-y-6 transition-all duration-1000 ${visibleSections.has('home') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-px bg-maroon" />
                <span className="section-subtitle mb-0">Timeless Elegance</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-medium text-maroon leading-tight">
                Discover the Beauty of{' '}
                <span className="relative">
                  Paithani
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none">
                    <path d="M2 6C50 2 150 2 198 6" stroke="#f8d675" strokeWidth="3" strokeLinecap="round"/>
                  </svg>
                </span>{' '}
                Sarees
              </h1>
              
              <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
                Experience the rich heritage of Maharashtra's finest handwoven silk sarees, 
                crafted with tradition, love, and over 2000 years of weaving excellence.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <button 
                  onClick={() => scrollToSection('collection')}
                  className="btn-primary"
                >
                  Explore Collection
                  <ArrowRight className="w-5 h-5" />
                </button>
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Order
                </a>
              </div>
              
              {/* Stats */}
              <div className="flex gap-8 pt-8 border-t border-maroon/10">
                <div>
                  <p className="text-3xl font-display font-semibold text-maroon">2000+</p>
                  <p className="text-sm text-gray-500">Years of Heritage</p>
                </div>
                <div>
                  <p className="text-3xl font-display font-semibold text-maroon">500+</p>
                  <p className="text-sm text-gray-500">Happy Customers</p>
                </div>
                <div>
                  <p className="text-3xl font-display font-semibold text-maroon">100%</p>
                  <p className="text-sm text-gray-500">Handwoven</p>
                </div>
              </div>
            </div>
            
            {/* Hero Image */}
            <div className={`relative transition-all duration-1000 delay-300 ${visibleSections.has('home') ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="relative">
                {/* Decorative Frame */}
                <div className="absolute -inset-4 border-2 border-gold/30 rounded-lg" />
                <div className="absolute -inset-8 border border-maroon/10 rounded-lg" />
                
                {/* Main Image */}
                <div className="relative rounded-lg overflow-hidden shadow-2xl">
                  <img 
                    src="/images/hero-saree.jpg" 
                    alt="Beautiful Paithani Saree"
                    className="w-full h-auto object-cover"
                  />
                  
                  {/* Overlay Badge */}
                  <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm px-4 py-3 rounded-lg shadow-lg">
                    <p className="text-xs text-maroon/70 uppercase tracking-wider">Premium Collection</p>
                    <p className="text-lg font-display font-semibold text-maroon">Pure Silk & Real Zari</p>
                  </div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-6 -right-6 w-20 h-20 bg-gold rounded-full flex items-center justify-center shadow-lg animate-float">
                  <span className="text-maroon font-display font-bold text-sm text-center">New<br/>Arrival</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 lg:py-32 relative overflow-hidden">
        <div className="mandala-pattern absolute inset-0 opacity-50" />
        
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <div className={`relative transition-all duration-1000 ${visibleSections.has('about') ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="relative">
                {/* Decorative Border */}
                <div className="absolute -inset-3 border-2 border-gold rounded-lg" />
                <div className="absolute top-4 -right-4 w-full h-full bg-maroon/10 rounded-lg -z-10" />
                
                <div className="rounded-lg overflow-hidden shadow-card">
                  <img 
                    src="/images/about-saree.jpg" 
                    alt="Paithani Saree Craftsmanship"
                    className="w-full h-auto object-cover"
                  />
                </div>
                
                {/* Experience Badge */}
                <div className="absolute -bottom-6 -right-6 bg-maroon text-white px-6 py-4 rounded-lg shadow-xl">
                  <p className="text-3xl font-display font-bold">2000+</p>
                  <p className="text-sm text-white/80">Years of Tradition</p>
                </div>
              </div>
            </div>
            
            {/* Content */}
            <div className={`space-y-6 transition-all duration-1000 delay-200 ${visibleSections.has('about') ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-px bg-maroon" />
                <span className="section-subtitle mb-0">About Paithani</span>
              </div>
              
              <h2 className="section-title">
                A Legacy Woven in<br/>Silk and Gold
              </h2>
              
              <p className="text-gray-600 leading-relaxed">
                Originating from Paithan, Maharashtra, our sarees represent over 2000 years of weaving 
                tradition. Each piece is handwoven with pure silk and real zari, featuring intricate 
                motifs inspired by nature and mythology.
              </p>
              
              <p className="text-gray-600 leading-relaxed">
                The Paithani saree, also known as the "Queen of Silks," was once worn only by royalty 
                and aristocrats. Today, we bring this timeless heritage to you, preserving the authentic 
                craftsmanship passed down through generations of master weavers.
              </p>
              
              {/* Features */}
              <div className="grid sm:grid-cols-2 gap-4 pt-4">
                {[
                  'Pure silk with real gold zari work',
                  'Traditional motifs: peacocks, lotus, parrots',
                  'Handwoven by master artisans',
                  'Each saree takes 3-6 months to complete'
                ].map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-gold rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-maroon" />
                    </div>
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
              
              <button 
                onClick={() => scrollToSection('collection')}
                className="btn-primary mt-6"
              >
                View Our Collection
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Collection Section */}
      <section id="collection" className="py-20 lg:py-32 bg-maroon relative overflow-hidden">
        {/* Decorative Top Border */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-gold via-yellow-300 to-gold" />
        
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
          {/* Header */}
          <div className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-1000 ${visibleSections.has('collection') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-px bg-gold" />
              <span className="text-gold text-sm uppercase tracking-widest font-medium">Our Collection</span>
              <div className="w-12 h-px bg-gold" />
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-medium text-white mb-4">
              Exquisite Paithani Sarees
            </h2>
            <p className="text-white/70">
              Explore our curated collection of authentic handwoven Paithani sarees, 
              each telling a unique story of craftsmanship.
            </p>
          </div>
          
          {/* Product Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <div 
                key={product.id}
                className={`group bg-white rounded-lg overflow-hidden shadow-card card-hover transition-all duration-700 ${
                  visibleSections.has('collection') 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Image */}
                <div className="relative image-zoom aspect-[3/4]">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Motif Badge */}
                  <div className="absolute top-3 left-3 bg-maroon/90 text-white text-xs px-2 py-1 rounded">
                    {product.motif}
                  </div>
                  
                  {/* Quick Order Overlay */}
                  <div className="absolute inset-0 bg-maroon/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <a 
                      href={`${whatsappLink}?text=Hi, I'm interested in ordering the ${product.name} (${product.price})`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Order Now
                    </a>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-4">
                  <h3 className="font-display font-medium text-maroon mb-1 line-clamp-1">{product.name}</h3>
                  <p className="text-gold font-semibold text-lg mb-3">{product.price}</p>
                  <a 
                    href={`${whatsappLink}?text=Hi, I'm interested in ordering the ${product.name} (${product.price})`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp w-full text-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Order on WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
          
          {/* View More */}
          <div className="text-center mt-12">
            <a 
              href={instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-gold hover:text-white transition-colors duration-300"
            >
              <span>View More on Instagram</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
        
        {/* Decorative Bottom Border */}
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-gold via-yellow-300 to-gold" />
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 lg:py-32 bg-light-pink relative overflow-hidden">
        <div className="mandala-pattern absolute inset-0 opacity-30" />
        
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 relative">
          {/* Header */}
          <div className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-1000 ${visibleSections.has('testimonials') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-px bg-maroon" />
              <span className="section-subtitle mb-0">Testimonials</span>
              <div className="w-12 h-px bg-maroon" />
            </div>
            <h2 className="section-title">
              What Our Customers Say
            </h2>
          </div>
          
          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div 
                key={testimonial.id}
                className={`bg-white p-6 rounded-lg shadow-card transition-all duration-700 hover:-translate-y-2 hover:shadow-card-hover ${
                  visibleSections.has('testimonials') 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                
                {/* Quote */}
                <p className="text-gray-600 mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>
                
                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-maroon rounded-full flex items-center justify-center">
                    <span className="text-white font-display font-semibold">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-maroon">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Section */}
      <section id="instagram" className="py-20 lg:py-32 relative overflow-hidden">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
          {/* Header */}
          <div className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-1000 ${visibleSections.has('instagram') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center justify-center gap-3 mb-4">
              <Instagram className="w-6 h-6 text-maroon" />
              <span className="section-subtitle mb-0">Follow Us</span>
            </div>
            <h2 className="section-title mb-2">
              @paithanisareeofficial
            </h2>
            <p className="text-gray-600">
              Follow our journey and discover the latest collections
            </p>
          </div>
          
          {/* Instagram Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {instagramImages.map((image, index) => (
              <a 
                key={index}
                href={instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative aspect-square overflow-hidden rounded-lg transition-all duration-700 hover:scale-105 hover:shadow-xl ${
                  visibleSections.has('instagram') 
                    ? 'opacity-100 scale-100' 
                    : 'opacity-0 scale-95'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <img 
                  src={image} 
                  alt={`Instagram post ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-maroon/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Instagram className="w-8 h-8 text-white" />
                </div>
              </a>
            ))}
          </div>
          
          {/* Follow Button */}
          <div className="text-center mt-12">
            <a 
              href={instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <Instagram className="w-5 h-5" />
              Follow Us on Instagram
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-maroon text-white relative overflow-hidden">
        {/* Decorative Top Border */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold via-yellow-300 to-gold" />
        
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
                  <span className="text-maroon font-display font-bold text-lg">P</span>
                </div>
                <span className="font-display font-semibold text-xl text-white">
                  Paithani Saree
                </span>
              </div>
              
              <p className="text-white/70 mb-6 max-w-md leading-relaxed">
                Bringing the timeless elegance of traditional Paithani sarees to the modern world. 
                Each piece is a masterpiece of craftsmanship, woven with heritage and love.
              </p>
              
              {/* Social Links */}
              <div className="flex gap-4">
                <a 
                  href={instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold hover:text-maroon transition-all duration-300"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="#"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold hover:text-maroon transition-all duration-300"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold hover:text-maroon transition-all duration-300"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            {/* Quick Links */}
            <div>
              <h4 className="font-display font-semibold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {[
                  { label: 'Home', id: 'home' },
                  { label: 'About', id: 'about' },
                  { label: 'Collection', id: 'collection' },
                  { label: 'Reviews', id: 'testimonials' },
                  { label: 'Contact', id: 'contact' },
                ].map((link) => (
                  <li key={link.id}>
                    <button 
                      onClick={() => scrollToSection(link.id)}
                      className="text-white/70 hover:text-gold transition-colors duration-300"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Contact Info */}
            <div>
              <h4 className="font-display font-semibold text-lg mb-6">Contact Us</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <span className="text-white/70">
                    Paithan, Aurangabad,<br />
                    Maharashtra, India
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gold flex-shrink-0" />
                  <a 
                    href={`tel:+91${whatsappNumber}`}
                    className="text-white/70 hover:text-gold transition-colors duration-300"
                  >
                    +91 {whatsappNumber}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gold flex-shrink-0" />
                  <a 
                    href="mailto:info@paithanisaree.com"
                    className="text-white/70 hover:text-gold transition-colors duration-300"
                  >
                    info@paithanisaree.com
                  </a>
                </li>
              </ul>
              
              {/* WhatsApp CTA */}
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold mt-6 w-full"
              >
                <MessageCircle className="w-5 h-5" />
                Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
        
        {/* Copyright Bar */}
        <div className="border-t border-white/10">
          <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-white/50 text-sm">
                © 2024 Paithani Saree. All rights reserved.
              </p>
              <p className="text-white/50 text-sm">
                Crafted with ❤️ in Maharashtra
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-green-600 hover:scale-110 transition-all duration-300 z-50"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
    </div>
  )
}

export default App
