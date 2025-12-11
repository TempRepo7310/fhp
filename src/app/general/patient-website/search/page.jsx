'use client';

import { useState } from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import { Search } from 'lucide-react';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);

  const allData = [
    { type: 'Hospital', name: 'Apollo Hospitals', location: 'Delhi' },
    { type: 'Doctor', name: 'Dr. Rajesh Kumar', specialization: 'Cardiology' },
    { type: 'Treatment', name: 'Knee Replacement Surgery', category: 'Orthopedics' },
    { type: 'Hospital', name: 'Max Healthcare', location: 'Gurgaon' },
    { type: 'Doctor', name: 'Dr. Priya Singh', specialization: 'Pediatrics' },
  ];

  const handleSearch = () => {
    setSearched(true);
    if (query.trim() === '') {
      setResults(allData);
    } else {
      setResults(allData.filter(item => 
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        (item.location && item.location.toLowerCase().includes(query.toLowerCase())) ||
        (item.specialization && item.specialization.toLowerCase().includes(query.toLowerCase()))
      ));
    }
  };

  return (
    <Container fluid className="py-5">
      <Row className="mb-5">
        <Col lg={8} className="mx-auto">
          <h1 className="text-center mb-4">🔍 Search Healthcare Services</h1>
          <div className="input-group input-group-lg">
            <input 
              type="text" 
              className="form-control" 
              placeholder="Search hospitals, doctors, treatments..." 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <Button variant="primary" onClick={handleSearch}>
              <Search size={20} />
            </Button>
          </div>
        </Col>
      </Row>

      {searched && (
        <Row>
          <Col lg={8} className="mx-auto">
            <h5 className="mb-4">Results ({results.length})</h5>
            {results.length === 0 ? (
              <Card className="shadow-sm text-center py-5">
                <p className="text-muted">No results found for "{query}"</p>
              </Card>
            ) : (
              results.map((result, idx) => (
                <Card key={idx} className="shadow-sm mb-3">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <span className="badge bg-primary me-2">{result.type}</span>
                        <h6 className="d-inline">{result.name}</h6>
                        <p className="text-muted mb-0 mt-2">
                          {result.location || result.specialization || result.category || 'Healthcare Service'}
                        </p>
                      </div>
                      <Button variant="outline-primary" size="sm">View Details</Button>
                    </div>
                  </Card.Body>
                </Card>
              ))
            )}</Col>
        </Row>
      )}
    </Container>
  );
}
