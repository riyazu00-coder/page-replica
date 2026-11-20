import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUp,
  Bell,
  ChevronDown,
  ChevronRight,
  Cookie,
  Cpu,
  CreditCard,
  Facebook,
  HandCoins,
  Instagram,
  Linkedin,
  MapPin,
  Menu,
  MessageCircle,
  Mic,
  Moon,
  Search,
  ShieldAlert,
  Sun,
  X,
  Youtube,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import axisLogo from "@/assets/axis-bank-logo.svg.asset.json";
import corporateHero from "@/assets/corporate-hero.webp.asset.json";
import neoPromo from "@/assets/neo-promo.webp.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Corporate Banking | Axis Bank" },
      {
        name: "description",
        content:
          "Explore Axis Bank corporate banking services, transaction banking, treasury and markets, corporate credit, and digital solutions.",
      },
      { property: "og:title", content: "Corporate Banking | Axis Bank" },
      {
        property: "og:description",
        content:
          "Explore corporate banking services and digital business solutions from Axis Bank.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CorporateHome,
});

const primaryLinks = [
  "Personal",
  "Business",
  "NRI",
  "Private Banking",
  "Burgundy",
  "Priority",
  "Corporate",
  "Agri",
  "Gift City",
  "dil se open",
];

const secondaryLinks = [
  "Why Axis",
  "Transaction Banking",
  "Treasury & Markets",
  "Corporate Credit",
  "NEO by Axis",
  "Our Coverage",
];

const quickItems = [
  { top: "Current", bottom: "Account", icon: HandCoins },
  { top: "Axis API", bottom: "", icon: Cpu },
  { top: "Commercial", bottom: "Debit Card", icon: CreditCard },
  { top: "Commercial", bottom: "Credit Card", icon: CreditCard },
];

const footerColumns = [
  {
    title: "Get In Touch",
    links: [
      "Contact Us",
      "Axis Bank Customer Care - 1800 4030 / 1800 8911 (Toll Free)",
      "Axis Bank Customer Care only for Prepaid Cards - 1800 8911 (Toll Free)",
      "WhatsApp Banking - WhatsApp ‘Hi’ to 7036165000",
      "Missed Call Service (Toll Free)",
      "SMS Banking",
      "NRI Phone Banking Numbers",
      "Axis Bank Branch Locator",
      "Complaints and Grievance Redressal",
      "Report A Fraud",
      "Whistleblower Policy",
      "Do Not Call Registry",
      "CDSL/NSDL Investor Grievance Escalation Matrix",
      "To get an account balance instantly: SMS BAL to 56161600 / 9951 860 002",
    ],
    sections: [
      {
        title: "PNO / NODAL Desk",
        links: [
          "Level 1 - Queries, Request or Complaint Redressal",
          "Level 2 - Write to Nodal Officer",
          "Level 3 - Write to Principal Nodal Officer",
          "IRDAI grievances",
        ],
      },
    ],
  },
  {
    title: "Shareholder’s Corner",
    links: [
      "Stock Information",
      "Regulatory Disclosures",
      "Shareholder’s Information",
      "Financial Results & Other Presentations",
      "Corporate Governance",
      "Compliance Calendar",
      "Investor FAQs",
      "Investor Contacts",
      "Disclosure under Regulation 46",
      "Disclosure under Regulation 62",
      "Extract of Board Approved Policy on Co-Lending Model",
      "Board Note & Guidelines - Resolution Framework 2.0",
    ],
    sections: [],
  },
  {
    title: "Media Center",
    links: ["Corporate Profile", "Vision & Values", "Awards & Recognition", "Press Releases", "Gallery"],
    sections: [
      {
        title: "Downloads",
        links: [
          "Download Forms",
          "Download Product Guide",
          "Download e-Brochures",
          "Investment Knowledge Bank",
          "Customer Education Literature on NPA and SMA classification",
          "Offers T&C",
          "Fees & Charges",
          "Summary of FX Services for Customers ( New )",
        ],
      },
    ],
  },
  {
    title: "Other Links",
    links: [
      "Careers",
      "Sustainability & CSR",
      "Our ESG Profile",
      "Fraud Awareness",
      "Services for Customer with Disabilities",
      "DigiSaathi Helpline",
      "Digital Lending Products",
      "Sitemap",
      "RBI Kehta Hai",
      "RBI Sachet Portal",
      "RBI Udgam",
      "RBI Integrated Ombudsman Scheme, 2026",
      "PAN AADHAAR Linking",
      "Aadhaar Enrolment Centres",
      "Premise for Branch",
      "Account Aggregator",
      "Auction Notices",
      "Bank Terminated Vendors",
      "Comprehensive Notice Board",
      "Sanction Policy Statement",
      "IBC Disclosures",
      "Positive Pay System",
      "Continuous Clearing in CTS",
      "Secured Assets possessed under the SARFAESI Act, 2002",
      "Details of SEBI registration",
      "Unclaimed Assets Portal",
    ],
    sections: [],
  },
];

