"""Reopen the Bowen Road cutting under Borrett Road after grid smoothing."""
import numpy as np
def cut(grid):
 # The road fit otherwise averages the lower road into the uphill bridge.
 # Use a shallow cut between the two neighbouring Bowen Road junctions.
 region=grid[685:705,491:511]
 z,x=np.indices(region.shape)
 r=np.hypot(x*10-100,z*10-98)
 lip=132.2+.121*np.maximum(0,r-10)
 mix=np.clip((94-r)/40,0,1)
 region-=np.maximum(0,region-lip)*mix*mix*(3-2*mix)
 return np.rint(grid*50).astype('<i2')

if __name__=='__main__':
 import gzip
 source=np.frombuffer(gzip.open('terrain.bin').read(),'<i2').reshape(1401,1521)*.02
 open('terrain.bin','wb').write(gzip.compress(cut(source).tobytes(),mtime=0))
