# Unified Fleet Intelligence Platform

A lightweight static homepage with two application modules:

1. **FLEETIQ** — https://vehiclestatussummary.vercel.app
2. **Vehicle & Carrier Analysis** — https://carrier-and-vehicle-analysis-4gju.vercel.app

Vehicle Analysis and Carrier Analysis are not separate applications. They remain together in the existing combined application, which handles the appropriate dashboard based on the uploaded Excel workbook.

## Preservation rule

This portal does not contain or modify either existing application. It only navigates to their current hosted URLs in the same browser tab. Existing upload processes, calculations, analytics and reports remain in the original applications.

## Run locally

Open `index.html` directly in a browser. Or run a local server from this folder:

```powershell
py -3.12 -m http.server 5500
```

Then open http://localhost:5500.

## Deploy to Vercel

1. Create a new GitHub repository for this portal.
2. Upload the contents of this folder to the repository root.
3. In Vercel, import the new repository.
4. Select Framework Preset: **Other**.
5. Leave Build Command blank and set Output Directory to `.`.
6. Deploy. No environment variables, dependencies or backend are required.

Keep the original FLEETIQ and Vehicle + Carrier Vercel projects deployed. Do not delete or redeploy them as part of this portal setup.
