'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';

export default function SeoSettingsPage() {
  const [settings, setSettings] = useState({
    siteTitle: 'FHP - Hospital Management Platform',
    siteDescription: 'Comprehensive hospital and healthcare management system',
    siteKeywords: 'hospital, healthcare, management, doctors, appointments',
    metaRobots: 'index, follow',
    googleAnalyticsId: 'UA-XXXXXXXXX-X',
    ogTitle: 'FHP Hospital Management',
    ogDescription: 'Modern hospital management system',
    socialFacebook: 'https://facebook.com/fhp',
    socialTwitter: 'https://twitter.com/fhp',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings({ ...settings, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('SEO settings saved successfully!');
  };

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">🔍 SEO Settings</h1></Col>
      </Row>

      <Row>
        <Col lg={8}>
          <Card className="shadow-sm">
            <Card.Body>
              <Form onSubmit={handleSubmit}>
                <h5 className="mb-3">Basic SEO</h5>
                <Form.Group className="mb-3">
                  <Form.Label>Site Title</Form.Label>
                  <Form.Control type="text" name="siteTitle" value={settings.siteTitle} onChange={handleChange} />
                  <Form.Text className="text-muted">Recommended: 50-60 characters</Form.Text>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Site Description</Form.Label>
                  <Form.Control as="textarea" name="siteDescription" value={settings.siteDescription} onChange={handleChange} rows={3} />
                  <Form.Text className="text-muted">Recommended: 150-160 characters</Form.Text>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Keywords</Form.Label>
                  <Form.Control as="textarea" name="siteKeywords" value={settings.siteKeywords} onChange={handleChange} rows={2} />
                  <Form.Text className="text-muted">Comma-separated keywords</Form.Text>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Meta Robots</Form.Label>
                  <Form.Select name="metaRobots" value={settings.metaRobots} onChange={handleChange}>
                    <option>index, follow</option>
                    <option>noindex, follow</option>
                    <option>index, nofollow</option>
                    <option>noindex, nofollow</option>
                  </Form.Select>
                </Form.Group>

                <hr />

                <h5 className="mb-3">Analytics</h5>
                <Form.Group className="mb-3">
                  <Form.Label>Google Analytics ID</Form.Label>
                  <Form.Control type="text" name="googleAnalyticsId" value={settings.googleAnalyticsId} onChange={handleChange} placeholder="UA-XXXXXXXXX-X" />
                </Form.Group>

                <hr />

                <h5 className="mb-3">Open Graph (Social Media)</h5>
                <Form.Group className="mb-3">
                  <Form.Label>OG Title</Form.Label>
                  <Form.Control type="text" name="ogTitle" value={settings.ogTitle} onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>OG Description</Form.Label>
                  <Form.Control as="textarea" name="ogDescription" value={settings.ogDescription} onChange={handleChange} rows={2} />
                </Form.Group>

                <h5 className="mb-3">Social Media Links</h5>
                <Form.Group className="mb-3">
                  <Form.Label>Facebook URL</Form.Label>
                  <Form.Control type="url" name="socialFacebook" value={settings.socialFacebook} onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Twitter URL</Form.Label>
                  <Form.Control type="url" name="socialTwitter" value={settings.socialTwitter} onChange={handleChange} />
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
