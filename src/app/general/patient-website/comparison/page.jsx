'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Button, Form, Table } from 'react-bootstrap';
import { Check, X } from 'lucide-react';

export default function ComparisonPage() {
  const allHospitals = [
    { id: 1, name: 'Apollo Hospitals', beds: 500, rating: 4.7, emerDept: true, icu: true, ot: 15, costRange: '₹1-5L' },
    { id: 2, name: 'Max Healthcare', beds: 350, rating: 4.4, emerDept: true, icu: true, ot: 12, costRange: '₹1-4.5L' },
    { id: 3, name: 'Fortis Hospital', beds: 450, rating: 4.6, emerDept: true, icu: true, ot: 14, costRange: '₹1-5.5L' },
  ];

  const [selected, setSelected] = useState([allHospitals[0].id, allHospitals[1].id]);

  const selectedHospitals = allHospitals.filter(h => selected.includes(h.id));

  const toggleSelection = (id) => {
    if (selected.includes(id)) {
      setSelected(selected.filter(s => s !== id));
    } else {
      setSelected([...selected, id].slice(-3));
    }
  };

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">⚖️ Compare Hospitals</h1></Col>
      </Row>

      <Row className="mb-4">
        <Col>
          <Form.Group>
            <Form.Label className="fw-bold">Select hospitals to compare (up to 3)</Form.Label>
            <div>
              {allHospitals.map((hospital) => (
                <Form.Check
                  key={hospital.id}
                  type="checkbox"
                  label={hospital.name}
                  checked={selected.includes(hospital.id)}
                  onChange={() => toggleSelection(hospital.id)}
                  className="mb-2"
                />
              ))}
            </div>
          </Form.Group>
        </Col>
      </Row>

      {selectedHospitals.length > 0 && (
        <Row>
          <Col>
            <Card className="shadow-sm">
              <Card.Body>
                <Table bordered hover>
                  <tbody>
                    <tr>
                      <th>Criteria</th>
                      {selectedHospitals.map((h) => <th key={h.id}>{h.name}</th>)}
                    </tr>
                    <tr>
                      <td><strong>Rating</strong></td>
                      {selectedHospitals.map((h) => <td key={h.id}>⭐ {h.rating}</td>)}
                    </tr>
                    <tr>
                      <td><strong>Total Beds</strong></td>
                      {selectedHospitals.map((h) => <td key={h.id}>{h.beds}</td>)}
                    </tr>
                    <tr>
                      <td><strong>Operating Theatres</strong></td>
                      {selectedHospitals.map((h) => <td key={h.id}>{h.ot}</td>)}
                    </tr>
                    <tr>
                      <td><strong>ICU</strong></td>
                      {selectedHospitals.map((h) => <td key={h.id}>{h.icu ? <Check size={20} className="text-success" /> : <X size={20} className="text-danger" />}</td>)}
                    </tr>
                    <tr>
                      <td><strong>Emergency Dept</strong></td>
                      {selectedHospitals.map((h) => <td key={h.id}>{h.emerDept ? <Check size={20} className="text-success" /> : <X size={20} className="text-danger" />}</td>)}
                    </tr>
                    <tr>
                      <td><strong>Cost Range</strong></td>
                      {selectedHospitals.map((h) => <td key={h.id}>{h.costRange}</td>)}
                    </tr>
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}
    </Container>
  );
}
