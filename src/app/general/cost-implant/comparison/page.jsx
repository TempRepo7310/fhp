'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Table, Form } from 'react-bootstrap';

export default function ImplantComparisonPage() {
  const implants = [
    { id: 1, name: 'Straumann Implant', cost: 25000, lifespan: '10-15 years', warranty: '2 years', success: 98.5 },
    { id: 2, name: 'Zimmer Biomet', cost: 22000, lifespan: '10-15 years', warranty: '2 years', success: 97.8 },
    { id: 3, name: 'Nobel Biocare', cost: 28000, lifespan: '12-18 years', warranty: '3 years', success: 99.2 },
    { id: 4, name: 'BEGO Implant', cost: 18000, lifespan: '8-12 years', warranty: '1.5 years', success: 96.5 },
  ];

  const [selected, setSelected] = useState([implants[0].id, implants[1].id]);

  const selectedImplants = implants.filter(i => selected.includes(i.id));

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
        <Col><h1 className="mb-4">📊 Implant Comparison</h1></Col>
      </Row>

      <Row className="mb-4">
        <Col>
          <Form.Group>
            <Form.Label className="fw-bold">Select implants to compare (up to 3)</Form.Label>
            <div>
              {implants.map((implant) => (
                <Form.Check
                  key={implant.id}
                  type="checkbox"
                  label={`${implant.name} - ₹${implant.cost.toLocaleString()}`}
                  checked={selected.includes(implant.id)}
                  onChange={() => toggleSelection(implant.id)}
                  className="mb-2"
                />
              ))}
            </div>
          </Form.Group>
        </Col>
      </Row>

      {selectedImplants.length > 0 && (
        <Row>
          <Col>
            <Card className="shadow-sm">
              <Card.Body>
                <Table bordered hover>
                  <tbody>
                    <tr>
                      <th>Criteria</th>
                      {selectedImplants.map((i) => <th key={i.id}>{i.name}</th>)}
                    </tr>
                    <tr>
                      <td><strong>Cost</strong></td>
                      {selectedImplants.map((i) => <td key={i.id}>₹{i.cost.toLocaleString()}</td>)}
                    </tr>
                    <tr>
                      <td><strong>Lifespan</strong></td>
                      {selectedImplants.map((i) => <td key={i.id}>{i.lifespan}</td>)}
                    </tr>
                    <tr>
                      <td><strong>Warranty</strong></td>\n                      {selectedImplants.map((i) => <td key={i.id}>{i.warranty}</td>)}
                    </tr>
                    <tr>
                      <td><strong>Success Rate</strong></td>
                      {selectedImplants.map((i) => <td key={i.id}><strong>{i.success}%</strong></td>)}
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
