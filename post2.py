import sys,re,zipfile
from lxml import etree
src,dst=sys.argv[1],sys.argv[2]
ns={'p':'http://schemas.openxmlformats.org/presentationml/2006/main','a':'http://schemas.openxmlformats.org/drawingml/2006/main'}
P='{%s}'%ns['p'];A='{%s}'%ns['a'];DUR=450
z=zipfile.ZipFile(src);files={n:z.read(n) for n in z.namelist()}
def process(xml):
    root=etree.fromstring(xml);items=[];order=0
    for el in root.iter(P+'sp',P+'pic',P+'graphicFrame'):
        c=el.find('.//'+P+'cNvPr');m=re.match(r'^S(\d+)\|(\w+)\|(\d+)\|([^|]+)\|(.*)$',c.get('name'))
        if not m: continue
        st,eff,dl,glow,label=int(m[1]),m[2],int(m[3]),m[4],m[5];c.set('name',label)
        items.append((st,dl,order,c.get('id'),eff,el.tag.endswith('graphicFrame'),el.tag.endswith('pic')));order+=1
    items.sort(key=lambda t:(t[0],t[1],t[2]));tid=[2]
    def nid(): tid[0]+=1;return tid[0]
    def effect(spid,eff,delay,first):
        node='afterEffect' if first else 'withEffect'
        pid,sub,flt={'wipe':(22,8,'wipe(left)'),'wipeL':(22,8,'wipe(left)'),'wipeR':(22,2,'wipe(right)'),'wipeT':(22,1,'wipe(up)'),'wipeB':(22,4,'wipe(down)')}.get(eff,(10,0,'fade'))
        return (f'<p:par><p:cTn id="{nid()}" presetID="{pid}" presetClass="entr" presetSubtype="{sub}" fill="hold" grpId="0" nodeType="{node}"><p:stCondLst><p:cond delay="{delay}"/></p:stCondLst><p:childTnLst>'
         f'<p:set><p:cBhvr><p:cTn id="{nid()}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl><p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="visible"/></p:to></p:set>'
         f'<p:animEffect transition="in" filter="{flt}"><p:cBhvr><p:cTn id="{nid()}" dur="{DUR}"/><p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cBhvr></p:animEffect></p:childTnLst></p:cTn></p:par>')
    steps={}
    for it in items: steps.setdefault(it[0],[]).append(it)
    inner='';t0=0
    for st in sorted(steps):
        g=steps[st];body=''.join(effect(it[3],it[4],it[1],i==0) for i,it in enumerate(g))
        inner+=f'<p:par><p:cTn id="{nid()}" fill="hold"><p:stCondLst><p:cond delay="{t0}"/></p:stCondLst><p:childTnLst>{body}</p:childTnLst></p:cTn></p:par>'
        t0+=max(it[1] for it in g)+DUR+150
    bld=''.join((f'<p:bldGraphic spid="{it[3]}" grpId="0"><p:bldAsOne/></p:bldGraphic>' if it[5] else f'<p:bldP spid="{it[3]}" grpId="0" animBg="1"/>') for it in items if not it[6])
    timing=(f'<p:timing xmlns:p="{ns["p"]}"><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst><p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>'
     f'<p:par><p:cTn id="{nid()}" fill="hold"><p:stCondLst><p:cond delay="indefinite"/><p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond></p:stCondLst><p:childTnLst>{inner}</p:childTnLst></p:cTn></p:par>'
     f'</p:childTnLst></p:cTn><p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst><p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq></p:childTnLst></p:cTn></p:par></p:tnLst><p:bldLst>{bld}</p:bldLst></p:timing>')
    root.append(etree.fromstring(timing))
    return etree.tostring(root,xml_declaration=True,encoding='UTF-8',standalone=True),len(items),t0
for n in sorted(k for k in files if re.match(r'ppt/slides/slide\d+\.xml$',k)):
    files[n],cnt,t=process(files[n]);print(n,cnt,'items',round(t/1000,1),'s')
with zipfile.ZipFile(dst,'w',zipfile.ZIP_DEFLATED) as o:
    for n,d in files.items():
        if not n.endswith('/'): o.writestr(n,d)
