# Use a Neutral Run Stream for Document Fixing

Because document surfaces vary, document fixing will use a neutral stream of
editable text runs: adapters understand each surface, while the core owns safety
and conversion. This keeps the core framework-agnostic and preserves document
structure while allowing the live DOM and plain text to share one design.
