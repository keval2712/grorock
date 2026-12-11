import base64
import os
import subprocess
import tempfile

ROOT = r"d:\GROROCK"
OUT_DIR = os.path.join(ROOT, "public", "downloads")
os.makedirs(OUT_DIR, exist_ok=True)


import io
from PIL import Image


def b64_img(rel_path: str, as_jpeg: bool = True) -> str:
    full = os.path.join(ROOT, rel_path)
    if not as_jpeg or rel_path.endswith(".png"):
        ext = os.path.splitext(full)[1].lower().lstrip(".")
        mime = "image/png" if ext == "png" else "image/jpeg"
        with open(full, "rb") as f:
            data = base64.b64encode(f.read()).decode("ascii")
        return f"data:{mime};base64,{data}"
    im = Image.open(full).convert("RGB")
    if im.width > 900:
        im = im.resize((900, int(im.height * 900 / im.width)), Image.Resampling.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, format="JPEG", quality=82, optimize=True)
    data = base64.b64encode(buf.getvalue()).decode("ascii")
    return f"data:image/jpeg;base64,{data}"


LOGO = b64_img("public/images/brand/grorock-logo-main.png")
HERO_IMG = b64_img("public/images/products/hero-rockwool-seedlings.webp")
FIBRE_IMG = b64_img("public/images/products/rockwool-fibre-macro.webp")
PLUG_IMG = b64_img("public/images/products/product-starter-plugs.webp")
CUBE_IMG = b64_img("public/images/products/product-starter-cubes.webp")
BLOCK_IMG = b64_img("public/images/products/product-grow-blocks.webp")
SLAB_IMG = b64_img("public/images/products/product-grow-slabs.webp")
CUSTOM_IMG = b64_img("public/images/products/product-custom-cutting.webp")
ROOTS_IMG = b64_img("public/images/systems/rockwool-roots-closeup.webp")
LETTUCE_IMG = b64_img("public/images/crops/crop-lettuce-nft.webp")
STRAW_IMG = b64_img("public/images/crops/crop-strawberry-substrate.webp")
FLORA_IMG = b64_img("public/images/crops/crop-floriculture-greenhouse.webp")

SHARED_CSS = """
@page {
  size: A4 portrait;
  margin: 0;
}
* { box-sizing: border-box; }
body {
  margin: 0;
  padding: 0;
  font-family: 'Segoe UI', Arial, sans-serif;
  color: #374151;
  background: #ffffff;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}
.page {
  width: 210mm;
  height: 297mm;
  padding: 15mm 16mm 16mm;
  position: relative;
  overflow: hidden;
  page-break-after: always;
  background: #ffffff;
}
.page:last-child { page-break-after: auto; }
.page--tint { background: #FAFCF8; }
.hdr {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1.5px solid #EAF2E8;
  padding-bottom: 5mm;
  margin-bottom: 6mm;
}
.hdr img { height: 11mm; width: auto; }
.hdr-tag {
  font-size: 8.5pt;
  font-weight: 700;
  color: #65A30D;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
.ftr {
  position: absolute;
  left: 16mm;
  right: 16mm;
  bottom: 9mm;
  border-top: 1px solid #DDE5DC;
  padding-top: 3mm;
  display: flex;
  justify-content: space-between;
  font-size: 8pt;
  color: #4B5563;
}
.ftr a { color: #14532D; text-decoration: none; font-weight: 600; }
h1 { font-size: 23pt; color: #064E3B; margin: 0 0 4mm; line-height: 1.18; }
h2 { font-size: 16pt; color: #064E3B; margin: 0 0 3.5mm; line-height: 1.22; }
h3 { font-size: 11.5pt; color: #14532D; margin: 4mm 0 2mm; }
p { font-size: 9.8pt; line-height: 1.55; margin: 0 0 3mm; color: #4B5563; }
ul, ol { font-size: 9.5pt; line-height: 1.5; margin: 0 0 3mm; padding-left: 5mm; color: #4B5563; }
li { margin-bottom: 1.2mm; }
.eyebrow {
  font-size: 8.5pt;
  font-weight: 700;
  color: #65A30D;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 1.5mm;
}
.box {
  background: #FAFCF8;
  border: 1px solid #DDE5DC;
  border-left: 3.5px solid #65A30D;
  border-radius: 2mm;
  padding: 3.5mm 4.5mm;
  margin: 3mm 0;
}
.box--pending {
  background: #FFFBEB;
  border-left-color: #D97706;
}
.photo {
  width: 100%;
  border-radius: 2.5mm;
  border: 1px solid #DDE5DC;
  object-fit: cover;
  display: block;
}
.cols2 { display: grid; grid-template-columns: 1fr 1fr; gap: 6mm; align-items: start; }
.cols3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 4.5mm; align-items: start; }
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 8.8pt;
  margin: 2.5mm 0 4mm;
}
th, td {
  border: 1px solid #DDE5DC;
  padding: 2mm 2.5mm;
  text-align: left;
  vertical-align: top;
}
th {
  background: #EAF2E8;
  color: #064E3B;
  font-weight: 700;
}
.pill {
  display: inline-block;
  padding: 0.8mm 2.4mm;
  border-radius: 99px;
  font-size: 7.5pt;
  font-weight: 700;
  background: #EAF2E8;
  color: #14532D;
}
.pill--pending {
  background: #FEF3C7;
  color: #92400E;
}
"""


