from pathlib import Path
import random
random.seed(7)
s=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 660" shape-rendering="crispEdges">']
def rect(x,y,w,h,c):
 s.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}"/>')
def poly(points,c):
 s.append(f'<polygon points="{points}" fill="{c}"/>')
s.append('<defs><pattern id="brick" width="64" height="64" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="64" height="64" fill="#a4a6a0"/><path d="M0 0H64V16H0ZM0 32H64V48H0Z" fill="#b7b8af"/><path d="M0 0H64M0 16H64M0 32H64M0 48H64M16 0V16M48 16V32M16 32V48M48 48V64" stroke="#737b77" stroke-width="2"/><path d="M2 3H14M19 3H60M2 35H14M19 35H60" stroke="#c9c9bd" stroke-width="2"/></pattern></defs><rect width="1200" height="660" fill="url(#brick)"/>')
# pool rim and water
poly('126,420 474,66 763,66 763,598 126,598','#535f67')
poly('132,420 478,72 758,72 758,590 132,590','#e4e3d9')
poly('149,427 485,90 740,90 740,570 149,570','#7595a0')
poly('155,430 489,100 734,100 734,564 155,564','#318ea1')
poly('160,434 492,108 728,108 728,559 160,559','#459caf')
s.append('<defs><clipPath id="water"><polygon points="160,434 492,108 728,108 728,559 160,559"/><rect x="1000" y="87" width="200" height="420"/></clipPath></defs>')
rect(991,70,209,455,'#657780');rect(998,76,202,441,'#e2e2d6');rect(1010,89,190,414,'#459caf')
s.append('<g clip-path="url(#water)">')
for y in range(100,570,16):
 rect(145,y,1055,1,'#3994a8')
for x in range(150,1200,20):
 rect(x,95,1,470,'#4096a9')
for i in range(95):
 x=random.randrange(150,1200); y=random.randrange(100,560)
 rect(x,y,random.choice([5,10,15,20]),2,random.choice(['#81c7cc','#61b6c2','#378ea4']))
s.append('</g>')
def hedge(x,y,w,h):
 rect(x+5,y+8,w,h,'#465e44');rect(x,y,w,h,'#346b39')
 for yy in range(y,y+h,8):
  for xx in range(x,x+w,8):
   rect(xx,yy,min(8,x+w-xx),min(8,y+h-yy),random.choice(['#397b40','#448a43','#509647','#5a9d48','#31743a']))
def tree(x,y):
 rect(x-37,y+70,74,46,'#5f6150');rect(x-34,y+68,68,42,'#c0a37a');rect(x-28,y+72,56,31,'#598547')
 rect(x-7,y+25,14,60,'#584337');rect(x-4,y+27,7,53,'#95643d')
 for yy in range(-39,43,6):
  for xx in range(-48,49,6):
   if (xx/49)**2+(yy/43)**2<1:
    rect(x+xx,y+yy,6,6,random.choice(['#255d38','#31763c','#408c40','#529c43','#65a94a']) if yy<15 else random.choice(['#28643a','#36783b','#43843d']))
def bench(x,y):
 rect(x+6,y+36,7,17,'#454b46');rect(x+59,y+36,7,17,'#454b46')
 rect(x,y,72,39,'#414b49')
 for yy in range(3,36,8):
  rect(x+4,y+yy,64,5,'#c78c4b');rect(x+4,y+yy,64,1,'#e4b471')
def lamp(x,y):
 rect(x-11,y+100,23,7,'#475355');rect(x-4,y+14,8,88,'#48545a');rect(x-2,y+18,3,81,'#829098')
 rect(x-13,y-9,26,24,'#414b52');rect(x-9,y-6,18,17,'#84979b');rect(x-15,y-13,30,6,'#505b63');rect(x-9,y-18,18,5,'#65727a')
tree(205,45);hedge(745,0,28,188);hedge(950,0,30,190)
hedge(670,385,103,33);hedge(621,414,116,37);hedge(569,451,96,39);hedge(535,490,77,76);hedge(1020,386,100,35);hedge(1100,415,100,40)
bench(232,568);bench(712,454);bench(1050,461);lamp(410,475)
# small player
rect(264,630,35,5,'#637269');rect(272,582,20,22,'#463830');rect(275,587,15,17,'#d6a079');rect(274,582,17,6,'#44352e');rect(274,605,18,17,'#d5a348');rect(269,606,5,13,'#d6a079');rect(292,606,5,13,'#d6a079');rect(275,622,7,14,'#53443c');rect(285,622,7,14,'#53443c')
s.append('</svg>')
Path('public/plaza.svg').write_text(''.join(s))
