'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';

export default function LocalizationSettingsPage() {
  const [settings, setSettings] = useState({
    defaultLanguage: 'en',
    supportedLanguages: ['en', 'hi', 'es'],
    timezone: 'Asia/Kolkata',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '24h',
    currency: 'INR',
    currencySymbol: '₹',
  });

  const [newLanguage, setNewLanguage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings({ ...settings, [name]: value });
  };

  const addLanguage = () => {
    if (newLanguage && !settings.supportedLanguages.includes(newLanguage)) {
      setSettings({ ...settings, supportedLanguages: [...settings.supportedLanguages, newLanguage] });
      setNewLanguage('');
    }
  };

  const removeLanguage = (lang) => {
    if (lang !== settings.defaultLanguage) {
      setSettings({ ...settings, supportedLanguages: settings.supportedLanguages.filter((l) => l !== lang) });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Localization settings saved successfully!');
  };

  const languages = {
    en: 'English',
    hi: 'Hindi',
    es: 'Spanish',
    fr: 'French',
    de: 'German',
    pt: 'Portuguese',
  };

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">🌍 Localization Settings</h1></Col>
      </Row>

      <Row>
        <Col lg={8}>
          <Card className="shadow-sm mb-4">
            <Card.Header>
              <Card.Title className="mb-0">Regional Settings</Card.Title>
            </Card.Header>
            <Card.Body>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Default Language</Form.Label>
                  <Form.Select name="defaultLanguage" value={settings.defaultLanguage} onChange={handleChange}>
                    {Object.entries(languages).map(([code, name]) => (
                      <option key={code} value={code}>{name}</option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Timezone</Form.Label>
                  <Form.Select name="timezone" value={settings.timezone} onChange={handleChange}>
                    <option>Asia/Kolkata</option>
                    <option>Asia/Dubai</option>
                    <option>Europe/London</option>
                    <option>America/New_York</option>
                  </Form.Select>
                </Form.Group>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Date Format</Form.Label>
                      <Form.Select name="dateFormat" value={settings.dateFormat} onChange={handleChange}>
                        <option>DD/MM/YYYY</option>
                        <option>MM/DD/YYYY</option>
                        <option>YYYY-MM-DD</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Time Format</Form.Label>
                      <Form.Select name="timeFormat" value={settings.timeFormat} onChange={handleChange}>
                        <option value="24h">24 Hour (HH:MM)</option>
                        <option value="12h">12 Hour (AM/PM)</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Currency</Form.Label>
                      <Form.Control type="text" name="currency" value={settings.currency} onChange={handleChange} />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Currency Symbol</Form.Label>
                      <Form.Control type="text" name="currencySymbol" value={settings.currencySymbol} onChange={handleChange} maxLength="3" />
                    </Form.Group>
                  </Col>
                </Row>

                <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                  <Button variant="secondary" type="button">Cancel</Button>
                  <Button variant="primary" type="submit">Save Settings</Button>
                </div>
              </Form>
            </Card.Body>
          </Card>

          <Card className="shadow-sm">
            <Card.Header>
              <Card.Title className="mb-0">Supported Languages</Card.Title>
            </Card.Header>
            <Card.Body>
              <div className="d-flex gap-2 mb-3">
                <Form.Select value={newLanguage} onChange={(e) => setNewLanguage(e.target.value)} style={{ maxWidth: '300px' }}>
                  <option value="">Select language to add</option>
                  {Object.entries(languages).map(([code, name]) => (
                    <option key={code} value={code}>{name}</option>
                  ))}
                </Form.Select>
                <Button variant="primary" onClick={addLanguage}>Add</Button>
              </div>

              <div className="list-group">
                {settings.supportedLanguages.map((lang) => (
                  <div key={lang} className="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="mb-0">{languages[lang]}</h6>
                      <small className="text-muted">{lang}</small>
                    </div>
                    {lang === settings.defaultLanguage && <span className="badge bg-primary">Default</span>}
                    {lang !== settings.defaultLanguage && (
                      <Button variant="outline-danger" size="sm" onClick={() => removeLanguage(lang)}>Remove</Button>
                    )}
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
