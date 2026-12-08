"""Render the cover's spherical Earth. Requires NumPy and Pillow.

python render.py poster first-frame.webp
python render.py frames | ffmpeg -f rawvideo -pixel_format rgb24 -video_size 1024x1024 -framerate 30 -i - -an -c:v libx264 -crf 20 -pix_fmt yuv420p -movflags +faststart rotation.mp4
"""
import argparse
import math
import sys
from pathlib import Path

import numpy as np
from PIL import Image


FPS = 30
SECONDS = 42
SIZE = 1024
MAPS = Path(__file__).parent


def saturate(value):
    return np.clip(value, 0, 1)


def smoothstep(lo, hi, value):
    t = saturate((value - lo) / (hi - lo))
    return t * t * (3 - 2 * t)


class SphericalUV:
    """Inverse orthographic projection onto a tilted, north-up map."""

    def __init__(self, x, y, z, width, height):
        roll = math.radians(17)
        latitude = math.radians(18)
        east = x * math.cos(roll) + y * math.sin(roll)
        up = -x * math.sin(roll) + y * math.cos(roll)
        north = up * math.cos(latitude) + z * math.sin(latitude)
        prime = z * math.cos(latitude) - up * math.sin(latitude)
        longitude = np.arctan2(east, prime) + math.radians(58)
        self.u = ((longitude / (2 * np.pi) + .5) * width - .5).astype(np.float32)
        v = np.clip((.5 - np.arcsin(np.clip(north, -1, 1)) / np.pi) * height - .5, 0, height - 1.001)
        row = np.floor(v).astype(np.int32)
        self.row0 = row * width
        self.row1 = self.row0 + width
        self.fy = (v - row).astype(np.float32)[:, None]
        self.width = width

    def sample(self, texture, turn):
        u = self.u - turn * self.width
        i = np.floor(u).astype(np.int32)
        fx = (u - i).astype(np.float32)[:, None]
        x0 = i % self.width
        x1 = (x0 + 1) % self.width
        a = texture[self.row0 + x0]
        b = texture[self.row1 + x0]
        a += (texture[self.row0 + x1] - a) * fx
        b += (texture[self.row1 + x1] - b) * fx
        return a + (b - a) * self.fy


class Earth:
    def __init__(self):
        # Store day reflectance and city emission together so their geography stays aligned.
        def load(name):
            with Image.open(MAPS / (name + '.webp')) as image:
                return np.asarray(image.convert('RGB'), dtype=np.float32) / 255
        surface = load('surface')
        night = load('night')[:, :, 0]
        h, w = surface.shape[:2]
        city = saturate((night - .09) / .76)
        ocean = smoothstep(.018, .16, surface[:, :, 2] - surface[:, :, 0])
        self.ground = np.dstack((surface, city, ocean)).reshape(-1, 5)
        density = load('clouds')[:, :, 0]
        self.clouds = density.reshape(-1, 1)

        y, x = np.mgrid[:SIZE, :SIZE].astype(np.float32)
        x = (x + .5 - SIZE/2) / (SIZE/2)
        y = (SIZE/2 - y - .5) / (SIZE/2)
        r2 = x*x + y*y
        self.disc = r2 < 1
        x, y, z = x[self.disc], y[self.disc], np.sqrt(1-r2[self.disc])
        self.surface_uv = SphericalUV(x, y, z, w, h)

        # Intersect a second, slightly larger sphere. Its parallax is strongest at the limb.
        altitude = 1.003
        cx, cy = x / altitude, y / altitude
        self.cloud_uv = SphericalUV(cx, cy, np.sqrt(1-cx*cx-cy*cy), w, h)
        light = np.array([.84, .45, .29], dtype=np.float32)
        light /= np.linalg.norm(light)
        sun = x*light[0] + y*light[1] + z*light[2]
        day = np.maximum(0, sun)
        twilight = smoothstep(-.18, .12, sun)
        self.light = (.065 + 1.17*np.sqrt(np.maximum(0, sun+.06))*twilight)[:, None]
        self.night = (1-smoothstep(-.23, .10, sun))
        self.cloud_light = (.045 + 1.11 * np.sqrt(np.maximum(0, (sun+.09)/1.09))*twilight)[:, None]
        # Surface point to the sun-facing cloud shell, for displaced cloud shadows.
        travel = -sun + np.sqrt(sun*sun + altitude*altitude - 1)
        shadow = [(n + travel*l)/altitude for n,l in zip((x,y,z), light)]
        self.shadow_uv = SphericalUV(*shadow, w, h)
        self.shade_strength = smoothstep(0, .26, sun)[:, None] * .36

        half_vector = light + [0, 0, 1]
        half_vector /= np.linalg.norm(half_vector)
        glint = np.maximum(0, x*half_vector[0] + y*half_vector[1] + z*half_vector[2])
        self.glint = (.20 * glint**44 + .20 * glint**170)[:,None]
        grazing = (1-z)**3.4
        self.haze = (grazing * (.06 + .78*smoothstep(-.24, .67, sun)))[:,None]
        self.day_air = (day*.018 + .035*np.exp(-((sun+.02)/.19)**2))[:,None]
        self.frame = np.zeros((SIZE,SIZE,3), dtype=np.uint8)

    def render(self, index):
        phase = index / (FPS * SECONDS)
        # The cloud phase rejoins the surface phase at the loop boundary.
        cloud_turn = phase + .0026 * math.sin(2*math.pi*phase)
        ground = self.surface_uv.sample(self.ground, phase)
        clouds = self.cloud_uv.sample(self.clouds, cloud_turn)
        shadow = self.shadow_uv.sample(self.clouds, cloud_turn)
        cover = saturate(clouds * 1.38)**.82
        water = ground[:, 4:5]
        surface = ground[:, :3] * self.light * (1-self.shade_strength*shadow)
        surface += self.glint * water * np.array([.83,.90,1],np.float32)
        # Add warm emissions on the night side, attenuated by overlying clouds.
        emission = (ground[:,3]**.77 * self.night)[:,None]
        surface += emission * np.array([.96,.72,.40],np.float32)
        lit_clouds = self.cloud_light * np.array([.96,.985,1.],np.float32)
        color = (1-cover)*surface + cover*lit_clouds
        color += self.day_air * np.array([.20,.6,1],np.float32)
        color += (1-color)*self.haze * np.array([.30,.59,1.],np.float32)
        color += self.night[:,None]*np.array([.009,.019,.035],np.float32)
        self.frame[self.disc] = np.uint8(saturate(color) * 255 + .5)
        return self.frame


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('mode', choices=('poster','frames'))
    parser.add_argument('output', nargs='?')
    args = parser.parse_args()
    globe = Earth()
    if args.mode == 'poster':
        if not args.output:
            parser.error('poster requires an output filename')
        Image.fromarray(globe.render(0)).save(args.output, quality=93)
    else:
        for frame_index in range(FPS * SECONDS):
            sys.stdout.buffer.write(globe.render(frame_index).tobytes())
