'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';

export default function CostCalculatorPage() {
  const [formData, setFormData] = useState({
    treatment: '',
    implant: '',
    quantity: 1,
    hospitalTier: 'mid',
  });

  const treatments = {
    dental: { name: 'Dental', basePrice: 5000, implantMultiplier: 5 },
    orthopedic: { name: 'Orthopedic', basePrice: 50000, implantMultiplier: 3 },
    cardiac: { name: 'Cardiac', basePrice: 100000, implantMultiplier: 2 },
    neurology: { name: 'Neurology', basePrice: 75000, implantMultiplier: 2.5 },
  };

  const implants = {
    standard: { name: 'Standard', cost: 15000 },
    premium: { name: 'Premium', cost: 25000 },
    deluxe: { name: 'Deluxe', cost: 35000 },
  };

  const hospitalTiers = {
    basic: { name: 'Basic Hospital', multiplier: 0.8 },
    mid: { name: 'Mid-tier Hospital', multiplier: 1 },
    premium: { name: 'Premium Hospital', multiplier: 1.3 },
  };

  const calculateCost = () => {
    if (!formData.treatment || !formData.implant) return 0;
    
    const treatment = treatments[formData.treatment];
    const implant = implants[formData.implant];
    const hospital = hospitalTiers[formData.hospitalTier];
    
    const baseCost = treatment.basePrice + (implant.cost * treatment.implantMultiplier);
    const totalCost = baseCost * formData.quantity * hospital.multiplier;
    return totalCost;
  };

  const cost = calculateCost();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: isNaN(value) ? value : parseInt(value) });
  };

  return (
    <Container fluid className="py-5">
      <Row className="mb-4">
        <Col><h1 className="mb-4">💰 Cost Calculator</h1></Col>
      </Row>

      <Row>
        <Col lg={8}>
          <Card className="shadow-sm">
            <Card.Body>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Select Treatment Type</Form.Label>
                  <Form.Select name="treatment" value={formData.treatment} onChange={handleChange}>
                    <option value="">Choose a treatment...</option>
                    <option value="dental">Dental Treatment</option>
                    <option value="orthopedic">Orthopedic Surgery</option>
                    <option value="cardiac">Cardiac Surgery</option>
                    <option value="neurology">Neurology Treatment</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Select Implant Type</Form.Label>
                  <Form.Select name="implant" value={formData.implant} onChange={handleChange}>
                    <option value="">Choose an implant...</option>
                    <option value="standard">Standard (₹15,000)</option>
                    <option value="premium">Premium (₹25,000)</option>
                    <option value="deluxe">Deluxe (₹35,000)</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Quantity</Form.Label>
                  <Form.Control type="number" name="quantity" min="1" value={formData.quantity} onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Hospital Tier</Form.Label>
                  <Form.Select name="hospitalTier" value={formData.hospitalTier} onChange={handleChange}>
                    <option value="basic">Basic Hospital (20% discount)</option>
                    <option value="mid">Mid-tier Hospital (Standard price)</option>
                    <option value="premium">Premium Hospital (30% premium)</option>
                  </Form.Select>
                </Form.Group>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="shadow-sm bg-light border-primary">
            <Card.Header className="bg-primary text-white">
              <Card.Title className="mb-0">Cost Estimate</Card.Title>
            </Card.Header>
            <Card.Body>
              {formData.treatment && formData.implant ? (
                <>
                  <div className="mb-3">
                    <p className="text-muted mb-1">Treatment</p>
                    <h6>{treatments[formData.treatment].name}</h6>
                  </div>
                  <div className="mb-3">
                    <p className="text-muted mb-1">Implant</p>
                    <h6>{implants[formData.implant].name}</h6>
                  </div>
                  <div className="mb-3">
                    <p className="text-muted mb-1">Hospital Tier</p>
                    <h6>{hospitalTiers[formData.hospitalTier].name}</h6>
                  </div>
                  <hr />
                  <div>
                    <p className="text-muted mb-1">Total Cost</p>
                    <h3 className="text-primary">₹{cost.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</h3>
                  </div>
                  <Button variant="primary" className="w-100 mt-3">Book Now</Button>
                </>
              ) : (
                <p className="text-muted text-center">Select treatment and implant to see cost</p>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
