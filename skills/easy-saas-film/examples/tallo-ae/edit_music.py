"""edit_music.py: free repairs of the ElevenLabs take. 1) its own bars 5.0-10.0 s fill the silent start (bar = 2.5 s at 96 BPM), 2) the dark scene is softened and darkened, 3) saved as WAV."""
import numpy as np,soundfile as sf,librosa
from scipy.signal import butter,sosfiltfilt
y,sr=librosa.load("audio/music-el-1.mp3",sr=48000,mono=False); y=y.T; s=lambda t:int(round(t*sr)); n=len(y); L=s(45.6); y=np.pad(y,((0,max(0,L-n)),(0,0)))[:L]
on=librosa.onset.onset_detect(y=y[s(4):s(12.4)].mean(1),sr=sr,hop_length=240,units="time",delta=.12)+4; first=on[0]; print("music starts",round(first,3),"hits",np.round(on,2).tolist())
bar=2.5; A=first-.02; lead=A-2*bar                              # copy two whole bars in front, so the beat runs on
seg=y[s(A):s(A)+s(2*bar)+s(.12)].copy(); f=s(.12); seg[-f:]*=np.cos(np.linspace(0,np.pi/2,f))[:,None]**2; o=s(lead) if lead>=0 else 0; cut=0 if lead>=0 else s(-lead); seg=seg[cut:]
g=np.interp(np.arange(len(seg))/sr,[0,.25,5],[0,.72,1])[:,None]; new=y.copy(); m=new[s(A):s(A)+f]; new[s(A):s(A)+f]=m*np.sin(np.linspace(0,np.pi/2,f))[:,None]**2; new[o:o+len(seg)]+=seg*g
lo=sosfiltfilt(butter(2,750,fs=sr,output="sos"),new,axis=0); t=np.arange(L)/sr; k=np.interp(t,[25.0,25.15,28.0,28.24],[0,1,1,0])[:,None]; new=new*(1-k)+lo*k*10**(-5/20)
K=[(0,2),(5.3,2),(5.5,0),(9.0,0),(9.2,2),(12.4,2),(12.5,0),(20.4,0),(20.8,2),(25.0,2),(25.2,1),(28.1,1),(28.3,-3),(33.3,-3),(33.6,-6),(35.8,-6),(36.1,-3),(39.8,-3),(40.0,0),(45.6,0)]  # level per scene, dB
new*=10**(np.interp(t,[k[0] for k in K],[k[1] for k in K])/20)[:,None]
new/=max(1,np.abs(new).max()/.95); sf.write("audio/music-el-edit.wav",new,sr,subtype="PCM_24")
D=[round(10*np.log10((new[s(q):s(q+1)]**2).mean()+1e-9)) for q in range(45)]; print("each second, dB:",D); print("biggest sample step at the join:",round(float(np.abs(np.diff(new[s(A)-200:s(A)+200],axis=0)).max()),3),"| normal",round(float(np.abs(np.diff(new[s(7):s(9)],axis=0)).max()),3))
