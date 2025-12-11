'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge, Modal, Form } from 'react-bootstrap';
import { Plus, Edit2, Trash2, Eye, EyeOff } from 'lucide-react';

export default function AdsManagerPage() {
  const [ads, setAds] = useState([
    { id: 1, title: 'Summer Health Campaign', status: 'active', budget: 50000, spent: 32450, reach: 125000, clicks: 8500 },
    { id: 2, title: 'Dental Services', status: 'active', budget: 35000, spent: 21200, reach: 89000, clicks: 4200 },
    { id: 3, title: 'Heart Care Week', status: 'paused', budget: 40000, spent: 40000, reach: 95000, clicks: 7800 },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ title: '', budget: '', platform: '' });

  const handleAdd = () => {
    if (formData.title && formData.budget) {
      setAds([...ads, {
        id: Date.now(),
        title: formData.title,
        status: 'active',
        budget: parseFloat(formData.budget),
        spent: 0,
        reach: 0,
        clicks: 0,
      }]);
      setFormData({ title: '', budget: '', platform: '' });
      setShowModal(false);
    }
  };

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">📢 Ads Manager</h1></Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => setShowModal(true)}><Plus size={18} className="me-2" /> Create Ad</Button>
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Card.Body>
          <Table hover responsive>
            <thead>
              <tr>
                <th>Campaign Title</th>
                <th>Status</th>
                <th>Budget</th>
                <th>Spent</th>
                <th>Reach</th>
                <th>Clicks</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {ads.map((ad) => (
                <tr key={ad.id}>
                  <td>{ad.title}</td>
                  <td><Badge bg={ad.status === 'active' ? 'success' : 'secondary'}>{ad.status.toUpperCase()}</Badge></td>
                  <td>₹{ad.budget.toLocaleString()}</td>
                  <td>₹{ad.spent.toLocaleString()}</td>
                  <td>{ad.reach.toLocaleString()}</td>
                  <td>{ad.clicks.toLocaleString()}</td>
                  <td>
                    <Button variant="info" size="sm" className="me-2" title={ad.status === 'active' ? 'Pause' : 'Resume'}>{ad.status === 'active' ? <Eye size={16} /> : <EyeOff size={16} />}</Button>
                    <Button variant="warning" size="sm" className="me-2"><Edit2 size={16} /></Button>
                    <Button variant="danger" size="sm" onClick={() => setAds(ads.filter(a => a.id !== ad.id))}><Trash2 size={16} /></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Create New Campaign</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Campaign Title</Form.Label>
              <Form.Control type="text" placeholder="e.g., Summer Health Campaign" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Platform</Form.Label>
              <Form.Select value={formData.platform} onChange={(e) => setFormData({ ...formData, platform: e.target.value })}>
                <option>Select Platform</option>
                <option>Google Ads</option>
                <option>Facebook</option>
                <option>Instagram</option>
                <option>LinkedIn</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Budget (₹)</Form.Label>
              <Form.Control type="number" placeholder="0" value={formData.budget} onChange={(e) => setFormData({ ...formData, budget: e.target.value })} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Close</Button>
          <Button variant="primary" onClick={handleAdd}>Create Campaign</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