const legalRows = [
  {
    label: "Our Offerings :",
    content:
      "Savings Account | Digital Savings Account | Digital Current Account | Current Account | Digital FD | FD | FD Interest Rates | Credit Card | Personal Loan | Car Loan | Home Loan | Education Loan | 24x7 Loans | 24x7 Loan Against Securities | PPF Account | Digital Gold | Mutual Fund | FASTag | open by Axis Bank | Internet Banking | Axis Family Book of Records | Forex Card",
  },
  {
    label: "Calculators :",
    content:
      "Average Balance Calculator | Savings Account Interest Calculator | FD Calculator | RD Calculator | EMI Calculator | Credit Card EMI Calculator | Instant Loan on Credit Card Calculator | Personal Loan EMI Calculator | Personal Loan Eligibility Calculator | Gold loan Calculator | Business Loan Calculator | Home Loan EMI Calculator | Home Loan Eligibility Calculator | Education Loan EMI Calculator | Education Loan Tax Benefit Calculator | Car Loan EMI Calculator | Two Wheeler EMI Calculator | SIP Calculator",
  },
  {
    label: "Axis Group :",
    content:
      "Axis Bank Foundation | Axis Mutual Fund | Axis Securities Limited | Axis Finance | Axis Pension Fund | Axis Trustee | Axis Capital | ATREDS Ltd. | Freecharge",
  },
];

const coverage = ["Startups", "Large & Mid Corporates", "Financial Institutions", "Government & PSUs"];

