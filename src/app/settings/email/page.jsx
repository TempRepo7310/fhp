'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';

export default function EmailSettingsPage() {
  const [settings, setSettings] = useState({
    smtpHost: 'smtp.gmail.com',
    smtpPort: 587,
    smtpUser: 'noreply@hospital.com',
    smtpPassword: '',
    fromAddress: 'noreply@hospital.com',
    fromName: 'FHP Hospital',
    enableSSL: true,
    testEmail: '',
  });

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setSettings({ ...settings, [name]: type === 'checkbox' ? checked : value });
  };

  const handleTestEmail = () => {
    alert('Test email sent to ' + settings.testEmail);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Email settings saved successfully!');
  };

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">📧 Email Settings</h1></Col>
      </Row>

      <Row>
        <Col lg={8}>
          <Card className="shadow-sm">
            <Card.Body>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>SMTP Host</Form.Label>
                  <Form.Control type="text" name="smtpHost" value={settings.smtpHost} onChange={handleChange} />
                </Form.Group>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>SMTP Port</Form.Label>
                      <Form.Control type="number" name="smtpPort" value={settings.smtpPort} onChange={handleChange} />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Check type="checkbox" name="enableSSL" label="Enable SSL/TLS" checked={settings.enableSSL} onChange={handleChange} />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>SMTP Username</Form.Label>
                  <Form.Control type="email" name="smtpUser" value={settings.smtpUser} onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>SMTP Password</Form.Label>
                  <Form.Control type="password" name="smtpPassword" value={settings.smtpPassword} onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>From Address</Form.Label>
                  <Form.Control type="email" name="fromAddress" value={settings.fromAddress} onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>From Name</Form.Label>
                  <Form.Control type="text" name="fromName" value={settings.fromName} onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Test Email Address</Form.Label>
                  <div className="input-group">
                    <Form.Control type="email" name="testEmail" placeholder="Enter email to test" value={settings.testEmail} onChange={handleChange} />
                    <Button variant="info" onClick={handleTestEmail}>Test</Button>
                  </div>
                </Form.Group>

                <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                  <Button variant="secondary" type="button">Cancel</Button>
                  <Button variant="primary" type="submit">Save Settings</Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
