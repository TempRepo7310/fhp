'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Button, Modal, Form } from 'react-bootstrap';
import { Plus, Trash2, Eye, Edit2 } from 'lucide-react';

export default function GalleryPage() {
  const [galleries, setGalleries] = useState([
    { id: 1, title: 'Hospital Building', images: 12, created: '2025-01-15' },
    { id: 2, title: 'Operating Theatre', images: 8, created: '2025-01-10' },
    { id: 3, title: 'Patient Rooms', images: 15, created: '2025-01-05' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '' });

  const handleAddGallery = () => {
    if (formData.title) {
      setGalleries([...galleries, {
        id: Date.now(),
        title: formData.title,
        images: 0,
        created: new Date().toISOString().split('T')[0],
      }]);
      setFormData({ title: '', description: '' });
      setShowModal(false);
    }
  };

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col>
          <h1 className="mb-4">🖼️ Gallery Management</h1>
        </Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => setShowModal(true)}>
            <Plus size={18} className="me-2" /> Add Gallery
          </Button>
        </Col>
      </Row>

      <Row>
        {galleries.map((gallery) => (
          <Col md={6} lg={4} key={gallery.id} className="mb-4">
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title>{gallery.title}</Card.Title>
                <Card.Text className="text-muted">
                  Images: {gallery.images} | Created: {gallery.created}
                </Card.Text>
                <div className="d-flex gap-2 flex-wrap">
                  <Button variant="info" size="sm"><Eye size={16} className="me-1" /> View</Button>
                  <Button variant="warning" size="sm"><Edit2 size={16} className="me-1" /> Edit</Button>
                  <Button variant="danger" size="sm" onClick={() => setGalleries(galleries.filter(g => g.id !== gallery.id))}><Trash2 size={16} /> Delete</Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Gallery</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Gallery Title</Form.Label>
              <Form.Control type="text" placeholder="Enter gallery title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={3} placeholder="Enter gallery description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Close</Button>
          <Button variant="primary" onClick={handleAddGallery}>Add Gallery</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
