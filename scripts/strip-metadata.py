#!/usr/bin/env python3
"""Remove metadata (location, camera, dates, author, software) from the site's images, videos and PDFs.

  python3 scripts/strip-metadata.py            clean every tracked file
  python3 scripts/strip-metadata.py FILE...    clean only these files
  python3 scripts/strip-metadata.py --check    change nothing, list files that need cleaning (exit 1 if any)

Lossless: pictures are not re-encoded. The color profile and the rotation tag stay, because they change how a photo looks.
Videos need ffmpeg, PDFs need pikepdf (pip install pikepdf).
"""
import io
import os
import re
import subprocess
import sys
import tempfile


def exif_orientation(tiff):
    order = "little" if tiff[:2] == b"II" else "big"
    num = lambda at, size: int.from_bytes(tiff[at:at + size], order)
    ifd = num(4, 4)
    for i in range(num(ifd, 2)):
        entry = ifd + 2 + i * 12
        if num(entry, 2) == 0x0112:
            return num(entry + 8, 2)
    return 1


def clean_jpeg(data):
    head, kept, orientation, i = b"", [], 1, 2
    while data[i + 1] != 0xDA:  # start of the picture data
        marker, size = data[i + 1], int.from_bytes(data[i + 2:i + 4], "big") + 2
        segment = data[i:i + size]
        if marker == 0xE0:
            if segment[4:9] == b"JFIF\0":
                head = segment
        elif marker == 0xE1 and segment[4:10] == b"Exif\0\0":
            orientation = exif_orientation(segment[10:])
        elif marker == 0xE2:
            if segment[4:15] == b"ICC_PROFILE":
                kept.append(segment)
        elif marker == 0xEE or not (0xE0 <= marker <= 0xEF or marker == 0xFE):
            kept.append(segment)
        i += size
    # End of the picture: skip escaped bytes, restart markers and, in progressive files, further scans.
    end = i
    while True:
        end = data.index(b"\xff", end)
        marker = data[end + 1]
        if marker == 0xD9:
            break
        if marker in (0x00, 0xFF) or 0xD0 <= marker <= 0xD7:
            end += 1 if marker == 0xFF else 2
        else:
            end += int.from_bytes(data[end + 2:end + 4], "big") + 2
    rotation = b""
    if 2 <= orientation <= 8:
        body = b"Exif\0\0MM\0*\0\0\0\x08\0\x01\x01\x12\0\x03\0\0\0\x01\0" + bytes([orientation]) + b"\0" * 6
        rotation = b"\xff\xe1" + (len(body) + 2).to_bytes(2, "big") + body
    return data[:2] + head + rotation + b"".join(kept) + data[i:end + 2]


def clean_png(data):
    out, i = data[:8], 8
    while i < len(data):
        size, kind = int.from_bytes(data[i:i + 4], "big") + 12, data[i + 4:i + 8]
        if kind not in (b"tEXt", b"zTXt", b"iTXt", b"eXIf", b"tIME"):
            out += data[i:i + size]
        i += size
        if kind == b"IEND":
            break
    return out


def clean_gif(data):
    table = lambda flags: 3 * 2 ** ((flags & 7) + 1) if flags & 0x80 else 0

    def after_blocks(at):
        while data[at]:
            at += data[at] + 1
        return at + 1

    i = 13 + table(data[10])
    out = [data[:i]]
    while data[i] != 0x3B:
        if data[i] == 0x2C:
            end, keep = after_blocks(i + 11 + table(data[i + 9])), True
        else:
            end = after_blocks(i + 2)
            keep = data[i + 1] in (0xF9, 0x01) or (data[i + 1] == 0xFF and data[i + 3:i + 14] in (b"NETSCAPE2.0", b"ANIMEXTS1.0"))
        if keep:
            out.append(data[i:end])
        i = end
    return b"".join(out) + b";"


def clean_webp(data):
    out, i = b"", 12
    while i + 8 <= len(data):
        kind, size = data[i:i + 4], int.from_bytes(data[i + 4:i + 8], "little")
        end = i + 8 + size + (size & 1)
        chunk = data[i:end]
        if kind == b"VP8X":
            chunk = chunk[:8] + bytes([chunk[8] & ~0x0C]) + chunk[9:]  # clear the "has EXIF" and "has XMP" flags
        if kind in (b"VP8X", b"ICCP", b"ANIM", b"ANMF", b"ALPH", b"VP8 ", b"VP8L"):
            out += chunk
        i = end
    return b"RIFF" + (len(out) + 4).to_bytes(4, "little") + b"WEBP" + out


def clean_video(data, ext):
    with tempfile.TemporaryDirectory() as tmp:
        src, dst = os.path.join(tmp, "in" + ext), os.path.join(tmp, "out" + ext)
        with open(src, "wb") as f:
            f.write(data)
        subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-map", "0:v", "-map", "0:a?", "-c", "copy", "-map_metadata", "-1",
                        "-map_chapters", "-1", "-fflags", "+bitexact", "-movflags", "+faststart", dst], check=True)
        with open(dst, "rb") as f:
            return f.read()


def clean_pdf(data):
    import pikepdf
    with pikepdf.open(io.BytesIO(data)) as pdf:
        if "/Info" not in pdf.trailer and "/Metadata" not in pdf.Root:
            return data
        if "/Info" in pdf.trailer:
            del pdf.trailer["/Info"]
        if "/Metadata" in pdf.Root:
            del pdf.Root["/Metadata"]
        out = io.BytesIO()
        pdf.save(out, deterministic_id=True)
        return out.getvalue()


def clean(path, data):
    ext = os.path.splitext(path)[1].lower()
    if data[:2] == b"\xff\xd8":
        return clean_jpeg(data)
    if data[:8] == b"\x89PNG\r\n\x1a\n":
        return clean_png(data)
    if data[:4] == b"GIF8":
        return clean_gif(data)
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return clean_webp(data)
    if ext in (".mp4", ".mov", ".m4v"):
        return clean_video(data, ext)
    if data[:5] == b"%PDF-":
        return clean_pdf(data)
    if ext in (".heic", ".heif", ".avif", ".tif", ".tiff", ".webm"):
        sys.exit(f"{path}: this type can't be cleaned here. Convert it to JPG, PNG or MP4 first.")
    return data


def main():
    args = sys.argv[1:]
    check = "--check" in args
    files = [a for a in args if a != "--check"]
    if not files:
        files = subprocess.run(["git", "ls-files", "-z"], capture_output=True, text=True, check=True).stdout.split("\0")
    types = re.compile(r"\.(jpe?g|png|gif|mp4|mov|m4v|webm|pdf|webp|heic|heif|avif|tiff?)$", re.I)
    dirty = 0
    for path in filter(types.search, files):
        with open(path, "rb") as f:
            data = f.read()
        new = clean(path, data)
        if new == data:
            continue
        dirty += 1
        print(("needs cleaning: " if check else "cleaned: ") + path)
        if not check:
            with open(path, "wb") as f:
                f.write(new)
    print(f"{dirty} file(s) {'need cleaning' if check else 'cleaned'}")
    return 1 if check and dirty else 0


if __name__ == "__main__":
    sys.exit(main())
