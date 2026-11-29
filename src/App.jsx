import React, { useState, useEffect } from 'react'
import './App.css'
import { 
  Menu, 
  X, 
  ChevronRight, 
  Instagram, 
  Youtube, 
  Mail,
  Send,
  Cpu,
  Bluetooth,
  Battery,
  Zap,
  Users,
  Award,
  ShoppingBag,
  ArrowRight,
  CheckCircle,
  Phone,
  MapPin,
  Sparkles
} from 'lucide-react'

// Logo Component (Text-based as requested - you can replace with actual PNG)
// const Logo = () => (
//   <div className="logo">
//     <span className="logo-forge">FORGE</span>
//     <span className="logo-yantra">Yantra</span>
//     <div className="logo-icon">
//       <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <path d="M16 4L4 12L16 20L28 12L16 4Z" stroke="#FF6A00" strokeWidth="2" fill="none"/>
//         <path d="M16 20L16 28" stroke="#FF6A00" strokeWidth="2"/>
//         <path d="M10 24L22 24" stroke="#C0C0C0" strokeWidth="2"/>
//         <circle cx="16" cy="12" r="3" fill="#FF6A00"/>
//       </svg>
//     </div>
//   </div>
// )
const Logo = () => (
  <img src="/logo.png" alt="FORGEYantra" style={{ height: '40px' }} />
)

// Navigation Component
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Kit', href: '#kit' },
    { name: 'Why Us', href: '#why' },
    { name: 'Coming Soon', href: '#coming-soon' },
    { name: 'Waitlist', href: '#waitlist' },
  ]

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#home" className="nav-logo">
          <Logo />
        </a>
        
        <div className="nav-menu" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </div>

        <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.name}>
              <a href={link.href} onClick={() => setIsOpen(false)}>
                {link.name}
              </a>
            </li>
          ))}
          <li>
            <button className="nav-waitlist-btn" onClick={() => {
              document.querySelector('#waitlist')?.scrollIntoView({ behavior: 'smooth' })
              setIsOpen(false)
            }}>
              Join Waitlist
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}

// Hero Section
const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-bg"></div>
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={16} />
            <span>Launching Soon</span>
          </div>
          <h1 className="hero-title">
            Build Your First Robot.
            <span className="hero-title-highlight"> Start Your Engineering Journey.</span>
          </h1>
          <p className="hero-subtitle">
            FORGEYantra creates DIY robotics kits that help students learn by building real machines.
            Join the maker revolution today.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => document.querySelector('#waitlist')?.scrollIntoView({ behavior: 'smooth' })}>
              Join Waitlist <ChevronRight size={18} />
            </button>
            <button className="btn-secondary" onClick={() => document.querySelector('#kit')?.scrollIntoView({ behavior: 'smooth' })}>
              Explore Kit
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-number">₹1499</div>
              <div className="stat-label">Starting Price</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <div className="stat-number">4WD</div>
              <div className="stat-label">Drive System</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <div className="stat-number">Arduino</div>
              <div className="stat-label">Based</div>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <div className="robot-car-preview">
            <div className="preview-glow"></div>
            <div className="preview-content">
              <Cpu size={48} color="#FF6A00" />
              <div className="preview-wheels">
                <div className="wheel"></div>
                <div className="wheel"></div>
                <div className="wheel"></div>
                <div className="wheel"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// About Section
const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <h2>About <span className="gradient-text">FORGEYantra</span></h2>
          <div className="section-line"></div>
        </div>
        <div className="about-content">
          <div className="about-text">
            <p className="about-paragraph">
              FORGEYantra is building an Indian robotics ecosystem where students can build machines, 
              learn electronics, and later compete through robotics challenges.
            </p>
            <p className="about-paragraph">
              We believe that the best way to learn engineering is by doing. Our DIY robotics kits 
              are designed to make complex concepts accessible and exciting for students, beginners, 
              and hobbyists alike.
            </p>
            <div className="about-features">
              <div className="about-feature">
                <CheckCircle size={20} color="#FF6A00" />
                <span>Hands-on Learning</span>
              </div>
              <div className="about-feature">
                <CheckCircle size={20} color="#FF6A00" />
                <span>Indian Innovation</span>
              </div>
              <div className="about-feature">
                <CheckCircle size={20} color="#FF6A00" />
                <span>Future Battles</span>
              </div>
            </div>
          </div>
          <div className="about-stats">
            <div className="stat-card">
              <div className="stat-card-number">2024</div>
              <div className="stat-card-label">Founded</div>
            </div>
            <div className="stat-card">
              <div className="stat-card-number">1st</div>
              <div className="stat-card-label">Product Launch</div>
            </div>
            <div className="stat-card">
              <div className="stat-card-number">1000+</div>
              <div className="stat-card-label">Community Members</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Kit Section
