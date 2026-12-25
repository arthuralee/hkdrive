"""Round the sag where the short Kornhill ramp meets Sai Wan Terrace."""
import gzip,json
from pathlib import Path
from flyover_vertical import Terrain

def round_landing(data,grid):
    # The old profile came down at 13.5% then climbed at 13.6% over
    # one car length. Raise the shared landing using the four grid corners.
    for z in (2810,2820):
        for x in (4950,4960):
            grid.samples[(z+3000)//10,(x+5800)//10]+=28
    for r in data["roads"]:
        if r["id"]==290640566:
            r["y"][-1]=round(grid.height(*r["p"][-1]),3)

if __name__=='__main__':
    data=json.loads(Path('data.json').read_bytes())
    grid=Terrain(Path('terrain.bin').read_bytes())
    round_landing(data,grid)
    Path('data.json').write_text(json.dumps(data,separators=(',',':'),ensure_ascii=False))
    Path('terrain.bin').write_bytes(gzip.compress(grid.samples.tobytes(),mtime=0))