def page_header(section_label: str) -> str:
    return f"""
    <div class="hdr">
      <img src="{LOGO}" alt="Grorock Horticultural Rockwool" />
      <span class="hdr-tag">{section_label}</span>
    </div>
    """


def page_footer(page_num: int, total: int = 13) -> str:
    return f"""
    <div class="ftr">
      <span>Grorock • Horticultural Rockwool Growing Media • India &amp; Global B2B Supply</span>
      <span><a href="mailto:info.grorock@gmail.com">info.grorock@gmail.com</a> &nbsp;|&nbsp; Page {page_num} of {total}</span>
    </div>
    """


def build_catalogue_html() -> str:
    pages = []

    # PAGE 1 — Cover Page
    pages.append(f"""
    <div class="page page--tint">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10mm;">
        <img src="{LOGO}" alt="Grorock" style="height:22mm; width:auto;" />
        <span class="pill">B2B Product Catalogue</span>
      </div>
      <div style="border-top: 2.5px solid #14532D; padding-top: 8mm; margin-bottom: 6mm;">
        <div class="eyebrow">India-Based Horticultural Growing Media</div>
        <h1 style="font-size: 27pt; margin-bottom: 4mm;">Horticultural Rockwool Growing Media for Modern Agriculture</h1>
        <p style="font-size: 11pt; max-width: 155mm;">
          Starter Plugs • Starter Cubes • Grow Blocks • Grow Slabs • Custom Cutting &amp; Packaging Solutions for Seed Germination, Plant Propagation, Hydroponics &amp; Commercial Greenhouses.
        </p>
      </div>
      <img src="{HERO_IMG}" alt="Grorock horticultural Rockwool cubes and greenhouse seedlings" class="photo" style="height:112mm; margin-bottom:8mm;" />
      <div class="cols3">
        <div class="box" style="margin:0;">
          <strong style="color:#064E3B; font-size:9.5pt;">Product Range</strong>
          <p style="font-size:8.5pt; margin:1mm 0 0;">Starter Plugs, Starter Cubes, Grow Blocks, Grow Slabs &amp; Custom Formats</p>
        </div>
        <div class="box" style="margin:0;">
          <strong style="color:#064E3B; font-size:9.5pt;">Market Focus</strong>
          <p style="font-size:8.5pt; margin:1mm 0 0;">Commercial Growers, Nurseries &amp; B2B Buyers in India and Worldwide</p>
        </div>
        <div class="box" style="margin:0;">
          <strong style="color:#064E3B; font-size:9.5pt;">Direct Contact</strong>
          <p style="font-size:8.5pt; margin:1mm 0 0;"><a href="mailto:info.grorock@gmail.com" style="color:#14532D; font-weight:700;">info.grorock@gmail.com</a></p>
        </div>
      </div>
      {page_footer(1)}
    </div>
    """)

    # PAGE 2 — About Grorock
    pages.append(f"""
    <div class="page">
      {page_header("Page 2 • About Grorock")}
      <div class="eyebrow">Company Profile</div>
      <h2>About Grorock</h2>
      <p>
        Grorock is an India-based horticultural growing-media brand focused on Rockwool solutions for modern soilless cultivation.
      </p>
      <p>
        Our product range is intended to support seed germination, plant propagation, hydroponic cultivation and commercial greenhouse applications.
      </p>
      <p>
        We aim to serve growers, nurseries, agricultural distributors and international businesses with suitable horticultural Rockwool formats and customer-focused supply solutions.
      </p>

      <div class="cols2" style="margin-top:4mm;">
        <div>
          <h3>Core Business Focus</h3>
          <ul>
            <li>Horticultural-grade Rockwool starter plugs and cubes</li>
            <li>Horticultural Rockwool grow blocks and grow slabs</li>
            <li>Custom cutting, sizing, and planting-hole punching</li>
            <li>Protective product packaging and B2B wholesale supply</li>
            <li>Domestic Indian and international export enquiries</li>
          </ul>
          <h3>Target B2B Customer Types</h3>
          <ul>
            <li>Hydroponic Growers &amp; Commercial Greenhouses</li>
            <li>Plant Nurseries, Seed &amp; Propagation Companies</li>
            <li>Vegetable Producers &amp; Floriculture Companies</li>
            <li>Agricultural Distributors, Importers &amp; Project Builders</li>
          </ul>
        </div>
        <div>
          <img src="{FIBRE_IMG}" alt="Horticultural Rockwool mineral fibre texture" class="photo" style="height:68mm; margin-bottom:4mm;" />
          <div class="box">
            <strong style="color:#064E3B; font-size:9pt;">B2B Quality &amp; Supply Approach</strong>
            <p style="font-size:8.3pt; margin:1mm 0 0;">
              Grorock operates as an India-based processor, converter, and supplier of horticultural-grade Rockwool. Batch Technical Data Sheets, custom cutting tolerances, and export logistics are issued directly with commercial quotations.
            </p>
          </div>
        </div>
      </div>
      {page_footer(2)}
    </div>
    """)

    # PAGE 3 — Introduction to Horticultural Rockwool
    pages.append(f"""
    <div class="page">
      {page_header("Page 3 • Horticultural Rockwool")}
      <div class="eyebrow">Substrate Science</div>
      <h2>Introduction to Horticultural Rockwool</h2>
      <p>
        Horticultural Rockwool (mineral stone wool) is an engineered inorganic growing medium manufactured by melting basaltic stone and chalk and spinning the molten material into fine mineral fibres treated for horticultural wettability.
      </p>
      <div class="cols2" style="margin-top:3mm;">
        <div class="box">
          <strong style="color:#064E3B;">Horticultural Grade vs. Construction Wool</strong>
          <p style="margin:1.5mm 0 0; font-size:8.8pt;">
            Construction insulation Rockwool contains hydrophobic oils to repel water inside buildings and must never be used in horticulture. Horticultural-grade Rockwool uses wetting agents so water and nutrient solution spread evenly while maintaining air pores for roots.
          </p>
        </div>
        <div class="box">
          <strong style="color:#064E3B;">Inert &amp; Non-Biodegradable</strong>
          <p style="margin:1.5mm 0 0; font-size:8.8pt;">
            Rockwool supplies zero plant nutrients and is not a fertilizer. Plants receive all nutrients through the fertigation solution. Because mineral wool is not biodegradable, follow local disposal or recycling standards after cropping.
          </p>
        </div>
      </div>

      <h3>Verified Agronomic Characteristics</h3>
      <table>
        <thead>
          <tr><th>Characteristic</th><th>Practical Value for Commercial Growers</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Consistent Dimensions</strong></td><td>Uniform plugs, cubes, blocks, and slabs fit nursery trays, net pots, and gutters cleanly.</td></tr>
          <tr><td><strong>Engineered Fibre Structure</strong></td><td>Supports stable capillary water distribution while preventing media compaction.</td></tr>
          <tr><td><strong>Water Retention &amp; Air-Filled Porosity</strong></td><td>Retains available solution around roots while preserving oxygen pore space after free drainage.</td></tr>
          <tr><td><strong>Inert Root-Zone Control</strong></td><td>Enables rapid EC and pH adjustments through drip or recirculating fertigation.</td></tr>
        </tbody>
      </table>
      <img src="{ROOTS_IMG}" alt="Healthy plant roots in horticultural Rockwool" class="photo" style="height:64mm; margin-top:3mm;" />
      {page_footer(3)}
    </div>
    """)

    # PAGE 4 — Starter Plugs
    pages.append(f"""
    <div class="page">
      {page_header("Page 4 • Starter Plugs")}
      <div class="eyebrow">Product A</div>
      <h2>Rockwool Starter Plugs</h2>
      <p>
        Small horticultural Rockwool growing-media formats for seed sowing, vegetative cutting propagation, and early-stage plant establishment.
      </p>
      <div class="cols2">
        <img src="{PLUG_IMG}" alt="Grorock Starter Plugs" class="photo" style="height:75mm;" />
        <div>
          <h3>Key Applications</h3>
          <ul>
            <li>High-density nursery seed germination</li>
            <li>Commercial vegetable seedlings (tomato, cucumber, capsicum)</li>
            <li>Leafy greens &amp; culinary herb propagation</li>
            <li>Vegetative cutting propagation (floriculture &amp; ornamentals)</li>
            <li>Clean transplant preparation into cubes or grow blocks</li>
          </ul>
          <h3>Format Highlights</h3>
          <ul>
            <li>Individual plugs &amp; multi-cell nursery tray configurations</li>
            <li>Centered seed-sowing dibble holes</li>
            <li>Easy early root-tip inspection before transplanting</li>
          </ul>
        </div>
      </div>
      <h3>Specifications &amp; Dimensions</h3>
      <table>
        <thead><tr><th>Parameter</th><th>Details</th></tr></thead>
        <tbody>
          <tr><td><strong>Product Name / Code</strong></td><td>Grorock Rockwool Starter Plugs (GR-SP Series) — Cylindrical / tapered propagation plugs</td></tr>
          <tr><td><strong>Dimensions</strong></td><td>Tray-matched plug diameters &amp; heights confirmed on quotation</td></tr>
          <tr><td><strong>Dry Density / pH / EC / Water Retention</strong></td><td><span class="pill">Batch TDS on Request</span> Verified batch lab metrics issued upon enquiry</td></tr>
          <tr><td><strong>Packaging &amp; MOQ</strong></td><td>Cartons / multi-cell tray sheets confirmed per order</td></tr>
        </tbody>
      </table>
      {page_footer(4)}
    </div>
    """)

    # PAGE 5 — Starter Cubes
    pages.append(f"""
    <div class="page">
      {page_header("Page 5 • Starter Cubes")}
      <div class="eyebrow">Product B</div>
      <h2>Rockwool Starter Cubes</h2>
      <p>
        Pre-cut horticultural Rockwool cubes designed for seed germination, young plants, and hydroponic propagation in NFT, DWC, and nursery trays.
      </p>
      <div class="cols2">
        <img src="{CUBE_IMG}" alt="Grorock Starter Cubes" class="photo" style="height:75mm;" />
        <div>
          <h3>Key Applications</h3>
          <ul>
            <li>Tomato, cucumber &amp; capsicum nursery germination</li>
            <li>Lettuce, spinach, kale &amp; pak choi in NFT / DWC channels</li>
            <li>Basil, parsley, mint &amp; culinary herbs</li>
            <li>Direct net-pot and vertical tower seating</li>
          </ul>
          <h3>Standard Size Categories</h3>
          <p style="font-size:8.5pt;"><span class="pill">Standard Commercial Formats</span></p>
          <ul>
            <li><strong>25 × 25 mm</strong> — High-density leafy greens &amp; herbs</li>
            <li><strong>36 × 36 mm</strong> — General vegetable &amp; herb propagation</li>
            <li><strong>50 × 50 mm</strong> — Larger seedlings, cuttings &amp; net pots</li>
            <li><strong>Custom sizes</strong> — Available upon enquiry &amp; MOQ</li>
          </ul>
        </div>
      </div>
      <table>
        <thead><tr><th>Parameter</th><th>Details</th></tr></thead>
        <tbody>
          <tr><td><strong>Planting Hole</strong></td><td>Centered top circular planting hole (custom diameters on request)</td></tr>
          <tr><td><strong>Density, pH, EC, Porosity</strong></td><td><span class="pill">Batch TDS on Request</span> Supplied with batch Technical Data Sheet</td></tr>
          <tr><td><strong>Tray / Packaging Format</strong></td><td>Pre-scored cube sheets or separated cubes; carton counts on quotation</td></tr>
        </tbody>
      </table>
      {page_footer(5)}
    </div>
    """)

    # PAGE 6 — Grow Blocks
    pages.append(f"""
    <div class="page">
      {page_header("Page 6 • Grow Blocks")}
      <div class="eyebrow">Product C</div>
      <h2>Rockwool Grow Blocks</h2>
      <p>
        Larger horticultural Rockwool growing blocks for transplanting starter plugs/cubes and supporting the vegetative development of established young greenhouse plants.
      </p>
      <div class="cols2">
        <img src="{BLOCK_IMG}" alt="Grorock Grow Blocks" class="photo" style="height:75mm;" />
        <div>
          <h3>Key Applications</h3>
          <ul>
            <li>Greenhouse tomato &amp; cherry tomato raising</li>
            <li>Cucumber, capsicum &amp; eggplant propagation</li>
            <li>Dutch bucket and ebb-and-flow bench cultivation</li>
            <li>Commercial nursery young-plant dispatch</li>
          </ul>
          <h3>Standard Block Sizes</h3>
          <p style="font-size:8.5pt;"><span class="pill">Standard Commercial Formats</span></p>
          <ul>
            <li><strong>75 × 75 mm</strong> — Cucumber, herbs &amp; shorter nursery cycles</li>
            <li><strong>100 × 100 mm</strong> — Commercial tomato, capsicum &amp; eggplant</li>
            <li><strong>150 × 150 mm</strong> — Extended nursery holding &amp; Dutch buckets</li>
          </ul>
        </div>
      </div>
      <table>
        <thead><tr><th>Parameter</th><th>Details</th></tr></thead>
        <tbody>
          <tr><td><strong>Wrapping &amp; Recess Hole</strong></td><td>Side-wrapped or unwrapped options; recessed top hole sized for starter plug/cube insertion</td></tr>
          <tr><td><strong>Density, Wet Strength &amp; Water Data</strong></td><td><span class="pill">Batch TDS on Request</span> Verified batch Technical Data Sheet supplied on enquiry</td></tr>
        </tbody>
      </table>
      {page_footer(6)}
    </div>
    """)

    # PAGE 7 — Grow Slabs
    pages.append(f"""
    <div class="page">
      {page_header("Page 7 • Grow Slabs")}
      <div class="eyebrow">Product D</div>
      <h2>Rockwool Grow Slabs</h2>
      <p>
        Horticultural Rockwool slabs engineered for commercial soilless greenhouse cultivation and precision drip irrigation systems.
      </p>
      <div class="cols2">
        <img src="{SLAB_IMG}" alt="Grorock Grow Slabs" class="photo" style="height:75mm;" />
        <div>
          <h3>Key Applications</h3>
          <ul>
            <li>Commercial greenhouse tomato &amp; cucumber rows</li>
            <li>Sweet pepper / capsicum &amp; eggplant cultivation</li>
            <li>Elevated tabletop strawberry production</li>
            <li>Greenhouse melon &amp; cut-flower (rose, gerbera) cultivation</li>
          </ul>
          <h3>Standard Slab Dimensions</h3>
          <p style="font-size:8.5pt;"><span class="pill">Standard Commercial Formats</span></p>
          <ul>
            <li><strong>Length:</strong> 1000 mm</li>
            <li><strong>Width:</strong> 150 mm or 200 mm</li>
            <li><strong>Height:</strong> 75 mm (custom sizes available on enquiry)</li>
          </ul>
        </div>
      </div>
      <table>
        <thead><tr><th>Feature</th><th>Details</th></tr></thead>
        <tbody>
          <tr><td><strong>Sleeve Configuration</strong></td><td>White UV-stabilized polyethylene wrapped or unwrapped options</td></tr>
          <tr><td><strong>Drainage &amp; Planting Holes</strong></td><td>Supports precision drip irrigation and bottom drainage slit placement; pre-cut holes on request</td></tr>
          <tr><td><strong>Physical &amp; Hydraulic Specs</strong></td><td><span class="pill">Batch TDS on Request</span> Density, retention &amp; porosity issued per batch sheet</td></tr>
        </tbody>
      </table>
      {page_footer(7)}
    </div>
    """)

    # PAGE 8 — Crop Applications
    pages.append(f"""
    <div class="page">
      {page_header("Page 8 • Crop Applications")}
      <div class="eyebrow">Crop Directory Summary</div>
      <h2>Crop Applications &amp; Format Matching</h2>
      <p>
        Not every crop uses every Rockwool format. Selecting the right plug, cube, block, or slab avoids unnecessary cost and prevents root-zone stress.
      </p>
      <table>
        <thead>
          <tr><th>Crop Group</th><th>Example Crops</th><th>Suitable Rockwool Format</th><th>Classification</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Fruiting Vegetables</strong></td><td>Tomato, Cherry Tomato, Cucumber, Sweet Pepper, Capsicum, Eggplant</td><td>Starter Plugs/Cubes → Grow Blocks → Grow Slabs or Dutch Buckets</td><td>Established Commercial</td></tr>
          <tr><td><strong>Leafy Vegetables</strong></td><td>Lettuce, Spinach, Kale, Pak Choi, Swiss Chard, Mustard Greens, Celery</td><td>Starter Plugs &amp; Starter Cubes (25–36 mm) — NOT Slabs</td><td>Established / Research</td></tr>
          <tr><td><strong>Culinary Herbs</strong></td><td>Basil, Parsley, Mint, Chives, Coriander, Oregano, Thyme</td><td>Starter Plugs &amp; Starter Cubes (25–50 mm)</td><td>Established / Research</td></tr>
          <tr><td><strong>Fruit &amp; Berries</strong></td><td>Strawberry, Melon, Cantaloupe, Watermelon (nursery/trials)</td><td>Starter Plugs → Grow Slabs (Strawberry/Melon)</td><td>Established / Research</td></tr>
          <tr><td><strong>Floriculture</strong></td><td>Rose, Gerbera, Anthurium, Orchid (coarse), Hydrangea (cuttings)</td><td>Plugs/Cubes → Blocks → Slabs (Rose/Gerbera)</td><td>Established / Research</td></tr>
          <tr><td><strong>Nursery &amp; Propagation</strong></td><td>Vegetable &amp; Flower Seedlings, Ornamentals, Cuttings</td><td>Starter Plugs, Cubes &amp; Nursery Blocks</td><td>Established Commercial</td></tr>
        </tbody>
      </table>
      <div class="cols2" style="margin-top:3mm;">
        <img src="{LETTUCE_IMG}" alt="Hydroponic lettuce in Rockwool starter cube" class="photo" style="height:56mm;" />
        <img src="{FLORA_IMG}" alt="Greenhouse roses and gerberas on Rockwool slabs" class="photo" style="height:56mm;" />
      </div>
      {page_footer(8)}
    </div>
    """)

    # PAGE 9 — Hydroponic Systems
    pages.append(f"""
    <div class="page">
      {page_header("Page 9 • Hydroponic Systems")}
      <div class="eyebrow">System Compatibility</div>
      <h2>Hydroponic Systems Overview</h2>
      <p>
        Different hydroponic architectures require distinct Rockwool geometries to keep roots oxygenated and channels free-flowing.
      </p>
      <table>
        <thead>
          <tr><th>System</th><th>Suitable Rockwool Format</th><th>Key Operational Consideration</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>NFT (Nutrient Film Technique)</strong></td><td>Starter Plugs, 25–36 mm Cubes</td><td>Keep only cube base touching flowing film; avoid large blocks.</td></tr>
          <tr><td><strong>DWC (Deep Water Culture)</strong></td><td>Starter Plugs, 25–50 mm Cubes</td><td>Maintain 10–20 mm air gap beneath net pot once roots enter tank.</td></tr>
          <tr><td><strong>Drip Irrigation / Greenhouse Slabs</strong></td><td>Plugs/Cubes → Grow Blocks → Slabs</td><td>Use pulse drip schedules and cut bottom drainage slits cleanly.</td></tr>
          <tr><td><strong>Dutch Bucket Systems</strong></td><td>Grow Blocks (100–150 mm)</td><td>Seat block cleanly on bucket aggregate directly under drip stake.</td></tr>
          <tr><td><strong>Ebb &amp; Flow (Flood &amp; Drain)</strong></td><td>Plugs, Cubes, 75–100 mm Blocks</td><td>Flood only 10–25% of cube/block height; drain fully between cycles.</td></tr>
          <tr><td><strong>Vertical Farming</strong></td><td>Plugs, 25–36 mm Cubes, Custom Strips</td><td>Uniform sizing ensures smooth rack/tower seating and LED canopy flow.</td></tr>
          <tr><td><strong>Nursery Propagation</strong></td><td>Plug Trays, Starter Cubes, Blocks</td><td>Use fine misting or sub-irrigation booms for synchronized germination.</td></tr>
        </tbody>
      </table>
      <img src="{STRAW_IMG}" alt="Elevated gutter strawberry production on Rockwool slabs" class="photo" style="height:58mm; margin-top:3mm;" />
      {page_footer(9)}
    </div>
    """)

    # PAGE 10 — How to Use Rockwool
    pages.append(f"""
    <div class="page">
      {page_header("Page 10 • How to Use Rockwool")}
      <div class="eyebrow">Step-by-Step Operational Guide</div>
      <h2>How to Use Horticultural Rockwool</h2>
      <div class="box">
        <strong style="color:#064E3B;">Important: Rockwool Is Not a Fertilizer</strong>
        <p style="margin:1mm 0 0; font-size:8.8pt;">
          Rockwool provides physical root support and moisture/air balance, not plant nutrition. Supply 100% of essential nutrients through a calibrated hydroponic nutrient solution.
        </p>
      </div>
      <ol style="font-size:9pt; line-height:1.48;">
        <li><strong>Select Grade &amp; Format:</strong> Confirm horticultural-grade Rockwool sized to crop stage.</li>
        <li><strong>Check pH &amp; EC Instructions:</strong> Review supplier conditioning recommendations before wetting.</li>
        <li><strong>Condition Media:</strong> Soak gently in conditioning water/dilute solution; never squeeze wet cubes.</li>
        <li><strong>Sow Seeds / Insert Cuttings:</strong> Place cleanly into centered dibble holes.</li>
        <li><strong>Maintain Moisture &amp; Climate:</strong> Keep humid during germination without waterlogging.</li>
        <li><strong>Monitor Early Roots:</strong> Transition to dilute feed once cotyledons open and white roots emerge.</li>
        <li><strong>Transplant to Grow Blocks (If Applicable):</strong> Seat rooted starter into pre-conditioned block cavity.</li>
        <li><strong>Transfer to Final System:</strong> Move cubes to NFT/DWC or rooted blocks onto drainage-slotted slabs.</li>
        <li><strong>Manage Nutrient Solution &amp; Irrigation:</strong> Run frequent pulse cycles calibrated to sunlight and crop load.</li>
        <li><strong>Monitor Drainage &amp; EC/pH:</strong> Track feed vs. leachate EC/pH and verify open drainage slits.</li>
      </ol>
      <div class="box" style="margin-top:3mm;">
        <strong style="color:#064E3B;">Handling &amp; PPE Guidance</strong>
        <p style="margin:1mm 0 0; font-size:8.6pt;">
          Wear protective gloves, long sleeves, safety glasses, and a dust mask (FFP2/N95) when unpacking dry cartons, cutting slabs, or trimming drainage slits. Wash hands after handling and avoid rubbing eyes.
        </p>
      </div>
      {page_footer(10)}
    </div>
    """)

    # PAGE 11 — Technical Specifications
    pages.append(f"""
    <div class="page">
      {page_header("Page 11 • Technical Specifications")}
      <div class="eyebrow">Quality &amp; Data Sheet Framework</div>
      <h2>Technical Specifications Summary</h2>
      <div class="box">
        <strong style="color:#064E3B;">Batch-Verified Documentation:</strong> To maintain accuracy across standard and custom grades, Grorock issues verified dry density, pH, EC, water retention, air-filled porosity, and carton counts on the batch Technical Data Sheet accompanying your quotation.
      </div>
      <table>
        <thead>
          <tr><th style="width:34%;">Technical Parameter</th><th>Documentation &amp; Supply Details</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Product Codes</strong></td><td>GR-SP (Plugs), GR-SC (Cubes), GR-GB (Blocks), GR-GS (Slabs), GR-CS (Custom)</td></tr>
          <tr><td><strong>Dry Density (kg/m³) &amp; Dry Weight</strong></td><td><span class="pill">Batch TDS on Request</span> Specified per product grade</td></tr>
          <tr><td><strong>Initial pH &amp; EC</strong></td><td><span class="pill">Batch TDS on Request</span> With pre-planting conditioning instructions</td></tr>
          <tr><td><strong>Water Absorption &amp; Retention</strong></td><td><span class="pill">Batch TDS on Request</span> % volumetric retention on grade sheet</td></tr>
          <tr><td><strong>Air-Filled Porosity &amp; Drainage</strong></td><td><span class="pill">Batch TDS on Request</span> Open-pore air space after free drainage</td></tr>
          <tr><td><strong>Fibre Structure &amp; Binder</strong></td><td>Horticultural spun mineral stone wool with hydrophilic wetting-agent formulation</td></tr>
          <tr><td><strong>Wet Strength &amp; Recovery</strong></td><td>Maintains dimensional stability across nursery and greenhouse irrigation cycles</td></tr>
          <tr><td><strong>Planting Holes &amp; Packing</strong></td><td>Standard or custom hole sizing; carton and pallet counts confirmed on quotation</td></tr>
          <tr><td><strong>Storage Guidance</strong></td><td>Store dry, flat, covered, and protected from moisture and direct UV prior to use</td></tr>
        </tbody>
      </table>
      {page_footer(11)}
    </div>
    """)

    # PAGE 12 — Custom Processing and Packaging
    pages.append(f"""
    <div class="page">
      {page_header("Page 12 • Custom Processing & Packaging")}
      <div class="eyebrow">Product E • Value-Added Services</div>
      <h2>Custom Processing &amp; B2B Packaging</h2>
      <p>
        Grorock evaluates custom Rockwool conversion requests for commercial greenhouse projects, nurseries, agricultural distributors, and OEM/private-label partners—subject to technical feasibility and minimum order quantity (MOQ).
      </p>
      <div class="cols2">
        <img src="{CUSTOM_IMG}" alt="Custom cut horticultural Rockwool formats" class="photo" style="height:75mm;" />
        <div>
          <h3>Capabilities Evaluated Upon Enquiry</h3>
          <ul>
            <li>Custom cube cutting (proprietary tray or net-pot sizes)</li>
            <li>Custom block cutting &amp; dimensional tolerances</li>
            <li>Sheet cutting &amp; pre-scoring layouts</li>
            <li>Custom planting-hole diameter and multi-hole punching</li>
            <li>Custom carton packing &amp; palletization</li>
            <li>OEM supply &amp; private-label packaging discussions (MOQ applies)</li>
          </ul>
        </div>
      </div>
      <h3>Information Needed for Custom Quotations</h3>
      <table>
        <thead><tr><th>Specification Item</th><th>Details to Share with Grorock</th></tr></thead>
        <tbody>
          <tr><td><strong>Format &amp; Dimensions</strong></td><td>Length × Width × Height (mm), hole diameter/depth (mm), wrapped vs. unwrapped</td></tr>
          <tr><td><strong>Order Volume &amp; Frequency</strong></td><td>Trial/sample volume, recurring monthly/seasonal volume, or container quantity</td></tr>
          <tr><td><strong>Packaging &amp; Destination</strong></td><td>Carton/pallet preference, private-label needs, destination city/country/port</td></tr>
        </tbody>
      </table>
      {page_footer(12)}
    </div>
    """)

    # PAGE 13 — Contact and Global B2B Enquiries
    pages.append(f"""
    <div class="page page--tint">
      {page_header("Page 13 • Contact & Enquiries")}
      <div class="eyebrow">India &amp; Global B2B Enquiries</div>
      <h2>Growing Together Across Global Markets</h2>
      <p>
        Grorock is an India-based horticultural Rockwool brand serving Indian growers, nurseries, and distributors, and welcoming international B2B enquiries worldwide.
      </p>
      <div class="cols2" style="margin-top:4mm;">
        <div class="box" style="margin:0;">
          <h3 style="margin-top:0;">Official Contact Details</h3>
          <p><strong>Brand:</strong> Grorock (Horticultural Rockwool)</p>
          <p><strong>Country:</strong> India</p>
          <p><strong>Business Email:</strong> <a href="mailto:info.grorock@gmail.com" style="color:#14532D; font-weight:700;">info.grorock@gmail.com</a></p>
          <p><strong>Website:</strong> www.grorock.com</p>
          <p style="margin-bottom:0;"><strong>Market Scope:</strong> India &amp; Worldwide B2B Wholesale / Export Enquiries</p>
        </div>
        <div class="box" style="margin:0;">
          <h3 style="margin-top:0;">How to Request a Quote or Samples</h3>
          <ol style="margin-bottom:0;">
            <li>Email <a href="mailto:info.grorock@gmail.com">info.grorock@gmail.com</a> or visit our Request a Quote page.</li>
            <li>Specify product format (plug, cube, block, slab, or custom), dimensions, and target crop.</li>
            <li>Share estimated quantity, packaging preference, and destination country/port.</li>
            <li>Receive SKU confirmation, MOQ, pricing, and lead-time details directly from our team.</li>
          </ol>
        </div>
      </div>
      <div style="margin-top:12mm; padding:6mm; background:#EAF2E8; border-radius:3mm; text-align:center;">
        <img src="{LOGO}" alt="Grorock" style="height:16mm; margin:0 auto 3mm;" />
        <p style="font-size:10.5pt; font-weight:700; color:#064E3B; margin-bottom:1.5mm;">
          Thank you for reviewing the Grorock Product Catalogue.
        </p>
        <p style="font-size:9.5pt; margin-bottom:0;">
          For wholesale quotations, technical data updates, and sample requests: <a href="mailto:info.grorock@gmail.com" style="color:#14532D; font-weight:700;">info.grorock@gmail.com</a>
        </p>
      </div>
      {page_footer(13)}
    </div>
    """)

    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Grorock Horticultural Rockwool Product Catalogue</title>
