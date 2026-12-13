"""Generate web-optimized versions of the original horror media (no trimming)."""
from pathlib import Path
import subprocess, json, shutil

base = Path("assets/horror")
out = base / "optimized"
out.mkdir(exist_ok=True)
def run(*args):
    subprocess.run(["ffmpeg","-nostdin","-hide_banner","-loglevel","error","-y",*map(str,args)],check=True)
def duration(p):
    return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","default=noprint_wrappers=1:nokey=1",str(p)],text=True).strip())
def check(src,dst,tolerance):
    a,b=duration(src),duration(dst)
    if abs(a-b)>tolerance: raise RuntimeError(f"Duration changed: {src} {a} -> {b}")
    return {"originalBytes":src.stat().st_size,"bytes":dst.stat().st_size,"originalSeconds":round(a,3),"seconds":round(b,3)}

report={"scenes":{},"sounds":{}}
for src in sorted((base/"scenes").glob("*.gif")):
    dst=out/(src.stem+".mp4")
    poster=out/(src.stem+".webp")
    # Keep the whole animation and its timing, preserve aspect ratio and avoid upscaling.
    filters="scale=trunc(min(960\\,iw)/2)*2:-2,fps=25"
    run("-ignore_loop","1","-i",src,"-vf",filters,"-an","-c:v","libx264","-preset","medium","-crf","21","-pix_fmt","yuv420p","-movflags","+faststart",dst)
    run("-ignore_loop","1","-i",src,"-frames:v","1","-vf","scale=trunc(min(960\\,iw)/2)*2:-2","-c:v","libwebp","-quality","82",poster)
    report["scenes"][src.stem]=check(src,dst,0.35)
# Exactly the sources selected by the old player (quick takes precedence).
sources={p.stem:p for p in (base/"sounds").glob("*.mp3")}
sources.update({p.stem:p for p in (base/"sounds/quick").glob("*.mp3")})
for key,src in sorted(sources.items()):
    dst=out/(key+".mp3")
    run("-i",src,"-map","0:a:0","-vn","-map_metadata","-1","-c:a","libmp3lame","-b:a","96k","-ar","44100",dst)
    if dst.stat().st_size>=src.stat().st_size: shutil.copyfile(src,dst)
    report["sounds"][key]=check(src,dst,0.3)
(out/"report.json").write_text(json.dumps(report,indent=2)+"\n",encoding="utf-8")
print(json.dumps(report,indent=2))
