from pathlib import Path
import zipfile,tarfile,hashlib,re,json
root=Path(__file__).resolve().parents[1]
base=root/'skills/prism-ui'
d=root/'downloads'
assert json.loads((root/'package.json').read_text('utf8'))['version']=='1.7.0'
for p in base.rglob('*.md'):
 s=p.read_text(encoding='utf8')
 if 'zh-CN' not in str(p) and p.name!='SKILL.md':assert not re.search('[一-龥]',s),p
 for target in re.findall(r'\]\(([^)]+)\)',s):
  if not target.startswith(('http:','https:','#')):assert (p.parent/target).exists(),(p,target)
files=[p for p in sorted(base.rglob('*')) if p.is_file()]
z=d/'prism-ui-v1.7.0.zip'
with zipfile.ZipFile(z,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as a:
 for p in files:
  info=zipfile.ZipInfo(p.relative_to(base.parent).as_posix(),(2026,12,28,0,0,0))
  a.writestr(info,p.read_bytes(),compress_type=zipfile.ZIP_DEFLATED)
with zipfile.ZipFile(z) as a:
 assert a.testzip()==None and len(a.namelist())==len(files)
import io,gzip
tgz=d/'prism-ui-skill-1.7.0.tgz'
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


db=d/'prism-ui-doubao-1.7.0.zip'
with zipfile.ZipFile(db,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as a:
 for p in files:
  k=p.relative_to(base).as_posix()
  if k.startswith('agents/'):continue
  b=p.read_bytes()
  if k=='SKILL.md':
   b=('---\nname: prism-ui\ndescription: 为中文网页、移动端布局、前端组件和交互动效提供设计与实现指导。用于改版、产品展示、动效调参、无障碍与响应式交付。\nversion: "1.7.0"\n---\n\n'+(base/'SKILL.zh-CN.md').read_text('utf8')).encode()
  assert len(b)<2*1024**2
  a.writestr(zipfile.ZipInfo(k,(2026,12,29,0,0,0)),b,compress_type=zipfile.ZIP_DEFLATED)
with zipfile.ZipFile(db) as a:
 assert a.testzip() is None and 'SKILL.md' in a.namelist() and sum(i.file_size for i in a.infolist())<16*1024**2
assets=[z,db,d/'prism-ui-zh-1.7.0.txt',tgz]
(d/'checksums-1.7.0.txt').write_text(''.join(hashlib.sha256(p.read_bytes()).hexdigest()+'  '+p.name+'\n' for p in assets),encoding='ascii',newline='\n')
print('OK',len(files),db.stat().st_size)
