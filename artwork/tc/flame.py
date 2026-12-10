"""Render a seamless, transparent metal-flame loop and its still for the TC deck.

The projected surface is the union of swept, elliptic flame lobes. All motion
and lighting use whole harmonics of the loop period. Requires NumPy and Pillow.

    python flame.py --still --size 960
    python flame.py --rgb /tmp/tc-flame.rgb
    ffmpeg -f rawvideo -pixel_format rgb24 -video_size 704x763 -framerate 24 \
        -i /tmp/tc-flame.rgb -vf pad=704:764:0:0:color=0x2D082B -an \
        -c:v libx264 -pix_fmt yuv420p -crf 19 -movflags +faststart flame.mp4

The final MP4 can also be encoded from those RGB frames using AVFoundation.
Place it alongside the .webp files under public/assets/tc/.
"""
import argparse
from pathlib import Path

import numpy as np
from PIL import Image

TAU = 2 * np.pi
ROOT = Path(__file__).resolve().parents[2]
ASSETS = ROOT / 'public/assets/tc'

# A lobe is described by cross sections (height, center X, radius X).
LOBES = [
    # Tall core: the tip turns back above the shoulder.
    ([(0.,-.025,.015),(.06,-.020,.200),(.17,-.025,.280),(.31,-.025,.265),
      (.46,-.030,.225),(.61,-.005,.160),(.72,.065,.109),(.82,.112,.072),
      (.91,.125,.039),(1.,.112,.014),(1.075,.074,.001)], .235, -.062, .1),
    # Trailing folds, each with an independent bent tip.
    ([(.011,-.018,.013),(.075,-.112,.165),(.20,-.159,.194),(.34,-.195,.157),
      (.47,-.220,.108),(.58,-.235,.070),(.67,-.275,.035),(.755,-.333,.001)], .157, -.060, 1.7),
    ([(.014,.025,.008),(.07,.063,.150),(.19,.135,.179),(.33,.157,.169),
      (.46,.171,.138),(.58,.213,.101),(.68,.275,.070),(.76,.306,.045),
      (.835,.320,.019),(.91,.306,.001)], .158, -.060, 3.1),
    ([(.030,.040,.015),(.11,.155,.150),(.22,.224,.151),(.34,.258,.124),
      (.45,.282,.083),(.53,.315,.052),(.615,.377,.026),(.697,.428,.001)], .126, -.08, 4.1),
    # Near-camera fold swirls diagonally up the body.
    ([(.001,-.025,.005),(.065,-.042,.128),(.17,-.080,.166),(.29,-.089,.132),
      (.39,-.069,.104),(.48,-.029,.081),(.565,.015,.052),(.65,.033,.024),
      (.704,.021,.001)], .144, .118, 4.8),
    ([(.025,-.024,.010),(.088,.050,.110),(.17,.09,.130),(.259,.134,.099),
      (.331,.164,.068),(.41,.169,.038),(.505,.147,.001)], .095, .054, 5.6),
]


def hermite(y, xp, fp):
    """Cubic interpolation with shape-preserving tangents and exact endpoints."""
    dx = np.diff(xp)
    slope = np.diff(fp) / dx
    m = np.zeros_like(fp)
    m[0], m[-1] = slope[0], slope[-1]
    for i in range(1, len(fp) - 1):
        if slope[i - 1] * slope[i] > 0.0:
            w1, w2 = 2*dx[i]+dx[i-1], dx[i]+2*dx[i-1]
            m[i] = (w1+w2)/(w1/slope[i-1]+w2/slope[i])
    j = np.clip(np.searchsorted(xp, y)-1, 0, len(fp)-2)
    u = np.clip((y-xp[j])/dx[j], 0, 1)
    return ((2*u**3-3*u*u+1)*fp[j]+(u**3-2*u*u+u)*m[j]*dx[j]
            +(-2*u**3+3*u*u)*fp[j+1]+(u**3-u*u)*m[j+1]*dx[j])