<style>{SHARED_CSS}</style>
</head>
<body>
{''.join(pages)}
</body>
</html>
"""


def build_tds_html() -> str:
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Grorock Technical Data Sheet</title>
<style>{SHARED_CSS}</style>
</head>
<body>
<div class="page">
  {page_header("Technical Data Sheet")}
  <div class="eyebrow">Grorock Quality Documentation</div>
  <h1>Technical Data Sheet — Horticultural Rockwool</h1>
  <div class="box">
    <strong>Batch Documentation Notice:</strong> Verified batch values for dry density, weight, pH, EC, water retention, air-filled porosity, and packaging quantities are issued per active production batch upon enquiry at <a href="mailto:info.grorock@gmail.com">info.grorock@gmail.com</a>.
  </div>
  <table>
    <thead>
      <tr>
        <th style="width:28%;">Parameter</th>
        <th>Starter Plugs (GR-SP)</th>
        <th>Starter Cubes (GR-SC)</th>
        <th>Grow Blocks (GR-GB)</th>
        <th>Grow Slabs (GR-GS)</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>Material</strong></td><td colspan="4">Horticultural-grade spun mineral stone wool (hydrophilic) — NOT construction insulation</td></tr>
      <tr><td><strong>Standard Dimensions</strong></td><td>Tray-matched plugs</td><td>25×25, 36×36, 50×50 mm</td><td>75×75, 100×100, 150×150 mm</td><td>1000×150/200×75 mm</td></tr>
      <tr><td><strong>Dry Density (kg/m³)</strong></td><td>Batch TDS on Request</td><td>Batch TDS on Request</td><td>Batch TDS on Request</td><td>Batch TDS on Request</td></tr>
      <tr><td><strong>Dry Weight</strong></td><td>Batch TDS on Request</td><td>Batch TDS on Request</td><td>Batch TDS on Request</td><td>Batch TDS on Request</td></tr>
      <tr><td><strong>Initial pH &amp; EC</strong></td><td>Batch TDS on Request</td><td>Batch TDS on Request</td><td>Batch TDS on Request</td><td>Batch TDS on Request</td></tr>
      <tr><td><strong>Water Absorption &amp; Retention</strong></td><td>Batch TDS on Request</td><td>Batch TDS on Request</td><td>Batch TDS on Request</td><td>Batch TDS on Request</td></tr>
      <tr><td><strong>Air-Filled Porosity &amp; Drainage</strong></td><td>Batch TDS on Request</td><td>Batch TDS on Request</td><td>Batch TDS on Request</td><td>Batch TDS on Request</td></tr>
      <tr><td><strong>Binder / Wetting Agent</strong></td><td>Horticultural Grade</td><td>Horticultural Grade</td><td>Horticultural Grade</td><td>Horticultural Grade</td></tr>
      <tr><td><strong>Wet Strength &amp; Stability</strong></td><td>Batch TDS on Request</td><td>Batch TDS on Request</td><td>Batch TDS on Request</td><td>Batch TDS on Request</td></tr>
      <tr><td><strong>Compression &amp; Recovery</strong></td><td>Batch TDS on Request</td><td>Batch TDS on Request</td><td>Batch TDS on Request</td><td>Batch TDS on Request</td></tr>
      <tr><td><strong>Planting Hole Details</strong></td><td>Centered seed dibble</td><td>Centered circular hole</td><td>Recess for plug / cube</td><td>Custom holes / slits</td></tr>
      <tr><td><strong>Packaging Quantity &amp; MOQ</strong></td><td>Confirmed on Quote</td><td>Confirmed on Quote</td><td>Confirmed on Quote</td><td>Confirmed on Quote</td></tr>
      <tr><td><strong>Storage Information</strong></td><td colspan="4">Store dry, covered, off the floor, and away from direct rain or UV before conditioning.</td></tr>
    </tbody>
  </table>
  <div class="box">
    <strong>Handling &amp; Conditioning Reminder:</strong> Always follow batch conditioning guidance prior to sowing/planting. Rockwool is not fertilizer; supply complete nutrients via nutrient solution. Wear gloves, sleeves, safety glasses, and dust mask during dry cutting/unpacking.
  </div>
  <div class="ftr">
    <span>Grorock • Horticultural Rockwool • India</span>
    <span>Enquiries: <a href="mailto:info.grorock@gmail.com">info.grorock@gmail.com</a> &nbsp;|&nbsp; Page 1 of 1</span>
  </div>
</div>
</body>
</html>
"""


