'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Form, Accordion } from 'react-bootstrap';
import { Search } from 'lucide-react';

export default function KnowledgeBasePage() {
  const [searchTerm, setSearchTerm] = useState('');

  const faqs = [
    {
      category: 'Account & Registration',
      items: [
        { question: 'How do I create an account?', answer: 'Click on the Register button and fill in your details. You will receive a verification email.' },
        { question: 'How do I reset my password?', answer: 'Go to login page and click "Forgot Password". Enter your email and follow the instructions.' },
      ]
    },
    {
      category: 'Hospitals & Doctors',
      items: [
        { question: 'How do I find a hospital near me?', answer: 'Use the search feature and enable location access to find nearby hospitals.' },
        { question: 'How can I book an appointment?', answer: 'Select a doctor/hospital and click "Book Appointment". Choose your preferred time slot.' },
      ]
    },
    {
      category: 'Payments',
      items: [
        { question: 'What payment methods are accepted?', answer: 'We accept Credit Card, Debit Card, Net Banking, and Digital Wallets.' },
        { question: 'Is my payment secure?', answer: 'Yes, all payments are secured with 256-bit SSL encryption.' },
      ]
    },
  ];

  return (
    <Container fluid className="py-5">
      <Row className="mb-5">
        <Col lg={8} className="mx-auto">
          <h1 className="text-center mb-4">📚 Knowledge Base</h1>
          <div className="input-group input-group-lg">
            <input 
              type="text" 
              className="form-control" 
              placeholder="Search FAQs..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="input-group-text">
              <Search size={20} />
            </span>
          </div>
        </Col>
      </Row>

      <Row>
        <Col lg={10} className="mx-auto">
          <Accordion>
            {faqs.map((section, sectionIdx) => (
              <Accordion.Item eventKey={sectionIdx.toString()} key={sectionIdx}>
                <Accordion.Header>{section.category}</Accordion.Header>
                <Accordion.Body>
                  {section.items.map((item, itemIdx) => (
                    <Card className="mb-3 border-0 bg-light" key={itemIdx}>
                      <Card.Body>
                        <h6 className="mb-2">{item.question}</h6>
                        <p className="text-muted mb-0">{item.answer}</p>
                      </Card.Body>
                    </Card>
                  ))}
                </Accordion.Body>
              </Accordion.Item>
            ))}
          </Accordion>
        </Col>
      </Row>
    </Container>
  );
}
