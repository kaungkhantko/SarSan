# Vendor and Embed the Detection Model

SarSan will vendor Google's detection model and embed it in the package rather
than fetch a model or depend on the broken runtime build shipped by the upstream
npm package. Embedding the model makes detection offline and bundler-friendly,
while making model updates, license preservation, and upstream parity explicit
maintenance responsibilities.
