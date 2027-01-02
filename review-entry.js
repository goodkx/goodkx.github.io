// 公开静态站的入口提示。使用独立口令，仅在本标签页保留派生值。
(async function reviewEntry(){
    'use strict';
    const salt='sHwS5iAYjwiOuBkBgsVZPw==';
    const expected='4U4VYKdhxZACYOyrfii0P+V6oy2G+5R2f6A3wnGk8uo=';
    const sessionKey='review-entry-v1';
    const content=document.getElementById('reviewContent').content;
    const host=document.createElement('div');
    const root=host.attachShadow({mode:'open'});
    document.getElementById('reviewLoading').replaceWith(host);
    const decode=s=>Uint8Array.from(atob(s),ch=>ch.charCodeAt(0));
    const encode=bytes=>btoa(String.fromCharCode(...new Uint8Array(bytes)));
    async function valid(proof){
        if(!proof)return false;
        return encode(await crypto.subtle.digest('SHA-256',decode(proof)))===expected;
    }
    async function unlocked(){
        try{return await valid(sessionStorage.getItem(sessionKey))}catch{return false}
    }
    async function start(){
        // 暂存正文，验证通过后再按页面原有顺序加载脚本，避免提前启动考试计时。
        const scripts=[...content.querySelectorAll('script')];
        scripts.forEach(node=>node.remove());
        document.body.replaceChildren(content);
        document.getElementById('reviewLock')?.addEventListener('click',()=>{
            try{sessionStorage.removeItem(sessionKey)}catch{}
            document.body.hidden=true;
            location.reload();
        });
        for(const node of scripts){
            const script=document.createElement('script');
            const src=node.getAttribute('src');
            if(src){
                await new Promise((resolve,reject)=>{
                    script.onload=resolve;
                    script.onerror=reject;
                    script.src=src;
                    document.body.append(script);
                });
            }else{
                script.textContent=node.textContent;
                document.body.append(script);
            }
        }
        window.addEventListener('pagehide',event=>{
            if(event.persisted)document.documentElement.style.visibility='hidden';
        });
        window.addEventListener('pageshow',async event=>{
            if(!event.persisted)return;
            if(await unlocked())document.documentElement.style.removeProperty('visibility');
            else location.reload();
        });
    }
    function unavailable(){
        const msg=document.createElement('p');
        msg.style.cssText='margin:20vh auto;padding:20px;text-align:center';
        msg.textContent='练习资源加载失败，请检查网络后刷新页面。';
        document.body.replaceChildren(msg);
    }
    if(await unlocked())return start().catch(unavailable);
    root.innerHTML=`
<style>
:host{display:block;font:15px/1.6 system-ui,"Microsoft YaHei",sans-serif;color:#163749;color-scheme:light}
*{box-sizing:border-box}
main{min-height:100vh;min-height:100dvh;display:grid;place-items:center;padding:24px 18px;background:radial-gradient(ellipse at 50% 12%,#daeee8,transparent 65%),#f2f6f7}
section{background:white;width:min(100%,396px);border:1px solid #dce7e7;border-radius:22px;padding:clamp(23px,6vw,34px);box-shadow:0 16px 50px #183d4b0e}
.brand{font-weight:700;color:#086e65;display:flex;gap:10px;align-items:center}
svg{width:36px;height:36px;padding:8px;border-radius:11px;background:#08776a;color:white}
h1{font-size:25px;line-height:1.4;margin:24px 0 6px}
p{margin:0 0 22px;font-size:14px;color:#557082}
label{font-weight:600;font-size:14px}
.field{display:flex;align-items:center;border:1px solid #b4c9cc;border-radius:11px;margin-top:6px}
.field:focus-within{border-color:#08776a;box-shadow:0 0 0 3px #dff4ed}
input,button{font:inherit;color:inherit;background:transparent;border:none}
input{width:100%;min-width:0;padding:12px 13px;outline:none;font-size:16px}
button{cursor:pointer;font-weight:600}
button[type=button]{flex:none;color:#08776a;padding:11px 14px;font-size:14px}
button[type=submit]{color:white;background:#08776a;width:100%;border-radius:11px;padding:12px}
button[type=submit]:hover{background:#05665a}
button:disabled{opacity:.65}
[role=status]{min-height:30px;padding:3px 0;color:#ad3931;font-size:13px}
footer{margin-top:20px;display:flex;justify-content:center}
a{color:#526d7b;text-underline-offset:4px;font-size:14px}
</style>
<main><section aria-labelledby="entryTitle">
<div class="brand"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3m-5 4v3"/></svg>期末刷题</div>
<h1 id="entryTitle">输入密码进入练习</h1>
<p>同一标签页内切换科目无需再次输入。</p>
<form>
<label for="entryCode">访问密码</label>
<div class="field"><input id="entryCode" type="password" required autocomplete="current-password" autocapitalize="off" spellcheck="false" maxlength="128" aria-describedby="entryNote"><button type="button" aria-controls="entryCode">显示</button></div>
<div id="entryNote" role="status"></div>
<button type="submit">进入刷题</button>
</form>
<footer><a href="index.html">返回个人主页</a></footer>
</section></main>`;
    const input=root.querySelector('input'),note=root.getElementById('entryNote');
    const submit=root.querySelector('[type=submit]');
    root.querySelector('[type=button]').onclick=e=>{
        input.type=input.type==='password'?'text':'password';
        e.currentTarget.textContent=input.type==='text'?'隐藏':'显示';
    };
    root.querySelector('form').onsubmit=async e=>{
        e.preventDefault();
        if(submit.disabled)return;
        submit.disabled=true;
        submit.textContent='正在验证…';
        note.textContent='';
        try{
            const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(input.value.trim()),'PBKDF2',false,['deriveBits']);
            const proof=encode(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:decode(salt),iterations:600000},key,256));
            if(!await valid(proof)){
                note.textContent='密码不正确，请重新输入。';
                input.focus();
                input.select();
                return;
            }
            input.value='';
            try{sessionStorage.setItem(sessionKey,proof)}catch{}
            await start().catch(unavailable);
        }catch{
            note.textContent='验证不可用，请使用新版浏览器通过 HTTPS 打开。';
        }finally{
            submit.disabled=false;
            submit.textContent='进入刷题';
        }
    };
})();
