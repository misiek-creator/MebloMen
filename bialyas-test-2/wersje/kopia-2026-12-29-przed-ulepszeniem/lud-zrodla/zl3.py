from PIL import Image
i=Image.open('/home/claude/lud/film-bar-390.png').convert('RGB');k=i.width/2576
R=[(440,4,600,150),(1010,440,1210,586),(370,440,570,590)]
o=Image.new('RGB',(3*460+24,424),'white')
for n,(a,b,c,d) in enumerate(R):
    m=(a+c)/2;h=d-b;w=h*460/424;o.paste(i.crop([int(v*k) for v in (m-w/2,b,m+w/2,d)]).resize((460,424),3),(n*472,0))
o.save('/home/claude/ludziki-w-koszulkach.png')
