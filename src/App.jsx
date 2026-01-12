import './App.css'

function App() {
  const services = [
    {
      id: 1,
      title: 'Smart Enterprise Technology',
      description: 'Modernize operations with agile low-code development, AI-assisted apps, and secure cloud/mobile platforms.',
      number: '001'
    },
    {
      id: 2,
      title: 'Data and Business Intelligence',
      description: 'Turn data into decisions with real-time dashboards, governed models, and automated reporting.',
      number: '002'
    },
    {
      id: 3,
      title: 'Automation and Integration',
      description: 'Connect apps and data in real time with event-driven automation—streamlined approvals, accurate syncs, and clear audit trails.',
      number: '003'
    },
    {
      id: 4,
      title: 'Industry-Focused Digital Services',
      description: 'Unlock Industry 4.0 with connected equipment, OEE visibility, and predictive quality at scale.',
      number: '004'
    }
  ];

  const solutions = [
    {
      id: 1,
      title: 'Government & Public Sector',
      description: 'Deliver citizen services through secure portals and case management.',
      number: '001'
    },
    {
      id: 2,
      title: 'Manufacturing & Supply Chain',
      description: 'Connect machines, people, and systems through IoT and ERP integration.',
      number: '002'
    },
    {
      id: 3,
      title: 'FMCG & Retail',
      description: 'Digitize and optimize the entire supply chain from production to point-of-sale.',
      number: '003'
    },
    {
      id: 4,
      title: 'Education & Learning Platforms',
      description: 'Build smarter learning environments with digital platforms and content management.',
      number: '004'
    },
    {
      id: 5,
      title: 'Financial & Professional Services',
      description: 'Enable secure, compliant, and efficient financial operations.',
      number: '005'
    },
    {
      id: 6,
      title: 'Digital Claims Management',
      description: 'Digitize the claims journey from first notification to final payout.',
      number: '006'
    }
  ];

  const stats = [
    { value: '3x', label: 'Business growth. Tailored IT solutions that align with your goals — reduce manual work, speed delivery, and show measurable ROI.' },
    { value: '15+', label: 'Cutting-edge solutions. From secure cloud to data analytics, we modernize your stack with low-code and AI for faster decisions.' },
    { value: '100%', label: 'Operational uptime. High-availability cloud, queued workflows, and retries — no missed orders, no stalled processes.' }
  ];

  const partners = [
    { metric: '30+', description: 'Technology and consulting partners across Southeast Asia' },
    { metric: '15+', description: 'Joint delivery projects completed in the past year' },
    { metric: '5', description: 'Strategic country hubs: Malaysia, Hong Kong, Singapore, Indonesia, and Vietnam' },
    { metric: '90%', description: 'Partner satisfaction rate based on project feedback' },
    { metric: '12', description: 'Month average time to scale from pilot to enterprise delivery' },
    { metric: '24/7', description: 'Partner support for deployment, integration, and onboarding' }
  ];

  return (
    <div className="app">
      {/* Header/Navigation */}
      <header className="header">
        <div className="container">
          <div className="logo-section">
            <h1 className="logo">CloudSync</h1>
          </div>
          <nav className="nav">
            <a href="#services">Services</a>
            <a href="#solutions">Solutions</a>
            <a href="#partners">Partners</a>
            <button className="cta-button">Contact Us</button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h2 className="hero-title">Transform Operations with Cloud, Data & AI</h2>
          <p className="hero-subtitle">Accelerate digital transformation through low-code apps, data, AI, and integrations.</p>
          <button className="hero-cta">Get Started</button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-value">{stat.value}</div>
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <div className="container">
          <h3>Meet the team behind your Digital Transformation</h3>
          <p className="about-intro"><a href="#about">Learn About Us →</a></p>
          <div className="about-grid">
            <div className="about-card">
              <h4>Proven Expertise</h4>
              <p>Certified architects and project leads with enterprise delivery across Malaysia & SEA. We design, build, and support platforms with measurable outcomes and 24/7 reliability.</p>
            </div>
            <div className="about-card">
              <h4>Tailored Solutions</h4>
              <p>No one-size-fits-all: discovery → pilot → scale. We align roadmaps and SLAs to your goals so your IT solutions land fast and grow safely.</p>
            </div>
            <div className="about-card">
              <h4>Advanced Technology</h4>
              <p>Cloud, data & AI, low-code, and secure integration — modern stacks that keep you ahead in a rapidly changing landscape.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <h3>Technology services tailored for real-world impact</h3>
          <div className="services-grid">
            {services.map((service) => (
              <div key={service.id} className="service-card">
                <div className="service-number">{service.number}</div>
                <h4>{service.title}</h4>
                <p>{service.description}</p>
                <a href="#" className="service-link">Services →</a>
              </div>
            ))}
          </div>
          <div className="section-cta">
            <button className="cta-button">Talk to Us</button>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="solutions">
        <div className="container">
          <h3>Industry-Focused Solutions that Deliver Impact</h3>
          <div className="solutions-grid">
            {solutions.map((solution) => (
              <div key={solution.id} className="solution-card">
                <div className="solution-header">
                  <h4>{solution.title}</h4>
                  <span className="solution-number">{solution.number}</span>
                </div>
                <p>{solution.description}</p>
                <a href="#" className="solution-link">Solutions →</a>
              </div>
            ))}
          </div>
          <div className="section-cta">
            <button className="cta-button">Talk to Us</button>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section id="partners" className="partners">
        <div className="container">
          <h3>Partner with us to grow, scale, and deliver more</h3>
          <p className="partners-intro">Join a trusted digital transformation partner. We help technology providers, IT consultancies, and software vendors win more deals and deliver with confidence.</p>
          <div className="partners-grid">
            {partners.map((partner, index) => (
              <div key={index} className="partner-card">
                <div className="partner-metric">{partner.metric}</div>
                <p className="partner-description">{partner.description}</p>
              </div>
            ))}
          </div>
          <div className="section-cta">
            <button className="cta-button">Become a Partner</button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="final-cta">
        <div className="container">
          <h3>Talk to our solution experts</h3>
          <p>Tell us your goals. We'll give you practical guidance, a tailored demo, or a proposal — whatever moves you forward fastest.</p>
          <button className="cta-button-large">Contact Us</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>Services</h4>
              <ul>
                <li><a href="#services">Smart Enterprise Technology</a></li>
                <li><a href="#services">Data and Business Intelligence</a></li>
                <li><a href="#services">Automation and Integration</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Solutions</h4>
              <ul>
                <li><a href="#solutions">Government & Public Sector</a></li>
                <li><a href="#solutions">Manufacturing & Supply Chain</a></li>
                <li><a href="#solutions">FMCG & Retail</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Company</h4>
              <ul>
                <li><a href="#about">About Us</a></li>
                <li><a href="#contact">Contact Us</a></li>
                <li><a href="#partners">Become a Partner</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 CloudSync. All Rights Reserved. | <a href="#">Privacy Policy</a> | <a href="#">Terms & Conditions</a></p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
