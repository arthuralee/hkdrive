"""Run from the project root with the Lands Department DTM archive and local OSM extract."""
import subprocess,sys
if len(sys.argv)!=2:raise SystemExit("Usage: python tools/rebuild_roads.py Whole_HK_DTM_5m.zip")
# The first pass normalizes bridge flags. Repave after the heights move.
for stage in ["prepare.py","enrich.py","tools/tamar.py","tools/flyovers.py","tools/bowen.py","tools/approaches.py","tools/landsd_fit.py","tools/approaches.py"]:
 subprocess.run([sys.executable,stage,*([sys.argv[1]] if stage=="tools/flyovers.py" else [])],check=True)
