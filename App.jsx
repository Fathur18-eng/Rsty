import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [price, setPrice] = useState(0.0314);
  const [holders, setHolders] = useState(12847);
  const [marketcap, setMarketcap] = useState(3200000);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Update stats secara real-time
  useEffect(() => {
    const interval = setInterval(() => {
      setPrice(prev => {
        const newPrice = prev + (Math.random() - 0.48) * 0.0008;
        return newPrice < 0.02 ? 0.02 : Number(newPrice.toFixed(6));
      });
      
      setHolders(prev => prev + Math.floor(Math.random() * 3));
      
      setMarketcap(prev => {
        const newCap = prev + (Math.random() - 0.5) * 10000;
        return newCap < 3000000 ? 3000000 : Math.floor(newCap);
      });
    }, 1200);
    
    return () => clearInterval(interval);
  }, []);

  // Handle scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Generate coin particles
  useEffect(() => {
    const coinsContainer = document.querySelector('.coins');
    if (coinsContainer) {
      coinsContainer.innerHTML = '';
      
      for (let i = 0; i < 24; i++) {
        const coin = document.createElement('div');
        coin.className = 'coin';
        coin.style.setProperty('--i', i);
        coinsContainer.appendChild(coin);
      }
    }
  }, []);

  // FAQ toggle functionality
  const toggleFAQ = (index) => {
    const items = document.querySelectorAll('.faq-item');
    items.forEach((item, i) => {
      if (i === index) {
        item.classList.toggle('active');
      } else {
        item.classList.remove('active');
      }
    });
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="wrap">
      {/* Partikel koin background */}
      <div className="coins"></div>

      {/* Hero Section */}
      <section className="hero">
        <h1 className="glitch" data-text="RASTU">RASTU</h1>
        <p className="tagline">The Next-Gen Community Driven Token on Binance Smart Chain</p>

        <div className="stats">
          <div>
            <span>$ {price.toFixed(6)}</span>
            <small>Live Price</small>
          </div>
          <div>
            <span>{holders.toLocaleString()}</span>
            <small>Holders</small>
          </div>
          <div>
            <span>$ {(marketcap / 1000000).toFixed(1)}M</span>
            <small>Market Cap</small>
          </div>
        </div>

        <div className="actions">
          <a href="#" className="cta">Buy on PancakeSwap</a>
          <a href="#" className="ghost">Whitepaper</a>
          <a href="#" className="ghost">Chart</a>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <h2 className="section-title">About RASTU</h2>
        <div className="about-content">
          <div className="about-text">
            <p>RASTU is a revolutionary community-driven token built on the Binance Smart Chain. Our mission is to create a sustainable ecosystem that rewards holders and fosters innovation in the decentralized finance space.</p>
            <p>With a unique tokenomics model featuring automatic liquidity generation and reflection rewards, RASTU is designed for long-term growth and stability.</p>
            <p>Join our vibrant community and be part of the next big thing in crypto!</p>
          </div>
          <div className="about-image">
            <div className="image-placeholder">RASTU</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" id="features">
        <h2 className="section-title">Why Choose RASTU?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure & Audited</h3>
            <p>Our smart contract has been thoroughly audited by leading security firms to ensure the safety of your investments.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💎</div>
            <h3>Reflection Rewards</h3>
            <p>Earn passive income simply by holding RASTU tokens. A percentage of every transaction is distributed to holders.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🌐</div>
            <h3>Strong Community</h3>
            <p>Join thousands of passionate community members driving the project forward through governance and participation.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Innovative Roadmap</h3>
            <p>We have an ambitious roadmap with exciting developments including NFT integration and DeFi platforms.</p>
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section className="roadmap" id="roadmap">
        <h2 className="section-title">Roadmap</h2>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-content">
              <h3>Q1 2023</h3>
              <p>Token launch and initial marketing campaign. Building the core community and establishing presence on major platforms.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-content">
              <h3>Q2 2023</h3>
              <p>CEX listings and major partnership announcements. Development of staking platform begins.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-content">
              <h3>Q3 2023</h3>
              <p>Launch of RASTU Swap and Wallet applications. Community governance implementation.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-content">
              <h3>Q4 2023</h3>
              <p>NFT marketplace integration and expansion to other blockchain networks.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tokenomics Section */}
      <section className="tokenomics" id="tokenomics">
        <h2 className="section-title">Tokenomics</h2>
        <div className="tokenomics-content">
          <div className="chart-container">
            <div style={{
              width: '100%', 
              height: '100%', 
              background: 'conic-gradient(#ff4e50 0% 40%, #f9d423 40% 70%, #c7c7ff 70% 85%, #0ff 85% 100%)', 
              borderRadius: '50%'
            }}></div>
          </div>
          <div className="token-details">
            <div className="token-item">
              <h4>Total Supply</h4>
              <p>1,000,000,000 RASTU</p>
            </div>
            <div className="token-item">
              <h4>Tax Distribution</h4>
              <p>5% Reflection to Holders, 3% Liquidity Pool, 2% Marketing</p>
            </div>
            <div className="token-item">
              <h4>Liquidity Locked</h4>
              <p>100% of initial liquidity locked for 2 years</p>
            </div>
            <div className="token-item">
              <h4>Contract Renounced</h4>
              <p>Ownership renounced for complete decentralization</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team" id="team">
        <h2 className="section-title">Our Team</h2>
        <div className="team-grid">
          <div className="team-member">
            <div className="member-photo">JD</div>
            <h3>John Doe</h3>
            <p className="member-role">Founder & CEO</p>
            <p>10+ years in blockchain technology and cryptocurrency development.</p>
          </div>
          <div className="team-member">
            <div className="member-photo">JS</div>
            <h3>Jane Smith</h3>
            <p className="member-role">Lead Developer</p>
            <p>Expert in smart contract development and DeFi protocols.</p>
          </div>
          <div className="team-member">
            <div className="member-photo">MJ</div>
            <h3>Mike Johnson</h3>
            <p className="member-role">Marketing Director</p>
            <p>Digital marketing specialist with focus on crypto communities.</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq" id="faq">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="faq-container">
          <div className="faq-item">
            <div className="faq-question" onClick={() => toggleFAQ(0)}>
              <span>How do I buy RASTU tokens?</span>
              <span className="faq-toggle">+</span>
            </div>
            <div className="faq-answer">
              <p>You can purchase RASTU tokens on PancakeSwap. Connect your wallet, swap BNB for RASTU, and you're done!</p>
            </div>
          </div>
          <div className="faq-item">
            <div className="faq-question" onClick={() => toggleFAQ(1)}>
              <span>What is the tax on transactions?</span>
              <span className="faq-toggle">+</span>
            </div>
            <div className="faq-answer">
              <p>There is a 10% tax on all transactions: 5% is distributed to holders as reflection rewards, 3% goes to liquidity, and 2% is used for marketing.</p>
            </div>
          </div>
          <div className="faq-item">
            <div className="faq-question" onClick={() => toggleFAQ(2)}>
              <span>Is the liquidity locked?</span>
              <span className="faq-toggle">+</span>
            </div>
            <div className="faq-answer">
              <p>Yes, 100% of the initial liquidity is locked for 2 years to ensure the safety of our investors.</p>
            </div>
          </div>
          <div className="faq-item">
            <div className="faq-question" onClick={() => toggleFAQ(3)}>
              <span>How can I join the community?</span>
              <span className="faq-toggle">+</span>
            </div>
            <div className="faq-answer">
              <p>Join our Telegram group and follow us on Twitter to stay updated with the latest news and announcements.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-content">
          <div>
            <div className="footer-logo">RASTU</div>
            <p>The Next-Gen Community Driven Token</p>
          </div>
          <div>
            <h3>Quick Links</h3>
            <div className="footer-links">
              <a href="#">Home</a>
              <a href="#about">About</a>
              <a href="#roadmap">Roadmap</a>
              <a href="#tokenomics">Tokenomics</a>
            </div>
          </div>
          <div>
            <h3>Connect With Us</h3>
            <div className="footer-links">
              <a href="#">Telegram</a>
              <a href="#">Twitter</a>
              <a href="#">Discord</a>
              <a href="#">Medium</a>
            </div>
          </div>
        </div>
        <div className="copyright">
          <p>&copy; 2023 RASTU Token. All rights reserved.</p>
        </div>
      </footer>

      {/* Scroll to top button */}
      <button 
        className={`scroll-top ${showScrollTop ? 'visible' : ''}`}
        onClick={scrollToTop}
      >
        ↑
      </button>
    </div>
  );
}

export default App;