function CorporateHome() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <div className="axis-page">
      <a className="skip-strip" href="#main-content">
        Skip to main content <ArrowRight aria-hidden="true" size={16} />
      </a>

      <header className="bank-header">
        <div className="top-band">
          <Link to="/" className="brand-panel" aria-label="Axis Bank home">
            <img className="brand-logo" src={axisLogo.url} alt="Axis Bank" />
          </Link>
          <nav className={`primary-nav${mobileOpen ? " is-open" : ""}`} aria-label="Main navigation">
            {primaryLinks.map((item) => (
              <a
                key={item}
                className={`primary-link${item === "Corporate" ? " active" : ""}`}
                href={item === "Corporate" ? "#main-content" : "#corporate-banking"}
              >
                {item}
              </a>
            ))}
          </nav>
          <div className="top-tools" aria-label="Site tools">
            <a href="#about">About Us</a>
            <span className="language-choice">Eng <ChevronDown aria-hidden="true" size={12} /></span>
            <MapPin aria-hidden="true" />
            <MessageCircle aria-hidden="true" />
            <Sun aria-hidden="true" className="active-tool" />
            <Moon aria-hidden="true" />
            <span className="font-tool">A</span>
            <Bell aria-hidden="true" />
          </div>
          <Button
            className="mobile-menu-button"
            variant="ghost"
            size="icon"
            type="button"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X /> : <Menu />}
          </Button>
        </div>

        <div className="utility-row">
          <label className="search-box">
            <Search aria-hidden="true" className="search-symbol" size={18} />
            <input type="search" aria-label="Search Axis Bank" placeholder="What are you looking for today?" />
            <Button variant="ghost" size="icon" type="button" aria-label="Voice search">
              <Mic aria-hidden="true" />
            </Button>
          </label>
          <div className="utility-actions">
            <a href="#contact">Support</a>
            <a href="#contact">Lodge a Complaint</a>
            <Button variant="outline" className="open-account-button" asChild>
              <a href="#contact">Open Digital A/C</a>
            </Button>
            <Button
              className="login-button"
              type="button"
              aria-expanded={loginOpen}
              onClick={() => setLoginOpen((open) => !open)}
            >
              Login <ChevronDown aria-hidden="true" size={14} />
            </Button>
          </div>
        </div>

        {loginOpen && (
          <div className="login-menu">
            <strong>Internet Banking</strong>
            <a href="https://omni.axis.bank.in/axisretailbanking/" target="_blank" rel="noreferrer">
              Personal banking <ArrowRight aria-hidden="true" size={14} />
            </a>
            <a href="https://nfc.axis.bank.in/pre-login-interim" target="_blank" rel="noreferrer">
              Corporate banking <ArrowRight aria-hidden="true" size={14} />
            </a>
          </div>
        )}

        <nav className="secondary-nav" aria-label="Corporate banking navigation">
          {secondaryLinks.map((item, index) => (
            <a key={item} href={index === 1 ? "#transaction-banking" : "#corporate-banking"}>
              {item === "NEO by Axis" ? <><em>NEO</em> by Axis</> : item}
              {item !== "NEO by Axis" && <ChevronDown aria-hidden="true" size={14} />}
              {item === "NEO by Axis" && <ChevronDown aria-hidden="true" size={14} />}
            </a>
          ))}
        </nav>
      </header>

      <div className="breadcrumb-row" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span className="breadcrumb-current">Corporate</span>
      </div>

      <main id="main-content">
        <section className="corporate-hero" aria-labelledby="hero-heading">
          <div className="hero-inner">
            <div className="hero-copy">
              <h1 id="hero-heading">Your trusted partner in banking and beyond</h1>
              <p>Discover seamless, customised &amp; end-to-end solutions for you.</p>
              <Button className="touch-button" asChild>
                <a href="#contact">Get In Touch With Us</a>
              </Button>
            </div>
            <img className="hero-person" src={corporateHero.url} alt="A business banking relationship manager" />
          </div>
        </section>

        <section className="quick-panels" aria-label="Explore corporate services">
          <div className="explore-panel">
            <h2>Explore Now</h2>
            <div className="quick-items">
              {quickItems.map(({ top, bottom, icon: Icon }) => (
                <a className="quick-item" href="#transaction-banking" key={`${top}-${bottom}`}>
                  <span className="quick-icon"><Icon aria-hidden="true" size={22} /></span>
                  <span>{top}{bottom && <span className="quick-item-bottom">{bottom}</span>}</span>
                </a>
              ))}
            </div>
          </div>
          <a className="neo-promo" href="#neo-by-axis" aria-label="Learn more about NEO by Axis Bank">
            <img src={neoPromo.url} alt="Introducing NEO by Axis Bank — online banking, mobile banking, and digital trade solutions" />
          </a>
        </section>

        <section className="corporate-content" id="corporate-banking">
          <h2>Corporate Banking</h2>
          <nav className="section-tabs" aria-label="Corporate banking sections">
            <a href="#transaction-banking">Transaction Banking</a>
            <a href="#coverage">Our Coverage</a>
            <a href="#treasury">Treasury &amp; Markets</a>
            <a href="#corporate-credit">Corporate Credit</a>
            <a href="#why-axis">Why Axis</a>
          </nav>

          <section className="solution-section" id="transaction-banking">
            <div className="solution-intro">
              <span className="open-kicker"><em>open</em> to business solutions</span>
              <h3>Multi-channel financing</h3>
              <p>A wide range of financial services for your business, at your fingertips.</p>
            </div>
            <div className="solution-list">
              <h4>Diverse solutions for business transactions</h4>
              <div className="solution-links">
                {["Cash Management", "Trade Finance", "Custodial & Capital Account", "Government Banking"].map((item) => (
                  <a href="#contact" key={item}>{item}<ChevronRight aria-hidden="true" size={18} /></a>
                ))}
              </div>
            </div>
          </section>

          <section className="coverage-section" id="coverage">
            <div className="section-copy">
              <span className="open-kicker"><em>open</em> to business</span>
              <h3>Our Coverage</h3>
              <p>Bank on us to solve complex business challenges and support growth at every stage.</p>
            </div>
            <div className="coverage-list">
              {coverage.map((item) => <a href="#contact" key={item}>{item}<ArrowRight aria-hidden="true" size={16} /></a>)}
            </div>
          </section>

          <section className="digital-section" id="neo-by-axis">
            <div>
              <span className="open-kicker"><em>open</em> to digital banking</span>
              <h3>NEO by Axis</h3>
              <p>Online banking, mobile banking and digital trade solutions for your business.</p>
            </div>
            <a href="#contact">Discover digital solutions <ArrowRight aria-hidden="true" size={16} /></a>
          </section>

          <div className="sr-only" id="treasury">Treasury &amp; Markets</div>
          <div className="sr-only" id="corporate-credit">Corporate Credit</div>
          <div className="sr-only" id="why-axis">Why Axis</div>
        </section>
      </main>

      <footer className="site-footer" id="site-footer">
        <div className="footer-links-grid">
          {footerColumns.map((column) => (
            <section className="footer-column" key={column.title}>
              <h2>{column.title}</h2>
              <div className="footer-link-list">
                {column.links.map((item) => <a href="#site-footer" key={item}>{item}</a>)}
              </div>
              {column.sections.map((section) => (
                <div className="footer-subsection" key={section.title}>
                  <h3>{section.title}</h3>
                  <div className="footer-link-list">
                    {section.links.map((item) => <a href="#site-footer" key={item}>{item}</a>)}
                  </div>
                </div>
              ))}
            </section>
          ))}
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-inner">
            <div className="legal-rows">
              {legalRows.map((row) => (
                <div className="legal-row" key={row.label}>
                  <span>{row.label}</span>
                  <p>{row.content}</p>
                </div>
              ))}
            </div>
            <div className="fraud-warning">
              <p>Site best viewed in Google Chrome v79+, Microsoft Edge v80+, Mozilla Firefox v85+, Apple Safari v12.1+ at 1024 X 768 pixels resolution</p>
              <p>Please do not believe any entity using Axis Bank logos &amp; branding to request the public for money in exchange for opening a Customer Service Point.</p>
              <p>Always use the customer care numbers displayed on Bank’s official website. Do not access unknown website links.</p>
              <p>RBI: Beware of Fictitious Offers/Lottery Winnings/Cheap Fund Offers.</p>
            </div>
            <div className="footer-social-row">
              <div className="social-links">
                <span>Follow us on:</span>
                <a href="#site-footer" aria-label="Facebook"><Facebook /></a>
                <a href="#site-footer" aria-label="X"><X /></a>
                <a href="#site-footer" aria-label="YouTube"><Youtube /></a>
                <a href="#site-footer" aria-label="LinkedIn"><Linkedin /></a>
                <a href="#site-footer" aria-label="Instagram"><Instagram /></a>
              </div>
              <Button className="fraud-button" variant="secondary" asChild>
                <a href="#contact"><ShieldAlert aria-hidden="true" /> Report A Fraud</a>
              </Button>
              <div className="dicgc-mark" aria-label="Axis Bank is registered with DICGC">
                <div className="qr-pattern" aria-hidden="true"><span /><span /><span /><span /></div>
                <strong>DIC<br />GC</strong>
                <span>Axis Bank is registered with DICGC<br /><small>https://www.dicgc.org.in</small></span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-legal-bar">
          <div className="footer-legal-inner">
            <img src={axisLogo.url} alt="Axis Bank" />
            <a href="#site-footer">Disclaimer</a>
            <a href="#site-footer">Privacy Policy</a>
            <a href="#site-footer">Code of Commitment</a>
            <a href="#site-footer">Responsible Disclosure Policy</a>
            <span>Copyright@ 2026 Axis Bank</span>
          </div>
        </div>
      </footer>

      <Button className="cookie-button" variant="default" size="icon" type="button" aria-label="Cookie settings">
        <Cookie aria-hidden="true" />
      </Button>
      <Button
        className="aha-button"
        variant="ghost"
        type="button"
        aria-label="AHA Axis Bank assistant"
      >
        <span className="aha-quotes">“</span>
        <span className="aha-label"><strong>AHA</strong><small>AXIS BANK</small></span>
        <span className="aha-quotes closing">”</span>
      </Button>
      <Button
        className="back-to-top"
        variant="outline"
        size="icon"
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUp aria-hidden="true" />
      </Button>
    </div>
  );
}
