# EP31: the distances used in the film, computed on a sphere of mean radius 6,371.0088 km from airport coordinates.
# Run: $PY tools/geo.py   (needs numpy). Great circle = shortest path; rhumb line = the straight line of a Mercator map.
from math import *
import numpy as np
R=6371.0088
A={"LAX":(33.9425,-118.4081),"NRT":(35.7647,140.3864),"SFO":(37.6189,-122.3750),"BLR":(13.1979,77.7063),"DEL":(28.5562,77.1000),"SYD":(-33.9461,151.1772),"SCL":(-33.3930,-70.7858),"HNL":(21.3187,-157.9225),"MAA":(12.9941,80.1709),"JFK":(40.6413,-73.7781),"ANC":(61.1743,-149.9982),"SYA":(52.7123,174.1136),"CDB":(55.2061,-162.7254),"MDY":(28.2017,-177.3811)}
def vec(k):
    p,l=map(radians,A[k]); return np.array([cos(p)*cos(l),cos(p)*sin(l),sin(p)])
def gc(a,b): return R*acos(max(-1,min(1,vec(a)@vec(b))))
def rhumb(a,b):
    p1,l1=map(radians,A[a]);p2,l2=map(radians,A[b])
    dl=l2-l1
    if abs(dl)>pi: dl-=copysign(2*pi,dl)
    dpsi=log(tan(pi/4+p2/2)/tan(pi/4+p1/2)); dp=p2-p1
    q=dp/dpsi if abs(dpsi)>1e-12 else cos(p1)
    return R*sqrt(dp*dp+q*q*dl*dl)
def path(a,b,n=2000):
    v1,v2=vec(a),vec(b); w=acos(v1@v2)
    return [(sin((1-i/n)*w)*v1+sin(i/n*w)*v2)/sin(w) for i in range(n+1)]
def maxlat(a,b):
    best=(0,0)
    for v in path(a,b):
        la=degrees(asin(v[2])); lo=degrees(atan2(v[1],v[0]))
        if abs(la)>abs(best[0]): best=(la,lo)
    return best
if __name__=="__main__":
    for a,b in [("LAX","NRT"),("SFO","BLR"),("DEL","SFO"),("LAX","SYD"),("SYD","SCL"),("SFO","HNL"),("LAX","HNL"),("MAA","SFO"),("JFK","NRT")]:
        print(a,b,"gc %.0f km  rhumb %.0f km  diff %.0f  maxlat %.1f at lon %.1f"%(gc(a,b),rhumb(a,b),rhumb(a,b)-gc(a,b),*maxlat(a,b)))
    P=path("LAX","NRT",400)
    for k in ["ANC","CDB","SYA","HNL","MDY"]:
        v=vec(k); print(k,"closest to LAX-NRT great circle: %.0f km"%min(R*acos(max(-1,min(1,v@q))) for q in P))
    A["MID"]=(35.0,-170.0)
    for k in ["HNL","SYA","MDY","CDB"]: print("35N 170W to",k,"%.0f km"%gc("MID",k))
    # constant-latitude path at 35N from LAX lon to NRT lon
    dl=radians(360-140.3864-118.4081); print("along 35N parallel: %.0f km"%(R*cos(radians(35))*dl))
