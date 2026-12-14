import json,glob
S='src/'
D=json.load(open(S+'base_lexika.json'));P=json.load(open(S+'base_practice.json'))
V=[[u,t,ka,d,ex] for u,t,ka,d,ex in D['V']];seen={v[1].lower() for v in V}
for u,t,d,ka in P['V']:
    if t.lower() not in seen: V.append([u,t,ka,d,""]);seen.add(t.lower())
GQ=[(g+[""]*6)[:6] for g in D['GQ']];sq={g[1] for g in GQ}
for u,q,o,c,w in P['G']:
    if q not in sq: GQ.append([u,q,o,c,w,""])
TR=[[u,k,e] for u,k,e in P['T']]
for u,q,o,c,w,ka in GQ:
    if ka and q.count('___')==1 and '→' not in q: TR.append([u,ka,q.replace('___',o[c])])
VQ=[(g+[""]*6)[:6] for g in D['VQ']]
for u,s,ans,*d in P['GAP']: VQ.append([u,s,[ans]+d,0,"",""])
GW=[(g+[""]*4)[:4] for g in D['GW']];VW=[(g+[""]*4)[:4] for g in D['VW']]
# extra topic vocab: src/vocab_*.json -> {"topic":..,"items":[[term,ka,example],..]}
TOP=[];X=[]
for f in sorted(glob.glob('src/vocab_*.json')):
    d=json.load(open(f));tid=len(TOP)+1;TOP.append([d['id'],d['title'],d['ka']])
    for it in d['items']:
        t,ka,ex=it[:3]
        if t.lower() in seen: continue
        seen.add(t.lower());X.append([d['id'],t,ka,ex])
RD=[]
for f in sorted(glob.glob('src/read_*.json')): RD+=json.load(open(f))
C=json.load(open('src/core.json'))
out=dict(WR=json.load(open('src/write.json')),PL=C['PL'],FD=C['FD'],V=V,R=D['R'],GQ=GQ,VQ=VQ,GW=GW,VW=VW,TR=TR,TOP=TOP,X=X,RD=RD,
  T={"1":"Corporate culture","2":"Training & development","3":"Finance","4":"Digital business","5":"Performance","6":"Ethics","7":"Time management","8":"Change"})
open('data.js','w').write('window.DATA='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n')
print('unit vocab',len(V),'topic vocab',len(X),'total',len(V)+len(X),'GQ',len(GQ),'VQ',len(VQ),'GW',len(GW),'VW',len(VW),'TR',len(TR),'readings',len(RD))