def frame(phase, size):
    w, h = size, int(size * 1.085)
    s = h / 1.29
    x = ((np.arange(w, dtype='f')+.5-w/2)/s-.008)[None,:]
    y = (1.165-(np.arange(h,dtype='f')+.5)/s)[:,None]
    depth = np.full((h,w), -.8, dtype='f')
    for idx,(points, zradius, zoffset, shift) in enumerate(LOBES):
        ys, xs, ws = np.array(points, dtype='f').T
        t = phase + shift
        # Waves move toward the tips; the base remains stable.
        bend = np.maximum(y,0)/ys[-1]
        yy = y / (1+.042*np.sin(t+0.44)*bend**1.6+.013*np.sin(2*t-1.2)*bend)
        xx = hermite(yy,ys,xs) + bend**1.44*(.049*np.sin(t-8.8*y)+.023*np.sin(2*t-12.6*y))
        wr = hermite(yy,ys,ws) * (1+.075*bend*np.sin(t-8*y))
        v = (x-xx)/np.maximum(.00001,wr)
        mask = (abs(v)<1)&(yy>=ys[0])&(yy<ys[-1])
        ridge = np.sqrt(np.maximum(0,1-v*v))
        wz = zradius * (np.maximum(.0,wr) / max(ws))**.78
        # Twisting local azimuth, tapering to a knife-edge at each tip.
        z = zoffset*np.sin(np.pi*np.clip((yy-ys[0])/(ys[-1]-ys[0]),0,1))**.55 + wz*ridge
        z += wz * (.22*np.sin(6.1*y+shift)*np.clip(v,-1,1)*ridge + .11*ridge**5)
        z = np.where(mask,z,-.8)
        # Smooth joins between molten lobes.
        k=.033
        depth = np.maximum(depth,z) + np.maximum(k-abs(depth-z),0)**2/(4*k)
    mask = depth>-.3
    gy,gx=np.gradient(depth,1/s)
    inv=1/np.sqrt(1+gx*gx+gy*gy)
    nx,ny,nz=-gx*inv,gy*inv,inv
    rx,ry,rz=2*nx*nz,2*ny*nz,2*nz*nz-1
    def box(axis, long_axis, width, length):
        d1 = rx*axis[0]+ry*axis[1]+rz*axis[2]
        d2 = rx*long_axis[0]+ry*long_axis[1]+rz*long_axis[2]
        return np.exp(-(d1/width)**4-(d2/length)**4)
    broad=np.clip(.62+.30*ny-.23*nx+.15*nz,0,1)
    key=box((.95,.27,.14),(-.27,.96,0),.21,.87)*np.clip(.8-rx,0,1)
    strip=box((.71,-.61,.35),(.58,.79,.03),.096,.77)*np.clip(.8+rx,0,1)
    key2=np.exp(-((rx+.54)/.30)**2-((ry-.60)/.48)**2)
    upper=np.exp(-((ry-.72)/.18)**2)*np.clip(.85+.2*rx,0,1)
    # Lime metal in a dark studio reflects a ribbon softbox and warm floor.
    luminance=np.clip(.12 + .30*broad + .115*ry + .08*rz + .10*(1-nz)**1.7,0,1)
    lum=(luminance+.25*key+.18*strip+.23*key2+.24*upper)
    spec=(.65*key**3+.68*strip**3+.49*key2**3+.38*upper**4)
    r=10+223*lum+94*spec
    g=30+244*lum+71*spec
    b=2+13*lum+198*spec**1.7
    rgba=np.stack([r,g,b,255*mask],axis=-1).clip(0,255).astype('uint8')
    rgba[~mask]=0
    # Small detached tongues rise, shrink and fade before their cycle restarts.
    for seed in range(5):
        age=(phase/TAU+seed*.219) % 1.
        lift=np.sin(np.pi*age)**1.4
        ex=([-.325,.37,-.21,.22,-.36][seed]+.043*np.sin(phase+seed)+.061*age)
        ey=([.49,.47,.73,.78,.61][seed]+.34*age)
        height=(.022+.018*(seed%3))*lift
        if height<.0001:
            continue
        u=(y-ey)/height
        v=(x-ex-height*(.25*u+.21*u*u))/(height*(.23+.05*(seed%2)))
        q=(np.abs(u)<1)&(u*u+v*v<1)
        glow=np.sqrt(np.maximum(0,1-(u*u+v*v)[q]))
        rgba[q,0]=np.clip(138+80*glow-62*v[q],0,255)
        rgba[q,1]=np.clip(181+63*glow-45*v[q],0,255)
        rgba[q,2]=np.clip(17+67*glow**3,0,255)
        rgba[q,3]=255*lift
    return Image.fromarray(rgba,'RGBA')


def main():
    p=argparse.ArgumentParser()
    p.add_argument('--still',action='store_true')
    p.add_argument('--size',type=int,default=704)
    p.add_argument('--frames',type=int,default=96)
    p.add_argument('--rgb', type=Path, help='Also emit flattened RGB24 frames for MP4 encoding')
    args=p.parse_args()
    if args.still:
        frame(0,args.size).save(ASSETS/'flame.webp',quality=95,method=6)
        return
    frames=[frame(TAU*i/args.frames,args.size) for i in range(args.frames)]
    if args.rgb:
        with args.rgb.open('wb') as out:
            for im in frames:
                bg=Image.new('RGB', im.size, '#2d082b')
                bg.paste(im, mask=im.getchannel('A'))
                out.write(bg.tobytes())
    frames[0].save(ASSETS/'flame-loop.webp',save_all=True,append_images=frames[1:],
                   loop=0,duration=[round((i+1)*4000/args.frames)-round(i*4000/args.frames) for i in range(args.frames)],
                   quality=82,method=4,minimize_size=True)

if __name__=='__main__':
    main()