def render_pdf(html_content: str, out_pdf_path: str):
    browser = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
    if not os.path.exists(browser):
        browser = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
    with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False, encoding="utf-8") as tf:
        tf.write(html_content)
        tmp_html = tf.name
    try:
        file_url = "file:///" + tmp_html.replace("\\", "/")
        cmd = [
            browser,
            "--headless=new",
            "--disable-gpu",
            "--no-sandbox",
            "--no-pdf-header-footer",
            f"--print-to-pdf={out_pdf_path}",
            file_url,
        ]
        res = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
        if res.returncode != 0:
            raise RuntimeError(f"Browser PDF failed: {res.stderr}")
    finally:
        if os.path.exists(tmp_html):
            os.remove(tmp_html)


if __name__ == "__main__":
    cat_pdf = os.path.join(OUT_DIR, "grorock-product-catalogue.pdf")
    tds_pdf = os.path.join(OUT_DIR, "grorock-technical-data-sheet.pdf")
    render_pdf(build_catalogue_html(), cat_pdf)
    render_pdf(build_tds_html(), tds_pdf)
    print("Catalogue PDF:", cat_pdf, os.path.getsize(cat_pdf) // 1024, "KB")
    print("TDS PDF:", tds_pdf, os.path.getsize(tds_pdf) // 1024, "KB")
