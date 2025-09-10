import React from "react";
import { Card, Button } from "react-bootstrap";

const GenerateMetaTag = ({ metaTags }) => {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(metaTags);
    alert("Meta tags copied to clipboard!");
  };

  return (
    <Card className="shadow-sm border-0">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h4 className="mb-0">Meta Tags Generated</h4>
          <Button variant="primary" size="sm" onClick={copyToClipboard}>
            Copy
          </Button>
        </div>
        <div className="generated-meta-tags p-3 rounded">
          <pre className="mb-0">
            <code>{metaTags}</code>
          </pre>
        </div>
      </Card.Body>
    </Card>
  );
};

export default GenerateMetaTag;
