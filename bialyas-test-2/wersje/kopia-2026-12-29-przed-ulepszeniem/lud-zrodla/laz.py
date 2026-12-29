import cv2, numpy as np
new=cv2.imread('/mnt/user-data/uploads/7c7543ad-image.png'); old=cv2.imread('/home/claude/BialyAS3/img/b7m.jpg')
H,W=new.shape[:2]
# dopasowanie starego kadru do nowego
s=cv2.SIFT_create(6000); g=lambda i:cv2.createCLAHE(3,(8,8)).apply(cv2.cvtColor(i,cv2.COLOR_BGR2GRAY))
k1,d1=s.detectAndCompute(g(old),None);k2,d2=s.detectAndCompute(g(new),None)
m=[a for a,b in cv2.BFMatcher().knnMatch(d1,d2,k=2) if a.distance<.75*b.distance]
P=np.float32([k1[a.queryIdx].pt for a in m]);Q=np.float32([k2[a.trainIdx].pt for a in m])
M,inl=cv2.findHomography(P,Q,cv2.RANSAC,4); print('pary',len(m),'zgodne',int(inl.sum())); c=cv2.perspectiveTransform(np.float32([[[0,0],[720,0],[720,1220],[0,1220]]]),M)[0]; print('stary kadr w układzie nowego',c.round())
CH=1840; can=cv2.warpPerspective(old,M,(W,CH),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
cv2.imwrite('warp.png',cv2.resize(can,None,fx=.45,fy=.45)); np.save('can.npy',can)
# dokładniejsze dopasowanie dolnej części (okolice szwu)
gr=lambda i:cv2.GaussianBlur(cv2.cvtColor(i,cv2.COLOR_BGR2GRAY),(0,0),3).astype(np.float32)
y0,y1,x0,x1=880,1448,230,1040; T=np.eye(3,dtype=np.float32)
cc,T=cv2.findTransformECC(gr(new)[y0:y1,x0:x1],gr(can)[y0:y1,x0:x1],T,cv2.MOTION_HOMOGRAPHY,(3,300,1e-6)); print('zgodność dołu',round(cc,3))
A=np.float32([[1,0,-x0],[0,1,-y0],[0,0,1]]); F=np.linalg.inv(A)@T@A   # nowe->can
bot=cv2.warpPerspective(old,np.linalg.inv(F)@M,(W,CH),flags=cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_REFLECT).astype(np.float32)
# dopasowanie barw po pasie przy szwie
a=new[1250:1440].astype(np.float32);b=bot[1250:1440]
for ch in range(3): bot[...,ch]=(bot[...,ch]-b[...,ch].mean())*(a[...,ch].std()/b[...,ch].std())+a[...,ch].mean()
bot=np.clip(bot,0,255); sh=cv2.GaussianBlur(bot,(0,0),2.2); bot=np.clip(bot+.7*(bot-sh),0,255)
full=np.zeros((CH,W,3),np.float32); full[:H]=new; al=np.zeros((CH,1,1),np.float32); al[:H]=1; f=70; al[H-f:H,0,0]=np.linspace(1,0,f)
out=full*al+bot*(1-al); cv2.imwrite('laz-m.png',out.astype(np.uint8))
# TELEFON / PION
cv2.imwrite('/home/claude/BialyAS3/img/lazienka-m.jpg',out.astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,84,cv2.IMWRITE_JPEG_PROGRESSIVE,1])
# KOMPUTER: zdjęcie po prawej, tło rozmyte jak dotąd
CW,CHh=2400,1350; k=1.0; pw=int(W*k); src=out[60:60+CHh].astype(np.uint8); X=1130
bg=cv2.resize(new,(CW,int(H*CW/W)),interpolation=cv2.INTER_AREA)[700:700+CHh]; bg=cv2.GaussianBlur(cv2.resize(bg,(600,338)),(0,0),70); bg=cv2.resize(bg,(CW,CHh),interpolation=cv2.INTER_CUBIC).astype(np.float32)*.72
ph=bg.copy(); ph[:,X:X+pw]=src; mk=np.zeros((1,CW,1),np.float32); mk[0,X:X+pw,0]=1; fl,fr=230,120
sm=lambda n:(lambda t:t*t*(3-2*t))(np.linspace(0,1,n,dtype=np.float32)); mk[0,X:X+fl,0]=sm(fl); mk[0,X+pw-fr:X+pw,0]=sm(fr)[::-1]
d=(ph*mk+bg*(1-mk)); cv2.imwrite('/home/claude/BialyAS3/img/lazienka.jpg',d.astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,84,cv2.IMWRITE_JPEG_PROGRESSIVE,1])
