import hashlib,re,os
R='/home/claude/zrebuild/repo/'
base=open(R+'salla/base-mid.js',encoding='utf-8').read()
H='\U0001F90D'
T1=('نبيع الهدايا والبكجات ونوصلها لضيوف الرحمن باسمك وباسم من تحب '+H+'": "We sell gifts and bundles and deliver them to the guests of Allah in your name and in the names of your loved ones '+H+'", "لا نستقبل تبرعات ولسنا مؤهلين لجمعها.": "We do not accept donations and are not qualified to collect them.", "')
MK='مكة'; IM='in Makkah'
E=[
 {'l':281,'ac':1,'p':9,'e':[[0,0,T1],[3943,12,'ضيف": "Guest'],[5304,5,MK],[5399,12,IM],[9062,5,MK],[9106,12,IM],[9407,5,MK],[9457,12,IM],
   [12213,19,'موقع التوزيع في مكة'],[12251,35,'distribution point in Makkah'],[12618,5,MK],[12640,75,'in Makkah", "للحجاج والمعتمرين": "For Hajj and Umrah pilgrims'],
   [13068,5,MK],[13233,12,IM],[18435,5,MK],[18497,12,IM],[23313,5,MK],[23374,12,IM],[30395,5,MK],[30476,12,IM],[30524,5,MK],[30587,12,IM],[30651,5,MK],[30711,12,IM],[54239,5,MK],[54366,12,IM]]},
 {'l':308,'ac':1,'p':2265,'e':[[0,3,'ضيف'],[1711,5,MK],[54716,19,'موقع التوزيع في مكة'],[56702,35,'مكة</b><span>للحجاج والمعتمرين']]},
 {'l':326,'ac':1,'p':3614,'e':[[0,5,MK],[41,5,MK],[79,5,MK]]},
 {'l':450,'ac':1,'p':272,'e':[[0,0,'p class=\\"zdn\\">نبيع الهدايا والبكجات ونوصلها لضيوف الرحمن باسمك وباسم من تحب '+H+'<br>لا نستقبل تبرعات ولسنا مؤهلين لجمعها.</p><'],
   [6222,0,'\\" href=\\"https://x.com/zaadaldaif\\" target=\\"_blank\\" rel=\\"noopener']]},
 {'l':599,'del':1},{'l':602,'del':1},{'l':631,'del':1},
 {'l':649,'ac':1,'p':43,'e':[[0,37,'\u00a0\u200e\u200f\u0640\u064b-\u0652']]},
 {'l':762,'ac':1,'p':65,'e':[[0,37,'\u00a0\u200e\u200f\u0640\u064b-\u0652']]},
]
u=lambda s:s.encode('utf-16-le')
d=lambda b:b.decode('utf-16-le')
A=base.split('\n'); out=A[:]; rm=set()
for x in E:
    if 'del' in x:
        for q in range(x['del']): rm.add(x['l']+q)
        continue
    o=u('\n'.join(A[x['l']:x['l']+x['ac']])); p=x['p']*2; mid=o[p:]; res=b''; pos=0
    for i,dl,t in x['e']:
        res+=mid[pos:i*2]+u(t); pos=(i+dl)*2
    res+=mid[pos:]
    out[x['l']]=d(o[:p]+res)
    for q in range(1,x['ac']): rm.add(x['l']+q)
pre='\n'.join(l for k,l in enumerate(out) if k not in rm)
h=hashlib.sha256(pre.encode('utf-8')).hexdigest()
print('pre sha',h, 'OK' if h=='95d9d8c337993dbcb7eeb065f468c4668c66df1de2e53fbcb413d471b736d036' else 'MISMATCH', 'len16',len(u(pre))//2)
a='function prices(){'; assert pre.count(a)==1
pre2=pre.replace(a,'function prices(){return;')
pre2=pre2.replace('Zad Al-','Zaad Al-')  # 16/12/2026: English name is Zaad
t=lambda s:re.sub(r'\s+$','',s)
P=open(R+'js/zprod2.js',encoding='utf-8').read(); Hh=open(R+'js/zhome.js',encoding='utf-8').read(); Z=open(R+'js/zcur.js',encoding='utf-8').read()
full=pre2+t(P)+'\n'+t(Hh)+'\n'+t(Z)+'\n'
hf=hashlib.sha256(full.encode('utf-8')).hexdigest()
print('full sha',hf,'OK' if hf=='eac15ff7983efdbe59d2a6bd0d122ffc57ae2c3da9e094be7958f287ebc16c55' else 'MISMATCH','len16',len(u(full))//2)
css=open(R+'salla/zad-aldaif-salla.css',encoding='utf-8').read().rstrip()
hc=hashlib.sha256(css.encode('utf-8')).hexdigest()
print('css sha',hc,'OK' if hc=='cc2d3ed532ffd2a2eea7b3ba0734a6c9713ac911741ec5bec2c11313c621d6c5' else 'MISMATCH')
os.makedirs('/mnt/user-data/outputs',exist_ok=True)
if h.startswith('95d9d8c3') and hf.startswith('eac15ff7'):
    open('/mnt/user-data/outputs/zad-aldaif-JS.js','w',encoding='utf-8',newline='').write(full); print('JS written')
if hc.startswith('cc2d3ed5'):
    open('/mnt/user-data/outputs/zad-aldaif-CSS.css','w',encoding='utf-8',newline='').write(css); print('CSS written')
