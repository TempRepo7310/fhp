'use client';

import { Container, Row, Col, Card, ListGroup } from 'react-bootstrap';
import { FileText, Users, Settings, Zap } from 'lucide-react';

export default function DocumentationPage() {
  const docs = [
    {
      icon: Users,
      title: 'Getting Started',
      items: [
        'Creating an account',
        'Profile setup',
        'First booking',
        'Using the mobile app'
      ]
    },
    {
      icon: FileText,
      title: 'User Guide',
      items: [
        'Searching hospitals',
        'Comparing doctors',
        'Managing appointments',
        'Prescription management'
      ]
    },
    {
      icon: Settings,
      title: 'Settings',
      items: [
        'Account settings',
        'Notification preferences',
        'Privacy settings',
        'Payment methods'
      ]
    },
    {
      icon: Zap,
      title: 'Advanced Features',
      items: [
        'API integration',
        'Bulk operations',
        'Analytics dashboard',
        'Export reports'
      ]
    }
  ];

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">📖 System Documentation</h1></Col>
      </Row>

      <Row>
        {docs.map((doc, idx) => {
          const Icon = doc.icon;
          return (
            <Col md={6} lg={3} key={idx} className="mb-4">
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <div className="mb-3">
                    <Icon size={40} className="text-primary" />
                  </div>
                  <h5 className="mb-3">{doc.title}</h5>
                </Card.Body>
                <ListGroup className="list-group-flush">
                  {doc.items.map((item, itemIdx) => (
                    <ListGroup.Item key={itemIdx} className="py-2 px-3">
                      <small>{item}</small>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card>
            </Col>
          );
        })}
      </Row>
    </Container>
  );
}
