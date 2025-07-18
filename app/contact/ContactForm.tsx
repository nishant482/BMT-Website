'use client';

import React, { useState } from 'react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [response, setResponse] = useState<string>('');
  const [error, setError] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('https://backend-drab-two-57.vercel.app/api/contacts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      setError(!data.status);
      setResponse(data.message || 'Something went wrong');

      if (data.status) {
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      }
    } catch (err) {
      setResponse('Error: ' + (err instanceof Error ? err.message : 'Unknown error'));
      setError(true);
    }
  };

  return (
    <section style={{ padding: '5rem 0', background: 'linear-gradient(to bottom, #f3f4f6, #e5e7eb)' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ maxWidth: '672px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ marginBottom: '3rem' }}>
            <span style={{
              backgroundColor: 'rgba(37, 99, 235, 0.2)',
              padding: '0.75rem 1.5rem',
              borderRadius: '9999px',
              fontSize: '0.875rem',
              fontWeight: '500',
              border: '1px solid rgba(96, 165, 250, 0.3)',
            }}>
              📩 Send a Message
            </span>
          </div>
          <h2 style={{
            fontSize: '2.25rem',
            fontWeight: '700',
            color: '#1f2937',
            marginBottom: '1.5rem',
          }}>
            Get in Touch with
            <span style={{
              background: 'linear-gradient(to right, #60a5fa, #a78bfa)',
              backgroundClip: 'text',
              color: 'transparent',
            }}> Our Team</span>
          </h2>
          <p style={{
            fontSize: '1.25rem',
            color: '#4b5563',
            marginBottom: '3rem',
            lineHeight: '1.75',
          }}>
            Have a question or ready to start your project? Fill out the form below, and we&apos;ll respond within 24 hours.
          </p>

          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '1rem',
            padding: '2rem',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            transition: 'box-shadow 0.3s ease',
          }}
          onMouseOver={(e) => e.currentTarget.style.boxShadow = '0 10px 15px rgba(0, 0, 0, 0.15)'}
          onMouseOut={(e) => e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)'}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Full Name" required style={inputStyle} />
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email Address (optional)" style={inputStyle} />
              <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="Mobile Number" required style={inputStyle} />
              <input type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder="Subject" required style={inputStyle} />
              <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Your Message" rows={6} required style={textareaStyle}></textarea>
              <button type="submit" style={buttonStyle}>Send Message</button>

              {response && (
                <div style={{
                  textAlign: 'center',
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  padding: '1rem',
                  marginTop: '1.5rem',
                  borderRadius: '0.5rem',
                  backgroundColor: error ? 'rgba(220, 38, 38, 0.1)' : 'rgba(22, 163, 74, 0.1)',
                  color: error ? '#dc2626' : '#16a34a',
                  border: error ? '1px solid #dc2626' : '1px solid #16a34a',
                }}>
                  {response}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;

// Styles
const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.75rem 1rem',
  borderRadius: '0.5rem',
  backgroundColor: '#f9fafb',
  border: '1px solid #d1d5db',
  outline: 'none',
  transition: 'all 0.2s ease',
};

const textareaStyle: React.CSSProperties = {
  ...inputStyle,
  resize: 'vertical',
};

const buttonStyle: React.CSSProperties = {
  padding: '0.75rem 2rem',
  background: 'linear-gradient(to right, #2563eb, #9333ea)',
  color: '#ffffff',
  fontWeight: '600',
  borderRadius: '0.5rem',
  border: 'none',
  cursor: 'pointer',
  transition: 'background 0.3s ease',
};
