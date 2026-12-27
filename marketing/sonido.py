# Música y efectos propios (sintetizados) para los reels. Uso: sonido.py nombre duración semilla [refranes | tic=0,1;ok=2.9]
import sys,numpy as np,wave
sr=44100;n,d,sem=sys.argv[1],float(sys.argv[2]),int(sys.argv[3]);ref=sys.argv[4:]==['refranes'];ev=sys.argv[4] if len(sys.argv)>4 and not ref else ''
y=np.zeros(int(sr*(d+3)));hz=lambda m:440*2**((m-69)/12)
def nota(t,m,v,dur=1.3,brillo=.35):
    x=np.arange(int(sr*dur))/sr;f=hz(m)
    o=(np.sin(2*np.pi*f*x)*np.exp(-3.2*x)+brillo*np.sin(2*np.pi*4*f*x)*np.exp(-16*x)+.3*np.sin(2*np.pi*2*f*x)*np.exp(-6*x))*np.minimum(1,x/.004)
    i=int(sr*t);y[i:i+len(o)]+=v*o[:max(0,len(y)-i)]
R=np.random.RandomState(sem);tono=[0,2,-3,5,-1][sem%5];p=[.3,.27,.33][sem%3]
ac=[[(0,4,7),(9,12,16),(5,9,12),(7,11,14)],[(0,4,7),(5,9,12),(0,4,7),(7,11,14)],[(9,12,16),(5,9,12),(0,4,7),(7,11,14)]][sem%3]
pat=[[0,2,1,2],[0,1,2,1],[0,2,1,0]][(sem//2)%3];t=0;c=0
while t<d-.6:
    a=ac[c%4];nota(t,48+tono+a[0]-(12 if a[0]>8 else 0),.2,1.8,.1)
    for k in range(8):
        if t+k*p<d-.6: nota(t+k*p,60+tono+a[pat[k%4]],.12)
        if k%2==0 and R.rand()<.6 and t+k*p<d-.6: nota(t+k*p,72+tono+a[R.randint(3)],.09)
    t+=8*p;c+=1
if ref:
    for r in range(3):
        b=2.2+5.4*r
        for k in range(3): nota(b+.8+k,84,.16,.25,.8)
        for j,m in enumerate((72,76,79,84)): nota(b+3.8+j*.07,m+tono,.2,1.4)
for g in ev.split(';') if ev else []:
    q,ts=g.split('=')
    for b in map(float,ts.split(',')):
        if q=='tic': nota(b,84,.16,.25,.8)
        else:
            for j,m in enumerate((72,76,79,84)): nota(b+j*.07,m+tono,.2,1.4)
y=y[:int(sr*d)];fd=int(sr*.8);y[-fd:]*=np.linspace(1,0,fd);y=np.tanh(y*1.5);y*=.6/np.abs(y).max()
w=wave.open(n,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((y*32767).astype('<i2').tobytes());w.close()
