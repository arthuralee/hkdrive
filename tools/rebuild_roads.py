"""Run from the project root with the Lands Department DTM archive and local OSM extract."""
import subprocess,sys
if len(sys.argv)!=2:raise SystemExit("Usage: python tools/rebuild_roads.py Whole_HK_DTM_5m.zip")
# The first pass normalizes bridge flags. Repave after the heights move.
for stage in ["prepare.py","enrich.py","tools/tamar.py","tools/flyovers.py","tools/bowen.py","tools/approaches.py","tools/landsd_fit.py","tools/approaches.py"]:
 subprocess.run([sys.executable,stage,*([sys.argv[1]] if stage=="tools/flyovers.py" else [])],check=True)
for stage in [
    ["tools/bridge_links.py"],
    ["tools/flyover_vertical.py", "data.json", "terrain.bin", "data.json", "terrain.bin"],
    ["tools/aberdeen.py"], ["tools/approaches.py"], ["tools/kornhill.py"],
    ["tools/tunnels.py"], ["tools/tunnel_fit.py"],
    ["tools/tunnel_paving.py", "data.json", "terrain.bin", "paved.tmp.json"],
]:
    subprocess.run([sys.executable, *stage], check=True)

from pathlib import Path
Path("paved.tmp.json").replace("data.json")

for stage in [
    ["tools/eastern_tunnels.py", "data.json", "terrain.bin", "eastern.tmp.json"],
    ["tools/tunnel_fit.py", "--eastern", "eastern.tmp.json", "terrain.bin", "eastern.tmp.json", "terrain.bin"],
    ["tools/tunnel_paving.py", "--eastern", "eastern.tmp.json", "terrain.bin", "data.json"],
]:
    subprocess.run([sys.executable, *stage], check=True)
Path("eastern.tmp.json").unlink()
