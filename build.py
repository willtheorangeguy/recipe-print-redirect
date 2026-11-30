"""Build browser upload ZIPs with Python 3."""
import json
import shutil
import struct
import zlib
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parent

def icon(size):
    def chunk(kind, data):
        return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data))

    pixels = bytearray()
    for row in range(size):
        pixels.append(0)
        for column in range(size):
            x, y = column / size, row / size
            color = (28, 80, 69)
            if .23 <= x <= .77 and .19 <= y <= .81:
                color = (249, 246, 230)
            if .32 <= x <= .68 and any(top <= y <= top + .042 for top in (.36, .49, .62)):
                color = (28, 80, 69)
            pixels.extend(color)
    header = struct.pack(">IIBBBBB", size, size, 8, 2, 0, 0, 0)
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", header) + chunk(b"IDAT", zlib.compress(pixels)) + chunk(b"IEND", b"")

# Chrome and Edge use the same Chromium manifest and extension APIs.
for browser in ("chrome", "edge", "firefox", "safari"):
    output = ROOT / "dist" / browser
    output.mkdir(parents=True, exist_ok=True)
    for path in (ROOT / "src").iterdir():
        if path.is_file():
            shutil.copyfile(path, output / path.name)
    manifest = json.loads((output / "manifest.json").read_text(encoding="utf-8"))
    if browser == "firefox":
        manifest["browser_specific_settings"] = {"gecko": {
            "id": "recipe-print-redirect@willtheorangeguy.github.io",
            "strict_min_version": "140.0",
            "data_collection_permissions": {"required": ["none"]},
        }}
    (output / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    sizes = (48, 128, 1024) if browser == "safari" else (48, 128)
    for size in sizes:
        (output / f"icon{size}.png").write_bytes(icon(size))
    if browser == "safari":
        manifest["icons"]["1024"] = "icon1024.png"
        (output / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    with ZipFile(output.with_suffix(".zip"), "w") as archive:
        for path in sorted(output.iterdir()):
            archive.writestr(ZipInfo(path.name), path.read_bytes(), compress_type=ZIP_DEFLATED)
