from pathlib import Path
from PIL import Image
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader

ROOT = Path(__file__).resolve().parents[1]
image_path = ROOT / "assets" / "img" / "portfolio-preview.png"
out_path = ROOT / "assets" / "docs" / "portfolio-jaime-rodriguez-gachs.pdf"

image = Image.open(image_path).convert("RGB")
w, h = image.size
# Use image pixel size as PDF points. This preserves the exact vertical design ratio.
c = canvas.Canvas(str(out_path), pagesize=(w, h))
c.drawImage(ImageReader(image), 0, 0, width=w, height=h)
c.showPage()
c.save()
print(out_path)
