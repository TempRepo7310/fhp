'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { Plus, MessageCircle, Clock } from 'lucide-react';

export default function SupportPage() {
  const [tickets, setTickets] = useState([
    { id: 'TK001', subject: 'Payment Issue', status: 'open', priority: 'high', created: '2025-01-15', lastUpdate: '2025-01-15' },
    { id: 'TK002', subject: 'Hospital Not Found', status: 'in-progress', priority: 'medium', created: '2025-01-14', lastUpdate: '2025-01-15' },
    { id: 'TK003', subject: 'Account Access Problem', status: 'resolved', priority: 'low', created: '2025-01-10', lastUpdate: '2025-01-12' },
  ]);


  const getPriorityColor = (priority) => {
    return priority === 'high'
      ? 'danger'
      : priority === 'medium'
      ? 'warning'
      : 'info';
  };

  const getStatusColor = (status) => {
    return status === 'open'
      ? 'danger'
      : status === 'in-progress'
      ? 'warning'
      : 'success';
  };

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col>
          <h1 className="mb-4">💬 Customer Support</h1>
        </Col>
        <Col className="text-end">
          <Button variant="primary">
            <Plus size={18} className="me-2" /> Create Ticket
          </Button>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={6} lg={3} className="mb-3">
          <Card className="shadow-sm text-center">
            <Card.Body>
              <h3 className="mb-2">5</h3>
              <p className="text-muted mb-0">Open Tickets</p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} lg={3} className="mb-3">
          <Card className="shadow-sm text-center">
            <Card.Body>
              <h3 className="mb-2">2</h3>
              <p className="text-muted mb-0">In Progress</p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} lg={3} className="mb-3">
          <Card className="shadow-sm text-center">
            <Card.Body>
              <h3 className="mb-2">24 hrs</h3>
              <p className="text-muted mb-0">Avg Response Time</p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} lg={3} className="mb-3">
          <Card className="shadow-sm text-center">
            <Card.Body>
              <h3 className="mb-2">92%</h3>
              <p className="text-muted mb-0">Resolution Rate</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Card.Header>
          <Card.Title className="mb-0">Support Tickets</Card.Title>
        </Card.Header>

        <Card.Body>
          <div className="list-group">
            {tickets.map((ticket) => (
              <div key={ticket.id} className="list-group-item p-3">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <div>
                    <h6 className="mb-1">{ticket.subject}</h6>
                    <small className="text-muted">Ticket ID: {ticket.id}</small>
                  </div>
                  <div className="text-end">
                    <Badge bg={getStatusColor(ticket.status)} className="me-2">
                      {ticket.status.toUpperCase()}
                    </Badge>
                    <Badge bg={getPriorityColor(ticket.priority)}>
                      {ticket.priority.toUpperCase()}
                    </Badge>
                  </div>
                </div>

                <div className="d-flex gap-3">
                  <small className="text-muted">
                    <Clock size={14} className="me-1 d-inline" /> Created: {ticket.created}
                  </small>
                  <small className="text-muted">
                    <MessageCircle size={14} className="me-1 d-inline" /> Updated: {ticket.lastUpdate}
                  </small>
                </div>
              </div>
            ))}
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}
