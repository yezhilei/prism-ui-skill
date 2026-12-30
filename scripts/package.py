from pathlib import Path
import zipfile,tarfile,hashlib,re,json
root=Path(__file__).resolve().parents[1]
base=root/'skills/prism-ui'
d=root/'downloads'
version=json.loads((root/'package.json').read_text('utf8'))['version']
for p in base.rglob('*.md'):
 s=p.read_text(encoding='utf8')
 if 'zh-CN' not in str(p) and p.name!='SKILL.md':assert not re.search('[一-龥]',s),p
 for target in re.findall(r'\]\(([^)]+)\)',s):
  if not target.startswith(('http:','https:','#')):assert (p.parent/target).exists(),(p,target)
files=[p for p in sorted(base.rglob('*')) if p.is_file()]
z=d/f'prism-ui-v{version}.zip'
with zipfile.ZipFile(z,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as a:
 for p in files:
  info=zipfile.ZipInfo(p.relative_to(base.parent).as_posix(),(2026,12,30,0,0,0))
  a.writestr(info,p.read_bytes(),compress_type=zipfile.ZIP_DEFLATED)
with zipfile.ZipFile(z) as a:
 assert a.testzip()==None and len(a.namelist())==len(files)
import io,gzip
tgz=d/f'prism-ui-skill-{version}.tgz'
buf=io.BytesIO()
with tarfile.open(fileobj=buf,mode='w',format=tarfile.USTAR_FORMAT) as arc:
 for p in files+[root/q for q in ['package.json','scripts/install.mjs','site/tools.js','LICENSE','NOTICE.md']]:
  e=tarfile.TarInfo('package/'+p.relative_to(root).as_posix())
  e.size=p.stat().st_size
  e.mode=0o755 if p.name=='install.mjs' else 0o644
  arc.addfile(e,io.BytesIO(p.read_bytes()))
tgz.write_bytes(gzip.compress(buf.getvalue(),mtime=0))
with tarfile.open(tgz) as a:
 assert a.getmember('package/scripts/install.mjs').mode & 0o111
 for p in files+[root/'site/tools.js',root/'scripts/install.mjs']:
  assert a.extractfile('package/'+p.relative_to(root).as_posix()).read()==p.read_bytes()
 print(a.getnames()[:6])
for p in [z,tgz]:print(p.name,p.stat().st_size,hashlib.sha256(p.read_bytes()).hexdigest())


db=d/f'prism-ui-doubao-{version}.zip'
with zipfile.ZipFile(db,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as a:
 for p in files:
  k=p.relative_to(base).as_posix()
  if k.startswith('agents/'):continue
  b=p.read_bytes()
  if k=='SKILL.md':
   b=('---\nname: prism-ui\ndescription: 为中文网页、移动端布局、前端组件和交互动效提供设计与实现指导。用于改版、产品展示、动效调参、无障碍与响应式交付。\nversion: "'+version+'"\n---\n\n'+(base/'SKILL.zh-CN.md').read_text('utf8')).encode()
  assert len(b)<2*1024**2
  a.writestr(zipfile.ZipInfo(k,(2026,12,30,0,0,0)),b,compress_type=zipfile.ZIP_DEFLATED)
with zipfile.ZipFile(db) as a:
 assert a.testzip() is None and 'SKILL.md' in a.namelist() and sum(i.file_size for i in a.infolist())<16*1024**2
assets=[z,db,d/f'prism-ui-zh-{version}.txt',tgz]
(d/f'checksums-{version}.txt').write_text(''.join(hashlib.sha256(p.read_bytes()).hexdigest()+'  '+p.name+'\n' for p in assets),encoding='ascii',newline='\n')
print('OK',len(files),db.stat().st_size)

# 校验值与安装包一同生成，避免中文下载页保留旧版摘要。
page=root/'cn/index.html'
html=page.read_text(encoding='utf8')
for item in assets[:3]:
 pattern=r'(href="../downloads/'+re.escape(item.name)+r'">[^<]+</a>[^<]*<a [^>]+>[^<]+</a></p><pre>)[a-f0-9]{64}(</pre>)'
 digest=hashlib.sha256(item.read_bytes()).hexdigest()
 html,count=re.subn(pattern,lambda match: match[1]+digest+match[2],html)
 assert count==1,item.name
page.write_bytes(html.encode('utf8'))
