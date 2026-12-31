# DigiMart

**Live demo:** [https://digimart-teal.vercel.app](https://digimart-teal.vercel.app)

A frontend electronics storefront prototype built with HTML, CSS and JavaScript. Explore products, filters, item details, cart, account screens and a simulated checkout.

## Run locally

Serve the repository with a local HTTP server; for example:

```bash
python -m http.server 8000
```

Open http://localhost:8000. Static hosting such as GitHub Pages or Vercel works with no build command (HTTPS is required outside localhost for the demo password hashing).

## Demo limitations

This is **not a real commerce or authentication system**. Use fictional details and sample passwords; the browser stores demo account and cart information locally. The demo stores a salted password verifier rather than a raw password. This does not provide server authorization, and old plaintext-password accounts must be recreated. Checkout does not collect payments or submit orders; it keeps a local sample receipt without shipping details. Clear local site data to reset the demo.

Production use would require a backend, server-side accounts, a database, payment integration and authorization.

## Check

Open the catalogue, add an item to the cart, register a fictional account, sign in, and complete a demo checkout.
