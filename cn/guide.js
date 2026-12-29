const $=s=>document.querySelector(s);
const files=['prism-ui-v1.7.0.zip','prism-ui-doubao-1.7.0.zip','prism-ui-zh-1.7.0.txt'];
const hosts={
 deepseek:['DeepSeek Harness',0,'打开网页项目。解压项目包，把整个 prism-ui 文件夹放到项目的 .agents/skills/ 下。','新建会话，输入 /prism-ui，选择描述中有中文网页设计的项目技能。','已实测桌面端发现并读取项目技能。与 Codex 共享同一路径，已有副本先检查版本。','.agents/skills/prism-ui/SKILL.md'],
 doubao:['豆包工作电脑版',1,'选择专用 ZIP，打开「插件 · 技能」→「添加」→「上传技能」。直接上传压缩包。','在个人管理列表确认 prism-ui 已出现，再新建工作任务选用。','ZIP 根目录与引用已检查。未完成客户端导入验证。如果没有上传入口，请用普通聊天。','ZIP 根目录 → SKILL.md'],
 trae:['TRAE 国内版 IDE',0,'打开项目。解压项目包，把整个 prism-ui 文件夹放到项目的 .trae/skills/ 下。','在设置的「技能」中查看项目页签，新建会话，点名使用 prism-ui。','已验证写入和检查。尚未完成登录后的客户端调用测试。','.trae/skills/prism-ui/SKILL.md'],
 chat:['DeepSeek / 豆包普通聊天',2,'下载 TXT 或在下方直接编辑。把最后一行换成自己的需求。','在新对话里粘贴整段提示词，要求输出单个 HTML 文件。','不安装扩展。对话只获得粘贴的文字，不能自动读取本地资源。','TXT → 修改需求 → 粘贴到对话']
}
function choose(id){
 if(!Object.hasOwn(hosts,id))id='deepseek'
 document.querySelectorAll('[data-pick]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pick===id)))
 const [name,k,a,b,note,locationText]=hosts[id],f=files[k]
 const extra=k===0?'<details><summary>用终端安装或升级</summary><p>需要 Node.js 22+ 与 npm。在项目根目录运行。已有项目版可在末尾加 --upgrade --dry-run 预览，确认后只加 --upgrade。</p><pre id="cmd">npx -y --package=https://yezhilei.github.io/prism-ui-skill/downloads/prism-ui-skill-1.7.0.tgz prism-ui '+id+'</pre><button data-copy="cmd">复制安装命令</button></details>':''
 $('#pane').innerHTML='<div><small>01　 /　 '+name+'</small><h3>'+['项目技能包','豆包专用包','中文纯提示词'][k]+'</h3><pre>'+locationText+'</pre><div class="row"><a class="primary" download href="../downloads/'+f+'">官网下载 ↓</a><a href="https://cdn.jsdmirror.com/gh/yezhilei/prism-ui-skill@v1.7.0/downloads/'+f+'">国内备用 ↗</a></div><p class="muted" style="margin-top:12px">备用线路由第三方 JSDMirror 提供，请核验下方校验值。</p></div><div><small>02　 /　 操作步骤</small><ol><li>'+a+'</li><li>'+b+'</li></ol><p class="muted">'+note+'</p>'+extra+'</div>'
}
let timer
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.dataset.pick){choose(b.dataset.pick);const u=new URL(location.href);u.searchParams.set('tool',b.dataset.pick);history.replaceState(null,'',u);return}
 if(b.id==='reset'){$('#plain').value=$('#plain').defaultValue;return}
 if(!b.dataset.copy)return
 const el=document.getElementById(b.dataset.copy),s=el.value??el.textContent
 try{await navigator.clipboard.writeText(s);$('#notice').textContent='已复制'}
 catch{
 if(el.select)el.select()
 else{const r=document.createRange();r.selectNodeContents(el);getSelection().removeAllRanges();getSelection().addRange(r)}
 $('#notice').textContent='已选中文字，请手动复制'
 }
 clearTimeout(timer);timer=setTimeout(()=>$('#notice').textContent='',2400)
})
choose(new URLSearchParams(location.search).get('tool'))
