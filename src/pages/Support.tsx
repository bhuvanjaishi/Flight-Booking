import React, { useState } from 'react';

// TypeScript interfaces
interface FAQ {
  id: number;
  question: string;
  answer: string;
  category: 'booking' | 'cancellation' | 'baggage' | 'check-in' | 'other';
}

interface SupportTicket {
  id: number;
  title: string;
  description: string;
  status: 'open' | 'in-progress' | 'resolved';
  priority: 'low' | 'medium' | 'high';
  date: string;
}

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  category: 'general' | 'booking' | 'cancellation' | 'complaint' | 'feedback';
}

interface ChatMessage {
  id: number;
  sender: 'user' | 'agent';
  message: string;
  timestamp: string;
}

const SupportPage: React.FC = () => {
  // State for FAQs
  const [faqs] = useState<FAQ[]>([
    {
      id: 1,
      question: "How can I change or modify my flight booking?",
      answer: "You can modify your booking through 'Manage Booking' section on our website or mobile app. Changes are subject to fare differences and airline policies. Modifications can be made up to 4 hours before departure.",
      category: 'booking'
    },
    {
      id: 2,
      question: "What is your cancellation policy?",
      answer: "Cancellation policies vary by airline and fare type. Most bookings can be cancelled within 24 hours of purchase for a full refund. After 24 hours, cancellation fees may apply. Please check your ticket's fare rules for specific details.",
      category: 'cancellation'
    },
    {
      id: 3,
      question: "How much baggage can I carry?",
      answer: "Baggage allowance depends on your airline, fare class, and route. Typically, economy class includes 1 checked bag (23kg) and 1 cabin bag (7kg). You can check your specific allowance in your booking confirmation email.",
      category: 'baggage'
    },
    {
      id: 4,
      question: "When should I arrive at the airport for check-in?",
      answer: "We recommend arriving at least 2 hours before domestic flights and 3 hours before international flights. Online check-in opens 48 hours before departure and closes 2 hours before flight time.",
      category: 'check-in'
    },
    {
      id: 5,
      question: "Can I get a refund for unused tickets?",
      answer: "Refunds are processed based on the fare rules of your ticket. Refundable tickets are eligible for refund minus any cancellation fees. Non-refundable tickets may only be eligible for tax refunds.",
      category: 'cancellation'
    },
    {
      id: 6,
      question: "How do I add extra baggage?",
      answer: "Extra baggage can be purchased online through 'Manage Booking' up to 4 hours before departure, or at the airport counter. Online purchase offers up to 20% discount compared to airport rates.",
      category: 'baggage'
    },
    {
      id: 7,
      question: "What documents do I need for international travel?",
      answer: "You need a valid passport, visa (if required), and any COVID-19 related documentation as per destination country requirements. Always check with the embassy of your destination country for latest requirements.",
      category: 'other'
    },
    {
      id: 8,
      question: "How do I select seats in advance?",
      answer: "Seat selection is available during booking or afterwards in 'Manage Booking'. Some airlines charge for preferred seats (exit rows, front seats), while standard seats are usually free to select 48 hours before departure.",
      category: 'booking'
    },
    {
      id: 9,
      question: "What if my flight is delayed or cancelled?",
      answer: "In case of delays or cancellations, we'll notify you via email/SMS. You may be eligible for compensation, meal vouchers, or hotel accommodation depending on the duration and reason for delay.",
      category: 'other'
    },
    {
      id: 10,
      question: "Can I book flights for someone else?",
      answer: "Yes, you can book flights for others. You'll need their exact name as per ID/passport, contact information, and any special requirements. The passenger name cannot be changed after booking.",
      category: 'booking'
    }
  ]);

  // State for active FAQ
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // State for contact form
  const [contactForm, setContactForm] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    category: 'general'
  });

  // State for chat
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: 'agent',
      message: "Hello! Welcome to FlightBooking Support. How can I help you today?",
      timestamp: "10:00 AM"
    }
  ]);
  const [newMessage, setNewMessage] = useState<string>('');

  // State for support tickets
  const [tickets] = useState<SupportTicket[]>([
    {
      id: 1001,
      title: "Flight change request",
      description: "Need to change my flight from March 15 to March 20",
      status: 'in-progress',
      priority: 'medium',
      date: "2024-03-01"
    },
    {
      id: 1002,
      title: "Refund status inquiry",
      description: "Checking status of my refund for cancelled flight",
      status: 'open',
      priority: 'low',
      date: "2024-03-02"
    },
    {
      id: 1003,
      title: "Extra baggage charge",
      description: "Dispute for extra baggage charges",
      status: 'resolved',
      priority: 'high',
      date: "2024-02-28"
    }
  ]);

  // Filter FAQs by category
  const filteredFaqs = selectedCategory === 'all' 
    ? faqs 
    : faqs.filter(faq => faq.category === selectedCategory);

  // Handle FAQ toggle
  const toggleFaq = (id: number) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setContactForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! Our support team will contact you within 24 hours.');
    setContactForm({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      category: 'general'
    });
  };

  // Handle chat message send
  const sendChatMessage = () => {
    if (!newMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: chatMessages.length + 1,
      sender: 'user',
      message: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMessage]);
    setNewMessage('');

    // Simulate agent response after delay
    setTimeout(() => {
      const responses = [
        "I understand. Let me check that for you.",
        "Thank you for providing that information.",
        "I can help you with that. One moment please.",
        "Our team is looking into your request.",
        "Is there anything else I can assist you with?"
      ];
      
      const agentMessage: ChatMessage = {
        id: chatMessages.length + 2,
        sender: 'agent',
        message: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatMessages(prev => [...prev, agentMessage]);
    }, 1000);
  };

  // Handle chat enter key press
  const handleChatKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendChatMessage();
    }
  };

  // Get category label
  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      'booking': 'Booking',
      'cancellation': 'Cancellation',
      'baggage': 'Baggage',
      'check-in': 'Check-in',
      'other': 'Other',
      'all': 'All Questions'
    };
    return labels[category] || category;
  };

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return '#ff6b6b';
      case 'in-progress': return '#4dabf7';
      case 'resolved': return '#51cf66';
      default: return '#868e96';
    }
  };

  // Get priority color
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#ff6b6b';
      case 'medium': return '#ffa94d';
      case 'low': return '#51cf66';
      default: return '#868e96';
    }
  };

  // CSS Styles
  const styles = {
    container: {
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: '#f8f9fa',
      minHeight: '100vh',
      color: '#333',
    },
    header: {
      background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
      color: 'white',
      padding: '60px 20px 40px',
      textAlign: 'center' as const,
    },
    title: {
      fontSize: '2.8rem',
      fontWeight: '700',
      marginBottom: '15px',
    },
    subtitle: {
      fontSize: '1.2rem',
      opacity: '0.9',
      maxWidth: '700px',
      margin: '0 auto 30px',
      lineHeight: '1.6',
    },
    mainContent: {
      maxWidth: '1200px',
      margin: '-30px auto 0',
      padding: '0 20px 40px',
    },
    quickActions: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '20px',
      marginBottom: '40px',
    },
    actionCard: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '30px',
      textAlign: 'center' as const,
      boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
      transition: 'transform 0.3s, box-shadow 0.3s',
      cursor: 'pointer',
    },
    actionIcon: {
      fontSize: '3rem',
      marginBottom: '15px',
      color: '#2a5298',
    },
    actionTitle: {
      fontSize: '1.4rem',
      fontWeight: '600',
      marginBottom: '10px',
      color: '#333',
    },
    actionDescription: {
      fontSize: '14px',
      color: '#666',
      lineHeight: '1.5',
    },
    section: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '40px',
      marginBottom: '30px',
      boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
    },
    sectionTitle: {
      fontSize: '1.8rem',
      fontWeight: '600',
      marginBottom: '30px',
      color: '#333',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    },
    categoryFilter: {
      display: 'flex',
      flexWrap: 'wrap' as const,
      gap: '10px',
      marginBottom: '25px',
    },
    categoryButton: {
      padding: '8px 20px',
      borderRadius: '25px',
      border: '1px solid #dee2e6',
      background: 'white',
      color: '#666',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '500',
      transition: 'all 0.3s',
    },
    faqItem: {
      borderBottom: '1px solid #e9ecef',
      padding: '20px 0',
    },
    faqQuestion: {
      fontSize: '1.1rem',
      fontWeight: '600',
      color: '#333',
      marginBottom: '10px',
      cursor: 'pointer',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    faqAnswer: {
      fontSize: '15px',
      color: '#666',
      lineHeight: '1.6',
      paddingTop: '10px',
    },
    formGroup: {
      marginBottom: '25px',
    },
    label: {
      display: 'block',
      marginBottom: '8px',
      fontWeight: '500',
      color: '#333',
      fontSize: '14px',
    },
    input: {
      width: '100%',
      padding: '12px 15px',
      borderRadius: '8px',
      border: '1px solid #dee2e6',
      fontSize: '15px',
      transition: 'border-color 0.3s',
    },
    textarea: {
      width: '100%',
      padding: '12px 15px',
      borderRadius: '8px',
      border: '1px solid #dee2e6',
      fontSize: '15px',
      minHeight: '150px',
      resize: 'vertical' as const,
      transition: 'border-color 0.3s',
    },
    select: {
      width: '100%',
      padding: '12px 15px',
      borderRadius: '8px',
      border: '1px solid #dee2e6',
      fontSize: '15px',
      background: 'white',
      cursor: 'pointer',
    },
    submitButton: {
      background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
      color: 'white',
      border: 'none',
      padding: '15px 40px',
      borderRadius: '8px',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'transform 0.3s',
    },
    ticketGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '20px',
    },
    ticketCard: {
      backgroundColor: '#f8f9fa',
      borderRadius: '10px',
      padding: '20px',
      borderLeft: '5px solid #dee2e6',
    },
    ticketHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '15px',
    },
    ticketTitle: {
      fontSize: '1.1rem',
      fontWeight: '600',
      color: '#333',
      marginBottom: '5px',
    },
    ticketDescription: {
      fontSize: '14px',
      color: '#666',
      marginBottom: '15px',
    },
    statusBadge: {
      padding: '4px 12px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: '600',
      color: 'white',
    },
    ticketInfo: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: '12px',
      color: '#666',
    },
    contactInfo: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '30px',
      marginTop: '30px',
    },
    contactItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
    },
    contactIcon: {
      fontSize: '1.5rem',
      color: '#2a5298',
    },
    contactText: {
      fontSize: '14px',
      color: '#666',
    },
    chatButton: {
      position: 'fixed' as const,
      bottom: '30px',
      right: '30px',
      background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
      color: 'white',
      width: '60px',
      height: '60px',
      borderRadius: '50%',
      border: 'none',
      fontSize: '1.5rem',
      cursor: 'pointer',
      boxShadow: '0 5px 20px rgba(0,0,0,0.2)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
    },
    chatWindow: {
      position: 'fixed' as const,
      bottom: '100px',
      right: '30px',
      width: '350px',
      height: '500px',
      backgroundColor: 'white',
      borderRadius: '15px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
      display: 'flex',
      flexDirection: 'column' as const,
      zIndex: 1001,
      overflow: 'hidden',
    },
    chatHeader: {
      background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
      color: 'white',
      padding: '20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    chatTitle: {
      fontSize: '1.1rem',
      fontWeight: '600',
    },
    closeButton: {
      background: 'none',
      border: 'none',
      color: 'white',
      fontSize: '1.2rem',
      cursor: 'pointer',
    },
    chatMessages: {
      flex: 1,
      padding: '20px',
      overflowY: 'auto' as const,
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '15px',
    },
    messageBubble: {
      maxWidth: '80%',
      padding: '12px 15px',
      borderRadius: '15px',
      fontSize: '14px',
      lineHeight: '1.4',
    },
    userMessage: {
      alignSelf: 'flex-end' as const,
      background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
      color: 'white',
      borderBottomRightRadius: '5px',
    },
    agentMessage: {
      alignSelf: 'flex-start' as const,
      backgroundColor: '#f1f3f5',
      color: '#333',
      borderBottomLeftRadius: '5px',
    },
    chatInput: {
      padding: '15px',
      borderTop: '1px solid #e9ecef',
    },
    messageInput: {
      width: '100%',
      padding: '12px 15px',
      borderRadius: '25px',
      border: '1px solid #dee2e6',
      fontSize: '14px',
      resize: 'none' as const,
    },
    activeCategory: {
      background: '#1e3c72',
      color: 'white',
      borderColor: '#1e3c72',
    },
    hoverEffect: {
      transform: 'translateY(-5px)',
      boxShadow: '0 15px 30px rgba(0,0,0,0.12)',
    },
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <h1 style={styles.title}>✈️ FlightBooking Support</h1>
        <p style={styles.subtitle}>
          We're here to help you 24/7. Find answers to common questions, contact our support team, 
          or chat with us live for immediate assistance.
        </p>
      </header>

      <main style={styles.mainContent}>
        {/* Quick Actions */}
        <div style={styles.quickActions}>
          <div 
            style={styles.actionCard}
            onMouseOver={(e) => Object.assign(e.currentTarget.style, styles.hoverEffect)}
            onMouseOut={(e) => Object.assign(e.currentTarget.style, { transform: 'translateY(0)', boxShadow: '0 5px 20px rgba(0,0,0,0.08)' })}
            onClick={() => document.getElementById('faqs')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <div style={styles.actionIcon}>❓</div>
            <h3 style={styles.actionTitle}>FAQs</h3>
            <p style={styles.actionDescription}>
              Find quick answers to common questions about bookings, cancellations, baggage, and more.
            </p>
          </div>

          <div 
            style={styles.actionCard}
            onMouseOver={(e) => Object.assign(e.currentTarget.style, styles.hoverEffect)}
            onMouseOut={(e) => Object.assign(e.currentTarget.style, { transform: 'translateY(0)', boxShadow: '0 5px 20px rgba(0,0,0,0.08)' })}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <div style={styles.actionIcon}>📧</div>
            <h3 style={styles.actionTitle}>Contact Us</h3>
            <p style={styles.actionDescription}>
              Send us a message and our support team will get back to you within 24 hours.
            </p>
          </div>

          <div 
            style={styles.actionCard}
            onMouseOver={(e) => Object.assign(e.currentTarget.style, styles.hoverEffect)}
            onMouseOut={(e) => Object.assign(e.currentTarget.style, { transform: 'translateY(0)', boxShadow: '0 5px 20px rgba(0,0,0,0.08)' })}
            onClick={() => setIsChatOpen(true)}
          >
            <div style={styles.actionIcon}>💬</div>
            <h3 style={styles.actionTitle}>Live Chat</h3>
            <p style={styles.actionDescription}>
              Chat with our support agents in real-time for immediate assistance.
            </p>
          </div>

          <div 
            style={styles.actionCard}
            onMouseOver={(e) => Object.assign(e.currentTarget.style, styles.hoverEffect)}
            onMouseOut={(e) => Object.assign(e.currentTarget.style, { transform: 'translateY(0)', boxShadow: '0 5px 20px rgba(0,0,0,0.08)' })}
            onClick={() => document.getElementById('tickets')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <div style={styles.actionIcon}>🎫</div>
            <h3 style={styles.actionTitle}>My Tickets</h3>
            <p style={styles.actionDescription}>
              Track the status of your support requests and previous tickets.
            </p>
          </div>
        </div>

        {/* FAQs Section */}
        <section id="faqs" style={styles.section}>
          <h2 style={styles.sectionTitle}>📚 Frequently Asked Questions</h2>
          
          <div style={styles.categoryFilter}>
            {['all', 'booking', 'cancellation', 'baggage', 'check-in', 'other'].map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                style={{
                  ...styles.categoryButton,
                  ...(selectedCategory === category ? styles.activeCategory : {})
                }}
              >
                {getCategoryLabel(category)}
              </button>
            ))}
          </div>

          <div>
            {filteredFaqs.map((faq) => (
              <div key={faq.id} style={styles.faqItem}>
                <div 
                  style={styles.faqQuestion}
                  onClick={() => toggleFaq(faq.id)}
                >
                  {faq.question}
                  <span>{activeFaq === faq.id ? '▲' : '▼'}</span>
                </div>
                {activeFaq === faq.id && (
                  <div style={styles.faqAnswer}>
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Contact Form Section */}
        <section id="contact" style={styles.section}>
          <h2 style={styles.sectionTitle}>📝 Contact Support Team</h2>
          
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '25px' }}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={contactForm.name}
                  onChange={handleInputChange}
                  required
                  style={styles.input}
                  placeholder="Enter your full name"
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={contactForm.email}
                  onChange={handleInputChange}
                  required
                  style={styles.input}
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '25px' }}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={contactForm.phone}
                  onChange={handleInputChange}
                  style={styles.input}
                  placeholder="Enter your phone number"
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Category *</label>
                <select
                  name="category"
                  value={contactForm.category}
                  onChange={handleInputChange}
                  required
                  style={styles.select}
                >
                  <option value="general">General Inquiry</option>
                  <option value="booking">Booking Assistance</option>
                  <option value="cancellation">Cancellation/Refund</option>
                  <option value="complaint">Complaint</option>
                  <option value="feedback">Feedback/Suggestion</option>
                </select>
              </div>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Subject *</label>
              <input
                type="text"
                name="subject"
                value={contactForm.subject}
                onChange={handleInputChange}
                required
                style={styles.input}
                placeholder="Enter subject"
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Message *</label>
              <textarea
                name="message"
                value={contactForm.message}
                onChange={handleInputChange}
                required
                style={styles.textarea}
                placeholder="Please describe your issue or question in detail..."
              />
            </div>

            <button
              type="submit"
              style={styles.submitButton}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              Send Message
            </button>
          </form>

          <div style={styles.contactInfo}>
            <div style={styles.contactItem}>
              <div style={styles.contactIcon}>📞</div>
              <div>
                <div style={{ fontWeight: '600', color: '#333', marginBottom: '5px' }}>Phone Support</div>
                <div style={styles.contactText}>24/7 Hotline: 1-800-FLY-BOOK</div>
                <div style={styles.contactText}>International: +1-234-567-8900</div>
              </div>
            </div>

            <div style={styles.contactItem}>
              <div style={styles.contactIcon}>✉️</div>
              <div>
                <div style={{ fontWeight: '600', color: '#333', marginBottom: '5px' }}>Email Support</div>
                <div style={styles.contactText}>General: support@flightbooking.com</div>
                <div style={styles.contactText}>Emergency: emergency@flightbooking.com</div>
              </div>
            </div>

            <div style={styles.contactItem}>
              <div style={styles.contactIcon}>🕒</div>
              <div>
                <div style={{ fontWeight: '600', color: '#333', marginBottom: '5px' }}>Support Hours</div>
                <div style={styles.contactText}>24/7 Support Available</div>
                <div style={styles.contactText}>Response Time: Within 24 hours</div>
              </div>
            </div>
          </div>
        </section>

        {/* Support Tickets Section */}
        <section id="tickets" style={styles.section}>
          <h2 style={styles.sectionTitle}>🎫 My Support Tickets</h2>
          
          <div style={styles.ticketGrid}>
            {tickets.map((ticket) => (
              <div key={ticket.id} style={styles.ticketCard}>
                <div style={styles.ticketHeader}>
                  <div>
                    <h3 style={styles.ticketTitle}>#{ticket.id}: {ticket.title}</h3>
                    <p style={styles.ticketDescription}>{ticket.description}</p>
                  </div>
                  <div
                    style={{
                      ...styles.statusBadge,
                      backgroundColor: getStatusColor(ticket.status),
                    }}
                  >
                    {ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}
                  </div>
                </div>
                <div style={styles.ticketInfo}>
                  <div>
                    Priority: <span style={{ color: getPriorityColor(ticket.priority), fontWeight: '600' }}>
                      {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}
                    </span>
                  </div>
                  <div>Created: {new Date(ticket.date).toLocaleDateString()}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Live Chat Button */}
      <button
        onClick={() => setIsChatOpen(!isChatOpen)}
        style={styles.chatButton}
        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        💬
      </button>

      {/* Live Chat Window */}
      {isChatOpen && (
        <div style={styles.chatWindow}>
          <div style={styles.chatHeader}>
            <div style={styles.chatTitle}>💬 Live Chat Support</div>
            <button
              onClick={() => setIsChatOpen(false)}
              style={styles.closeButton}
            >
              ×
            </button>
          </div>
          
          <div style={styles.chatMessages}>
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  ...styles.messageBubble,
                  ...(msg.sender === 'user' ? styles.userMessage : styles.agentMessage),
                }}
              >
                <div>{msg.message}</div>
                <div style={{ fontSize: '11px', opacity: 0.7, marginTop: '5px', textAlign: 'right' }}>
                  {msg.timestamp}
                </div>
              </div>
            ))}
          </div>
          
          <div style={styles.chatInput}>
            <div style={{ display: 'flex', gap: '10px' }}>
              <textarea
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleChatKeyPress}
                placeholder="Type your message here..."
                style={styles.messageInput}
                rows={1}
              />
              <button
                onClick={sendChatMessage}
                style={{
                  ...styles.submitButton,
                  padding: '10px 20px',
                  borderRadius: '50%',
                  width: '45px',
                  height: '45px',
                }}
              >
                ↗
              </button>
            </div>
            <div style={{ fontSize: '11px', color: '#666', marginTop: '8px', textAlign: 'center' }}>
              Press Enter to send • Support agent will respond shortly
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SupportPage;