'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge } from 'react-bootstrap';
import { Plus, Edit2, Trash2, Lock, Unlock } from 'lucide-react';
import DuplicateLayout from '@/app/duplicateLayout';

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState([
    { id: 1, name: 'Dr. Rajesh Kumar', specialization: 'Cardiology', experience: 12, status: 'active', license: 'LIC001' },
    { id: 2, name: 'Dr. Priya Singh', specialization: 'Orthopedics', experience: 8, status: 'active', license: 'LIC002' },
    { id: 3, name: 'Dr. Amit Verma', specialization: 'Neurology', experience: 15, status: 'blocked', license: 'LIC003' },
  ]);

  return (
    <DuplicateLayout>
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">👨‍⚕️ Doctors Management</h1></Col>
        <Col className="text-end">
          <Button variant="primary" href="/general/doctors/add"><Plus size={18} className="me-2" /> Add Doctor</Button>
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Card.Body>
          <Table hover responsive>
            <thead>
              <tr>
                <th>Doctor Name</th>
                <th>Specialization</th>
                <th>Experience (Yrs)</th>
                <th>License</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {doctors.map((doc) => (
                <tr key={doc.id}>
                  <td>{doc.name}</td>
                  <td>{doc.specialization}</td>
                  <td>{doc.experience}</td>
                  <td>{doc.license}</td>
                  <td><Badge bg={doc.status === 'active' ? 'success' : 'danger'}>{doc.status.toUpperCase()}</Badge></td>
                  <td>
                    <Button variant="warning" size="sm" className="me-2"><Edit2 size={16} /></Button>
                    {doc.status === 'active' ? (
                      <Button variant="danger" size="sm" className="me-2" onClick={() => setDoctors(doctors.map(d => d.id === doc.id ? { ...d, status: 'blocked' } : d))}><Lock size={16} /></Button>
                    ) : (
                      <Button variant="success" size="sm" className="me-2" onClick={() => setDoctors(doctors.map(d => d.id === doc.id ? { ...d, status: 'active' } : d))}><Unlock size={16} /></Button>
                    )}
                    <Button variant="danger" size="sm" onClick={() => setDoctors(doctors.filter(d => d.id !== doc.id))}><Trash2 size={16} /></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </Container>
    </DuplicateLayout>
  );
}
