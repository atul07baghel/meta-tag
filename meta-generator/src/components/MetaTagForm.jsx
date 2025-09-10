import React from "react";
import { Form, Row, Col, Card } from "react-bootstrap";

export const MetaTagForm = ({ metaTagsCollections, setMetaTagsCollections }) => {
  const handleInputChange = (name, value) => {
    setMetaTagsCollections({ ...metaTagsCollections, [name]: value });
  };

  return (
    <Card className="mb-4 shadow-lg border-0 form-card">
      <Card.Body>
        <h4 className="form-title mb-4">Website Details</h4>
        <Form>
          <Row className="g-4">
            <Col md={6}>
              <Form.Group className="form-floating-custom">
                <Form.Control
                  type="text"
                  placeholder="Enter a website or title"
                  value={metaTagsCollections.title}
                  onChange={(e) => handleInputChange("title", e.target.value)}
                />
                <Form.Label>Website Name / Page Title</Form.Label>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="form-floating-custom">
                <Form.Control
                  type="url"
                  placeholder="Enter website URL"
                  value={metaTagsCollections.url}
                  onChange={(e) => handleInputChange("url", e.target.value)}
                />
                <Form.Label>Website Address</Form.Label>
              </Form.Group>
            </Col>
            <Col md={12}>
              <Form.Group className="form-floating-custom">
                <Form.Control
                  as="textarea"
                  placeholder="Enter meta description"
                  style={{ height: "100px" }}
                  value={metaTagsCollections.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                />
                <Form.Label>Meta Description</Form.Label>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="form-floating-custom">
                <Form.Control
                  as="textarea"
                  placeholder="Enter keywords"
                  style={{ height: "100px" }}
                  value={metaTagsCollections.keywords}
                  onChange={(e) => handleInputChange("keywords", e.target.value)}
                />
                <Form.Label>Meta Keywords</Form.Label>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="form-floating-custom">
                <Form.Control
                  type="url"
                  placeholder="Enter logo URL"
                  value={metaTagsCollections.imageUrl}
                  onChange={(e) => handleInputChange("imageUrl", e.target.value)}
                />
                <Form.Label>Logo URL</Form.Label>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="form-floating-custom">
                <Form.Control
                  type="text"
                  placeholder="Enter author name"
                  value={metaTagsCollections.author}
                  onChange={(e) => handleInputChange("author", e.target.value)}
                />
                <Form.Label>Author</Form.Label>
              </Form.Group>
            </Col>
          </Row>
        </Form>
      </Card.Body>
    </Card>
  );
};
