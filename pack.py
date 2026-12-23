"""Create a private offline browser project using only Python's standard library."""
from pathlib import Path
from base64 import b64encode
import argparse

def pack():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("plan", type=Path, help="UTF-8 script or JSON shot list")
    parser.add_argument("audio", type=Path, help="browser-compatible audio")
    parser.add_argument("output", type=Path, help="new private HTML path outside the repo")
    args = parser.parse_args()
    html = Path(__file__).with_name("index.html").read_text(encoding="utf8")
    marker = "/*KOSA_INPUT*/"
    if html.count(marker) != 1:
        parser.error("Use the original studio index.html")
    text = b64encode(args.plan.read_text(encoding="utf-8-sig").encode()).decode()
    voice = b64encode(args.audio.read_bytes()).decode()
    script = """
    const bytes=s=>Uint8Array.from(atob(s),ch=>ch.charCodeAt(0))
    story.value=new TextDecoder().decode(bytes('%s'))
    const packed=bytes('%s')
    const decoder=new OfflineAudioContext(1,1,44100)
    buffer=await decoder.decodeAudioData(packed.buffer)
    volume=analyze(buffer)
    $('voice').previousElementSibling.textContent='02　හඬ පටය ඇතුළත් කර ඇත · වෙනස් කිරීමට පහත ගොනුව තෝරන්න'
    update()
    """ % (text,voice)
    with args.output.open("x", encoding="utf8") as out:
        out.write(html.replace(marker, script))
    print("Private project created. Open locally in Chrome to export video.")

if __name__ == "__main__":
    pack()
