# Grorock — Owner Information & Verification Checklist

Edit this checklist directly as confirmed business, laboratory, and logistics information becomes available. Do **not** publish unverified numbers, certifications, or claims on the live website.

## 1. Company, Legal & Contact Details
- [ ] **Final Legal Company Name:** `[Pending — update in src/config/site.ts and About page]`
- [ ] **Registered Office / Facility Address (India):** `[Pending — update in src/config/site.ts, About, Contact, Footer]`
- [ ] **Business Registration / Incorporation Number:** `[Pending]`
- [ ] **GST Number (GSTIN):** `[Pending]`
- [ ] **Import Export Code (IEC):** `[Pending]`
- [ ] **Business Phone Number:** `[Pending]`
- [ ] **Official WhatsApp Business Number:** `[Pending — only add WhatsApp widget/button after receiving confirmed number]`
- [ ] **Final Production Domain Name:** `[Pending — update astro.config.mjs, src/config/site.ts, public/robots.txt]`
- [ ] **Official Business Email (Confirmed):** `info.grorock@gmail.com`

## 2. Supplier, Grade & Manufacturing / Processing Disclosure
- [ ] **Raw Rockwool Source / Supplier & Grade:** `[Pending]`
- [ ] **In-House Processing & Conversion Capabilities:** `[Confirm exact capabilities: cube cutting, block cutting, sheet cutting, hole punching, side wrapping, custom packing, OEM/private-label]`
- [ ] **Facility & Production Capacity Details:** `[Pending — do not claim fibre manufacturing unless operating a smelting/fibre-spinning facility]`
- [ ] **Team / Leadership Profiles (Optional):** `[Pending]`

## 3. Product Dimensions, Packaging & Commercial Policies
- [ ] **Product A — Starter Plugs:** Exact diameters, heights, tray cell counts (e.g., 77 / 98 / 200-cell), hole diameter, pieces per carton
- [ ] **Product B — Starter Cubes:** Confirm standard sizes (`25 × 25 mm`, `36 × 36 mm`, `50 × 50 mm`), heights, hole diameters, sheet vs. loose packing
- [ ] **Product C — Grow Blocks:** Confirm standard sizes (`75 × 75 mm`, `100 × 100 mm`, `150 × 150 mm`), heights, recess hole sizes, white-over-black film wrap options
- [ ] **Product D — Grow Slabs:** Confirm dimensions (`1000 × 150 × 75 mm`, `1000 × 200 × 75 mm`), drainage slit / pre-cut planting hole options, sleeve thickness/UV spec
- [ ] **Minimum Order Quantity (MOQ):** Per SKU & for custom/OEM cutting
- [ ] **Pricing Policy & Incoterms:** Ex-Works / FOB / CIF export terms & domestic India GST billing rules
- [ ] **Export & Logistics Information:** Standard pallet dimensions, container loading counts (20ft / 40ft HC), HS Code confirmation

## 4. Laboratory Specifications & Quality Documentation
(Update `src/data/products.ts`, `src/pages/technical-specifications.astro`, and regenerate PDFs via `python scripts/generate_pdfs.py`)
- [ ] **Dry Density (kg/m³)** per SKU
- [ ] **Dry Weight** per piece / slab
- [ ] **Initial pH & Batch Conditioning Instructions**
- [ ] **Initial Electrical Conductivity (EC)**
- [ ] **Water Absorption & Water Retention (%)**
- [ ] **Air-Filled Porosity (%) & Free Drainage**
- [ ] **Fibre Orientation / Structure & Wet Strength**
- [ ] **Binder & Wetting-Agent Disclosure**
- [ ] **Compression & Recovery Data**
- [ ] **Third-Party Lab Test Reports & Certifications (e.g., ISO, phytosanitary/export compliance if held)**
- [ ] **Actual In-House Product Photographs** (replace illustrative photography if desired once studio/warehouse shoots of physical stock are ready)

## 5. Launch Activation Checklist
- [ ] Submit one test enquiry on the deployed website and click the **FormSubmit.co verification link** delivered to `info.grorock@gmail.com` so live web form submissions forward automatically.
- [ ] Update `SITE_URL` in `astro.config.mjs`, `src/config/site.ts`, and `public/robots.txt` to the final domain.
- [ ] Run `npm run build` and `python scripts/generate_pdfs.py` after any data edits.