const Kit = () => {
  const components = [
    'Arduino UNO', 'HC-05 Bluetooth Module', 'L298N Motor Driver',
    '4 BO Motors', '4 Wheels', 'Chassis', 'Battery Holder',
    'Caster Wheel', 'Jumper Wires', 'USB Cable', 'Screws & Nuts', 'User Manual'
  ]

  const features = [
    'Bluetooth Controlled', 'DIY Friendly', 'Arduino Based',
    '4WD Drive', 'Beginner Friendly', 'Upgradeable', 'Learning Focused'
  ]

  return (
    <section id="kit" className="kit">
      <div className="container">
        <div className="section-header">
          <h2>Our First <span className="gradient-text">Robotics Kit</span></h2>
          <div className="section-line"></div>
        </div>
        
        <div className="kit-badge">
          <span>FORGEYantra Robotics Starter Kit</span>
        </div>
        
        <div className="kit-grid">
          <div className="kit-info">
            <h3>Bluetooth Controlled 4WD Robot Car Kit</h3>
            <p className="kit-price">Expected Launch Price: <span className="price-highlight">₹1499</span> approx.</p>
            
            <div className="kit-features">
              <h4>Key Features</h4>
              <div className="features-grid">
                {features.map((feature, index) => (
                  <div key={index} className="feature-tag">
                    <Zap size={14} color="#FF6A00" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="kit-components">
              <h4>What's Included</h4>
              <div className="components-grid">
                {components.map((component, index) => (
                  <div key={index} className="component-item">
                    <CheckCircle size={14} color="#C0C0C0" />
                    <span>{component}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="kit-visual">
            <div className="kit-visual-card">
              <div className="kit-visual-icon">
                <Bluetooth size={64} color="#FF6A00" />
              </div>
              <div className="kit-specs">
                <div className="spec">
                  <span>Control:</span>
                  <strong>Bluetooth (HC-05)</strong>
                </div>
                <div className="spec">
                  <span>Brain:</span>
                  <strong>Arduino UNO</strong>
                </div>
                <div className="spec">
                  <span>Power:</span>
                  <strong>L298N Motor Driver</strong>
                </div>
                <div className="spec">
                  <span>Drive:</span>
                  <strong>4WD System</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Why Us Section
const WhyUs = () => {
  const reasons = [
    { icon: <Cpu size={32} />, title: 'Learn by building', desc: 'Hands-on experience with real components' },
    { icon: <ShoppingBag size={32} />, title: 'Affordable robotics kits', desc: 'Quality education at student-friendly prices' },
    { icon: <Users size={32} />, title: 'Beginner-friendly guidance', desc: 'Step-by-step tutorials and support' },
    { icon: <Award size={32} />, title: 'Premium packaging', desc: 'Everything organized in one box' },
    { icon: <MapPin size={32} />, title: 'Indian maker community', desc: 'Join a growing community of makers' },
    { icon: <Zap size={32} />, title: 'Future battle arena', desc: 'Compete in exciting robot battles' },
  ]

  return (
    <section id="why" className="why-us">
      <div className="container">
        <div className="section-header">
          <h2>Why <span className="gradient-text">FORGEYantra</span></h2>
          <div className="section-line"></div>
        </div>
        <div className="reasons-grid">
          {reasons.map((reason, index) => (
            <div key={index} className="reason-card">
              <div className="reason-icon">{reason.icon}</div>
              <h3>{reason.title}</h3>
              <p>{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Coming Soon Section
const ComingSoon = () => {
  const upcoming = [
    { name: 'Bluetooth Robot Car Kit', status: 'Coming Soon', highlight: true },
    { name: 'Battle Bot Kit', status: 'In Development' },
    { name: 'Obstacle Avoidance Kit', status: 'Planning' },
    { name: 'FORGEYantra Arena', status: 'Coming 2026' },
  ]

  return (
    <section id="coming-soon" className="coming-soon">
      <div className="container">
        <div className="section-header">
          <h2>Coming <span className="gradient-text">Soon</span></h2>
          <div className="section-line"></div>
        </div>
        <div className="upcoming-grid">
          {upcoming.map((item, index) => (
            <div key={index} className={`upcoming-card ${item.highlight ? 'highlight' : ''}`}>
              <div className="upcoming-icon">
                <Zap size={24} />
              </div>
              <h3>{item.name}</h3>
              <span className="upcoming-status">{item.status}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Waitlist Form Component
const WaitlistForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    instagram: '',
    city: '',
    interest: []
  })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const interests = [
    'Bluetooth Robot Car Kit',
    'Battle Bot Kit',
    'Robotics Workshop',
    'Future Competitions'
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleInterestChange = (interest) => {
    setFormData(prev => {
      const updated = prev.interest.includes(interest)
        ? prev.interest.filter(i => i !== interest)
        : [...prev.interest, interest]
      return { ...prev, interest: updated }
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    
    // Simulate form submission to Google Forms / Formspree
    // For now, we'll store in localStorage and show success
    setTimeout(() => {
      const submissions = JSON.parse(localStorage.getItem('forgeyantra_waitlist') || '[]')
      submissions.push({ ...formData, submittedAt: new Date().toISOString() })
      localStorage.setItem('forgeyantra_waitlist', JSON.stringify(submissions))
      
      setSubmitted(true)
      setSubmitting(false)
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          phone: '',
          instagram: '',
          city: '',
          interest: []
        })
        setSubmitted(false)
      }, 3000)
    }, 1000)
  }

  if (submitted) {
    return (
      <div className="waitlist-success">
        <CheckCircle size={64} color="#FF6A00" />
        <h3>You're on the list!</h3>
        <p>We'll notify you when FORGEYantra launches. Get ready to build!</p>
      </div>
    )
  }

  return (
    <form className="waitlist-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>
      
      <div className="form-group">
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>
      
      <div className="form-group">
        <input
          type="tel"
          name="phone"
          placeholder="Phone / WhatsApp Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />
      </div>
      
      <div className="form-group">
        <input
          type="text"
          name="instagram"
          placeholder="Instagram ID (optional)"
          value={formData.instagram}
          onChange={handleChange}
        />
      </div>
      
      <div className="form-group">
        <input
          type="text"
          name="city"
          placeholder="City"
          value={formData.city}
          onChange={handleChange}
          required
        />
      </div>
      
      <div className="form-group">
        <label className="interest-label">Interested In:</label>
        <div className="interest-checkboxes">
          {interests.map(interest => (
            <label key={interest} className="interest-checkbox">
              <input
                type="checkbox"
                checked={formData.interest.includes(interest)}
                onChange={() => handleInterestChange(interest)}
              />
              <span>{interest}</span>
            </label>
          ))}
        </div>
      </div>
      
      <button type="submit" className="btn-primary btn-full" disabled={submitting}>
        {submitting ? 'Joining...' : 'Join Waitlist'}
        <Send size={18} />
      </button>
    </form>
  )
}

// Waitlist Section
const Waitlist = () => {
  return (
    <section id="waitlist" className="waitlist">
      <div className="container">
        <div className="waitlist-container">
          <div className="waitlist-header">
            <h2>Join the <span className="gradient-text">Waitlist</span></h2>
            <p>Be the first to know when we launch. Get exclusive early-bird offers and updates.</p>
          </div>
          <WaitlistForm />
        </div>
      </div>
    </section>
  )
}

// Contact Section
const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <h3>Get in Touch</h3>
            <p>Have questions? We'd love to hear from you.</p>
            
            <div className="contact-details">
              <div className="contact-item">
                <Mail size={20} color="#FF6A00" />
                <a href="mailto:hello@forgeyantra.in">hello@forgeyantra.in</a>
              </div>
              <div className="contact-item">
                <Instagram size={20} color="#FF6A00" />
                <a href="https://instagram.com/forgeyantra" target="_blank" rel="noopener noreferrer">@forgeyantra</a>
              </div>
              <div className="contact-item">
                <Youtube size={20} color="#FF6A00" />
                <a href="https://youtube.com/@forgeyantra" target="_blank" rel="noopener noreferrer">FORGEYantra</a>
              </div>
            </div>
            
            <div className="contact-buttons">
              <a href="https://wa.me/1234567890" className="contact-whatsapp" target="_blank" rel="noopener noreferrer">
                <Phone size={18} />
                WhatsApp Us
              </a>
              <a href="mailto:hello@forgeyantra.in" className="contact-email">
                <Mail size={18} />
                Send Email
              </a>
            </div>
          </div>
          
          <div className="contact-newsletter">
            <h3>Get Launch Updates</h3>
            <p>Subscribe for product announcements and exclusive offers.</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Your email address" />
              <button className="btn-primary">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Footer
const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <Logo />
            <p className="tagline">Build. Battle. Create.</p>
            <p className="description">DIY robotics kits for students, makers, and future engineers.</p>
          </div>
          
          <div className="footer-links">
            <div className="footer-column">
              <h4>Quick Links</h4>
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#kit">Our Kit</a>
              <a href="#why">Why Us</a>
            </div>
            <div className="footer-column">
              <h4>Community</h4>
              <a href="https://instagram.com/forgeyantra" target="_blank">Instagram</a>
              <a href="https://youtube.com/@forgeyantra" target="_blank">YouTube</a>
              <a href="#waitlist">Join Waitlist</a>
            </div>
            <div className="footer-column">
              <h4>Legal</h4>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>FORGEYantra © 2026 | Robotics • Engineering • Innovation • Community</p>
          <p className="built-by">Build. Battle. Create.</p>
        </div>
      </div>
    </footer>
  )
}

// Main App Component
function App() {
  useEffect(() => {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault()
        const href = this.getAttribute('href')
        if (href && href !== '#') {
          const element = document.querySelector(href)
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
          }
        }
      })
    })
  }, [])

  return (
    <div className="App">
      <Navigation />
      <Hero />
      <About />
      <Kit />
      <WhyUs />
      <ComingSoon />
      <Waitlist />
      <Contact />
      <Footer />
    </div>
  )
}

export default App