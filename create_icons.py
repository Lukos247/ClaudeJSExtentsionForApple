#!/usr/bin/env python3
"""
Simple PNG icon generator without PIL dependency
Creates basic solid color PNG icons for the browser extension
"""

import struct
import zlib

def create_png(width, height, color_r, color_g, color_b):
    """
    Create a simple PNG image with solid color
    """
    # PNG signature
    png_signature = b'\x89PNG\r\n\x1a\n'

    # Create IHDR chunk (Image Header)
    ihdr_data = struct.pack('>IIBBBBB', width, height, 8, 2, 0, 0, 0)
    ihdr_chunk = create_chunk(b'IHDR', ihdr_data)

    # Create image data (RGB format)
    raw_data = bytearray()
    for y in range(height):
        raw_data.append(0)  # Filter type (0 = None)
        for x in range(width):
            raw_data.extend([color_r, color_g, color_b])

    # Compress image data
    compressed_data = zlib.compress(raw_data, 9)
    idat_chunk = create_chunk(b'IDAT', compressed_data)

    # Create IEND chunk (End of image)
    iend_chunk = create_chunk(b'IEND', b'')

    # Combine all parts
    png_data = png_signature + ihdr_chunk + idat_chunk + iend_chunk
    return png_data

def create_chunk(chunk_type, data):
    """
    Create a PNG chunk with CRC
    """
    length = struct.pack('>I', len(data))
    crc = zlib.crc32(chunk_type + data) & 0xffffffff
    crc_bytes = struct.pack('>I', crc)
    return length + chunk_type + data + crc_bytes

def create_icon_with_design(width, height):
    """
    Create icon with Apple blue background and white elements
    """
    # PNG signature
    png_signature = b'\x89PNG\r\n\x1a\n'

    # Create IHDR chunk
    ihdr_data = struct.pack('>IIBBBBB', width, height, 8, 2, 0, 0, 0)
    ihdr_chunk = create_chunk(b'IHDR', ihdr_data)

    # Apple blue color
    bg_r, bg_g, bg_b = 0, 122, 255  # #007AFF
    white_r, white_g, white_b = 255, 255, 255

    # Create image data with simple design
    raw_data = bytearray()
    center_x, center_y = width // 2, height // 2
    circle_radius = width // 3

    for y in range(height):
        raw_data.append(0)  # Filter type
        for x in range(width):
            # Calculate distance from center
            dx = x - center_x
            dy = y - center_y
            distance = (dx * dx + dy * dy) ** 0.5

            # Draw a simple circle in the center
            if distance < circle_radius:
                raw_data.extend([white_r, white_g, white_b])
            else:
                raw_data.extend([bg_r, bg_g, bg_b])

    # Compress and create IDAT chunk
    compressed_data = zlib.compress(raw_data, 9)
    idat_chunk = create_chunk(b'IDAT', compressed_data)

    # Create IEND chunk
    iend_chunk = create_chunk(b'IEND', b'')

    # Combine all parts
    return png_signature + ihdr_chunk + idat_chunk + iend_chunk

# Create icons
print("Creating extension icons...")

# Icon 16x16
with open('icon16.png', 'wb') as f:
    f.write(create_icon_with_design(16, 16))
print("✓ Created icon16.png")

# Icon 48x48
with open('icon48.png', 'wb') as f:
    f.write(create_icon_with_design(48, 48))
print("✓ Created icon48.png")

# Icon 128x128
with open('icon128.png', 'wb') as f:
    f.write(create_icon_with_design(128, 128))
print("✓ Created icon128.png")

print("\nAll icons created successfully!")
print("The extension should now load without errors.")
