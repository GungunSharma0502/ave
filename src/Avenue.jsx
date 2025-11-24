import React, { useState } from 'react';
import { Phone, MapPin, Mail, Facebook, Twitter, Youtube, Instagram, Menu, X } from 'lucide-react';
import './Avenue.css';

export default function Avenue() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const amenities = [
    { icon: '🛡️', title: '24 Hrs. Security' },
    { icon: '📹', title: 'CCTV' },
    { icon: '⚡', title: 'Power Backup' },
    { icon: '🧯', title: 'Fire Fighting Systems' },
    { icon: '🛗', title: 'Lift' },
    { icon: '👥', title: 'Clubhouse' },
    { icon: '🎮', title: 'Indoor Games' },
    { icon: '💧', title: '247 Water Supply' },
    { icon: '🌧️', title: 'Rain Water Harvesting' },
    { icon: '🎪', title: 'Kids Play Area' },
    { icon: '🚗', title: 'Car Parking' },
    { icon: '☀️', title: 'Solar Panel' }
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <div className="avenue-container">
      {/* Top Header Bar */}
      <div className="top-header">
        <div className="container">
          <div className="header-left">
            <a href="tel:8010206000" className="header-link">
              <Phone size={16} />
              <span>8010206000</span>
            </a>
            <div className="header-item">
              <MapPin size={16} />
              <span>F-74, Sector 88, Greater Faridabad</span>
            </div>
          </div>
          <div className="header-right">
            <a href="mailto:info@rps12thavenue.in" className="header-link">
              <Mail size={16} />
              <span>info@rps12thavenue.in</span>
            </a>
            <div className="social-icons-top">
              <a href="#" className="social-link"><Facebook size={18} /></a>
              <a href="#" className="social-link"><Twitter size={18} /></a>
              <a href="#" className="social-link"><Youtube size={18} /></a>
              <a href="#" className="social-link"><Instagram size={18} /></a>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="main-nav">
        <div className="container">
          <div className="nav-wrapper">
            <div className="logo">
              <div className="logo-rps">RPS</div>
              <div className="logo-avenue">12<br/>AVENUE</div>
            </div>
            
            <button 
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <ul className="nav-menu">
              <li><button onClick={() => scrollToSection('about')}>About Project</button></li>
              <li><button onClick={() => scrollToSection('amenities')}>Amenities</button></li>
              <li><button onClick={() => scrollToSection('price')}>Price List</button></li>
              <li><button onClick={() => scrollToSection('location')}>Location Map</button></li>
              <li><button onClick={() => scrollToSection('contact')}>Contact Us</button></li>
            </ul>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <ul className="mobile-menu">
              <li><button onClick={() => scrollToSection('about')}>About Project</button></li>
              <li><button onClick={() => scrollToSection('amenities')}>Amenities</button></li>
              <li><button onClick={() => scrollToSection('price')}>Price List</button></li>
              <li><button onClick={() => scrollToSection('location')}>Location Map</button></li>
              <li><button onClick={() => scrollToSection('contact')}>Contact Us</button></li>
            </ul>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>RPS 12th Avenue</h1>
          <p>Sector - 27 Faridabad</p>
        </div>
        
        {/* Contact Form */}
        <div className="hero-form">
          <h3>CONTACT NOW</h3>
          <div className="form-group">
            <input type="text" placeholder="Name" />
            <input type="email" placeholder="Email" />
            <input type="tel" placeholder="Mobile" />
            <textarea placeholder="Message" rows="4"></textarea>
            <button onClick={() => alert('Form submitted!')}>Submit Details</button>
          </div>
        </div>
      </div>

      {/* About Section */}
      <section id="about" className="section section-white">
        <div className="container-small">
          <h2 className="section-title">RPS 12th Avenue Faridabad</h2>
          <div className="about-content">
            <p>In the territory of commercial real estate, RPS 12th Avenue Faridabad Office Spaces, an innovation by the well-known name RPS Group, spreads across a vast expanse of 5.2 million square feet.</p>
            <p>As one steps into these corporate sanctuaries, opulence, and contemporaneity seamlessly converge, creating an ambiance that is both expansive and luxurious. The vista unfolds into enchanting and avant-garde landscapes, showcasing the pinnacle of commercial sophistication, poised for international acclaim.</p>
            <p>12th Avenue Office Spaces emerges as an address reserved for the elite, where regality finds its dwelling. Representing an evolved iteration of office spaces and retail establishments, it offers premium commercial real estate at exceptionally reasonable rates. Strategically positioned along Mathura Road, Faridabad, RPS Office Space Faridabad beckons as a beacon of accessible opulence.</p>
            <p>This commercial development venture is more than a physical space; it embodies a vision where only a select few shall glimpse a brighter tomorrow. Envisioned to shape future narratives, it aspires to redefine lifestyles, standing unrivaled in its antiquated yet unresolved architectural magnificence. Amidst the plethora of projects, none rivals its distinctive allure and unmatched infrastructure.</p>
            <p>RPS 12th Avenue Office Spaces transcends the conventional, propelling itself into a league of extraordinary. It stands as a testament to the fusion of avant-garde aesthetics and commercial practicality. The experience within these hallowed office walls promises exclusivity, a realm where only the discerning few will script their destinies.</p>
            <p>In contemplating this edifice of opulence, one discerns a tapestry of meticulous planning and visionary execution. The prospect of engaging with the global market becomes not just a reality but an inherent characteristic of the RPS 12th Avenue Office Spaces experience.</p>
            <p>A journey through these offices is a sojourn through a landscape where commercial prowess converges with architectural brilliance. Each space is not merely a workplace; it is a canvas where business acumen meets aesthetic finesse. The aura within is one of sophistication, a sanctuary where ideas flow freely, and innovation resonates in every corner.</p>
            <p>RPS Office Space Faridabad is not merely a physical entity; it is a conduit for a select few to script their narratives of success. The landscape it paints is one of prosperity and distinction, where every square foot is an investment in a future defined by opulence and affluence.</p>
            <p>RPS 12th Avenue Faridabad Office Spaces stands not just as a commercial endeavor but as an embodiment of aspirations and accomplishments.</p>
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section id="amenities" className="section section-gray">
        <div className="container-small">
          <h2 className="section-title">Amenities</h2>
          <div className="amenities-grid">
            {amenities.map((amenity, index) => (
              <div key={index} className="amenity-item">
                <div className="amenity-icon">{amenity.icon}</div>
                <p>{amenity.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Price List Section */}
      <section id="price" className="section section-white">
        <div className="container-medium">
          <h2 className="section-title">Price List</h2>
          
          {/* Additional Charges */}
          <div className="price-table-wrapper">
            <div className="table-header">Additional Charges</div>
            <table className="price-table">
              <tbody>
                <tr>
                  <td className="table-label">EDC/IDC</td>
                  <td>Rs. 360 Per Sq. Ft.</td>
                </tr>
                <tr>
                  <td className="table-label">EEC/PFC</td>
                  <td>Rs. 195 Per Sq. Ft.</td>
                </tr>
                <tr>
                  <td className="table-label">Power Backup Installation Charges</td>
                  <td>Rs. 35000 Per KVA</td>
                </tr>
                <tr>
                  <td className="table-label">Executive Club Membership (Optional)</td>
                  <td>Rs. 250000/-</td>
                </tr>
                <tr>
                  <td className="table-label">Car Parking (Optional)</td>
                  <td>Rs. 4,00,000 Per Car</td>
                </tr>
                <tr>
                  <td className="table-label">Mandatory Specification Charges (Tower-3)</td>
                  <td>Rs. 500 Per Sq. Ft.</td>
                </tr>
                <tr>
                  <td className="table-label">PLC (Preferable Location Charges) - T-3, T-4, T-5</td>
                  <td>
                    Ground Floor - Rs. 1200 Per Sq. Ft.<br/>
                    First Floor - Rs. 600 Per Sq. Ft.<br/>
                    Second Floor - Rs. 300 Per Sq. Ft.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Payment Plan A */}
          <div className="price-table-wrapper">
            <div className="table-header">Payment Plan A: 95% DP Plan with 12% AR</div>
            <table className="price-table">
              <tbody>
                <tr>
                  <td className="table-label">Booking Amount</td>
                  <td>10% of BSP</td>
                </tr>
                <tr>
                  <td className="table-label">Within 45 Days</td>
                  <td>85% of BSP</td>
                </tr>
                <tr>
                  <td className="table-label">On Offer of Possession</td>
                  <td>5% of BSP + Additional Charges + Other Charges as Applicable</td>
                </tr>
              </tbody>
            </table>
            <p className="table-note">* Commitment charges of 12% P.A. will be payable on quarterly basis after receiving 95% of BSP till offer of possession.</p>
            <p className="table-note">* Commitment charges will be payable till the amount deposited (excluding GST) subject to deduction of TDS</p>
          </div>

          {/* Payment Plan B */}
          <div className="price-table-wrapper">
            <div className="table-header">Payment Plan B: 50-50 Plan with 12% AR</div>
            <table className="price-table">
              <tbody>
                <tr>
                  <td className="table-label">Booking Amount</td>
                  <td>10% of BSP</td>
                </tr>
                <tr>
                  <td className="table-label">Within 45 Days</td>
                  <td>40% of BSP</td>
                </tr>
                <tr>
                  <td className="table-label">On Offer of Possession</td>
                  <td>50% of BSP + Additional Charges + Other Charges as Applicable</td>
                </tr>
              </tbody>
            </table>
            <p className="table-note">* Commitment charges of 12% P.A. will be payable on quarterly basis after receiving 95% of BSP till offer of possession.</p>
            <p className="table-note">* Commitment charges will be payable till the amount deposited (excluding GST) subject to deduction of TDS</p>
          </div>
        </div>
      </section>

      {/* Location Benefits */}
      <section id="location" className="section section-gray">
        <div className="container-medium">
          <h2 className="section-title">Location Map & Benefits</h2>
          <ol className="location-list">
            <li><strong>1. Connectivity:</strong> Check the accessibility of RPS 12th Avenue to major roads, highways, and public transportation. Good connectivity can enhance your commuting experience and provide ease of access to essential amenities.</li>
            <li><strong>2. Proximity to Commercial Hubs:</strong> Evaluate how close the property is to commercial and business districts. Nearby shopping centers, markets, and business hubs can add convenience to your daily life.</li>
            <li><strong>3. Educational Institutions:</strong> If you have children or are planning to enroll in educational programs, consider the proximity to schools, colleges, and other educational institutions.</li>
            <li><strong>4. Healthcare Facilities:</strong> Access to hospitals and healthcare facilities is crucial. A location with nearby medical services can be advantageous in case of emergencies or routine healthcare needs.</li>
            <li><strong>5. Recreational Areas:</strong> Consider the availability of parks, recreational spaces, and entertainment options in the vicinity. Proximity to such areas can contribute to a better quality of life.</li>
            <li><strong>6. Safety and Security:</strong> Research the safety and security of the neighborhood. A secure environment is important for the well-being of residents.</li>
            <li><strong>7. Future Development Plans:</strong> Investigate any upcoming infrastructure or development projects in the area. Future developments can potentially impact the property value and overall living experience.</li>
          </ol>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section section-white">
        <div className="container-medium">
          <h2 className="section-title">Contact Us</h2>
          <div className="contact-grid">
            <div className="contact-form">
              <div className="form-field">
                <label>Name *</label>
                <input type="text" />
              </div>
              <div className="form-field">
                <label>Email *</label>
                <input type="email" />
              </div>
              <div className="form-field">
                <label>Phone *</label>
                <input type="tel" />
              </div>
              <div className="form-field">
                <label>Message *</label>
                <textarea rows="4"></textarea>
              </div>
              <button onClick={() => alert('Message sent!')} className="submit-btn">Send</button>
            </div>
            
            <div className="contact-info">
              <div className="info-block">
                <h3>PHONE</h3>
                <p>+91- 8010-26-6000</p>
              </div>
              <div className="info-block">
                <h3>EMAIL</h3>
                <p>info@rps12thavenue.in</p>
              </div>
              <div className="info-block">
                <h3>ADDRESS</h3>
                <p>F-74, Sector 88, Greater Faridabad, Haryana-121002</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <h3>RPS 12th Avenue</h3>
              <p>RPS 12th Avenue are designed to provide a comfortable and convenient shopping experience to customers. They offer spacious and well-lit showrooms, ample parking space, and easy connectivity to public transportation.</p>
            </div>
            
            <div className="footer-col">
              <h3>Call for Booking</h3>
              <p>📞 +91 8010206000 / 8010305000</p>
              <p>📍 F-74, Sector 88, Greater Faridabad, Haryana, 121002</p>
            </div>
            
            <div className="footer-col">
              <h3>Social Media</h3>
              <div className="social-icons">
                <a href="#" className="social-icon facebook">
                  <Facebook size={20} />
                </a>
                <a href="#" className="social-icon twitter">
                  <Twitter size={20} />
                </a>
                <a href="#" className="social-icon youtube">
                  <Youtube size={20} />
                </a>
                <a href="#" className="social-icon instagram">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>Copyright © 2025 RPS 12th Avenue</p>
          </div>
        </div>
      </footer>
    </div>
  );
}