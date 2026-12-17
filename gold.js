// Default Gold home. Reuse the signed app session, order intake and admin handlers.
(() => {
const host = document.createElement('div')
host.id='goldHome'
host.style.cssText='position:absolute;inset:var(--top) 0 var(--bottom);z-index:6;overflow:auto;background:#101113'
const root=host.attachShadow({mode:'open'})
root.innerHTML=`<style>
*{box-sizing:border-box;scrollbar-width:none;-webkit-tap-highlight-color:transparent}:host{margin:0;background:radial-gradient(ellipse at 48% 35%,#37383a,#17181a 80%);color:#fafafa;font:15px -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;--gold:#f5d297}button{font:inherit;font-weight:600;color:inherit;border:0;background:none;padding:0;cursor:pointer;transition:transform .2s,filter .2s}button:hover{filter:brightness(1.15)}button:active{transform:scale(.96)}svg{width:21px;height:21px;vertical-align:middle;flex:none}main{display:flex;justify-content:center;gap:28px;padding:26px 12px 32px}article{width:365px;flex:none}header{display:flex;align-items:center;gap:13px;margin:0 0 16px 7px;font-size:18px;font-weight:600;letter-spacing:-.35px}header b{font-size:14px;color:var(--gold);letter-spacing:1px;font-weight:500}section{height:765px;position:relative;isolation:isolate;border-radius:41px;overflow:hidden;background:#101113;box-shadow:0 20px 33px #0006,0 0 0 1px #808082,0 0 0 4px #151517,0 0 0 5px #fff2}section:after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 1px 1px 2px #fff4;pointer-events:none;z-index:9}
.glass,.gold,.black{border-radius:30px;position:relative;isolation:isolate;background:linear-gradient(140deg,#fff2,transparent 42%,#ffffff09),#21212366;backdrop-filter:blur(23px) saturate(155%);-webkit-backdrop-filter:blur(23px) saturate(155%);box-shadow:inset 0 1px 1px #ffffff40,inset 0 -1px 2px #ffffff12,0 7px 18px #0002}
.glass:after,.black:after,.gold:after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;padding:1px;background:linear-gradient(135deg,#fffe,#fff2 24%,#fff1 48%,#fff7 82%,#fff2);mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude}
.gold,.black{display:flex;align-items:center;justify-content:center;gap:12px;width:100%;height:53px;font-weight:700;letter-spacing:-.25px}.gold{background:linear-gradient(106deg,#bc8740 0%,#f2ce8b 19%,#fff0c6 40%,#e4b565 76%,#fbe2ac);color:#1d150a;box-shadow:inset 0 2px 2px #fff9,inset 0 -2px 3px #92551f88,0 5px 22px #0004}.black{background:linear-gradient(#292929,#080809);color:var(--gold)}.black:after{background:linear-gradient(120deg,#ffedbd,#80582d80,#ffe1a4)}
.flex,.top,.between,.center,.switch,.dots,.actions,.tray,.controls{display:flex;align-items:center;gap:10px}.between,.top{justify-content:space-between}.center,.switch,.dots,.actions,.tray,.controls{justify-content:center}.top{height:79px;padding:0 20px;position:relative;z-index:2}.brand{font:700 21px Arial;letter-spacing:-1px;display:flex;align-items:center;gap:8px}.brand svg{width:28px;height:28px;color:var(--gold)}.circle{width:43px;height:43px;flex:none;display:grid;place-items:center;border-radius:50%}.liked svg{fill:var(--gold);color:var(--gold)}.switch{padding:4px;gap:1px;width:max-content}.switch button{height:34px;font-size:13px;padding:0 16px;border-radius:24px}.switch .selected{background:linear-gradient(115deg,#e3b673,#ffefc5,#d6a55c);color:#211808;box-shadow:0 2px 8px #0003}
h1,h2,p{margin:0}h1{font-size:32px;line-height:1.09;letter-spacing:-1.45px;font-weight:600}h2{font-size:21px;letter-spacing:-.65px}p{font-size:14px;line-height:1.45;color:#d1cfd0}.eyebrow{font-size:10px;text-transform:uppercase;letter-spacing:2px;color:var(--gold);font-weight:650}.backdrop,.full,.veil,.waves{position:absolute;width:100%;height:100%;inset:0;z-index:-2;object-fit:cover}.veil{background:linear-gradient(#0009,transparent 21%,transparent 55%,#050507de 90%);z-index:-1}.full{object-position:center}.sheet{position:absolute;bottom:13px;left:13px;right:13px;padding:19px;border-radius:31px;background-color:#18181988}.sheet h1{margin:6px 0;font-size:30px}.sheet p{font-size:13px}.sheet{background-color:#14141755}.sheet h1{color:#fff}.sheet .gold{margin-top:16px}.count{font-size:12px;letter-spacing:1px;font-variant-numeric:tabular-nums}.switcher{position:absolute;right:17px;top:39%;display:grid;gap:9px}.switcher button{width:39px;height:39px}.sides{position:absolute;bottom:236px;left:22px;right:22px;display:flex;gap:4px}.sides i{flex:1;height:3px;background:#ffffff55;border-radius:5px}.sides .lit{background:var(--gold)}
.backdrop{background:radial-gradient(ellipse 50% 14% at 58% 62%,#92877977,transparent),radial-gradient(ellipse 25% 39% at 17% 66%,#bdbdc168,transparent),radial-gradient(ellipse at 105% 8%,#565455,transparent 46%),radial-gradient(ellipse at 0 68%,#3a3a3d,transparent 47%),#101113}.waves{z-index:-1}.pad{padding:0 20px}.intro{margin:21px 0 24px}.intro h1{margin:12px 0;font-size:34px}.intro p{max-width:235px}.option{display:flex;align-items:center;text-align:left;width:100%;border-radius:24px;padding:13px;gap:13px;margin:11px 0;min-height:78px;background-color:#22232842;backdrop-filter:blur(11px) saturate(145%);-webkit-backdrop-filter:blur(11px) saturate(145%);box-shadow:inset 0 2px 3px #fff3,inset 0 -2px 4px #fff1,0 9px 18px #0003}.option strong{display:block;font-weight:600;font-size:16px;letter-spacing:-.3px}.option small{display:block;color:#d1cfd0;margin-top:4px;font-size:12px;font-weight:400}.option>svg{margin-left:auto;width:17px;color:#ddd}.icon{flex:none;width:46px;height:46px;border-radius:16px}.icon svg{width:23px;height:23px}.bottom{position:absolute;bottom:23px;left:20px;right:20px}.bottom .gold{margin-top:13px}.text{font-size:13px;color:var(--gold)}.fine{font-size:13px;text-align:center;color:#ccc}.catalog{padding-top:5px}.catalog h1{font-size:29px}.num{font-size:14px;color:#ccc}.num b{color:var(--gold)}.stage{position:relative;height:335px;margin-top:18px;perspective:750px;touch-action:pan-y}.poster{position:absolute;top:0;left:50%;width:207px;height:332px;border-radius:27px;overflow:hidden;transform:translateX(-50%);box-shadow:0 16px 36px #000b,0 0 0 1px #f8d697;z-index:1}.poster img{height:100%;width:100%;object-fit:cover}.poster.left,.poster.right{z-index:0;filter:brightness(.58);box-shadow:0 0 0 1px #fff6;transform:translateX(-120%) rotateY(28deg) scale(.83)}.poster.right{transform:translateX(20%) rotateY(-28deg) scale(.83)}.poster .circle{position:absolute;right:12px;bottom:12px}.dots{gap:6px;margin:16px 0 12px}.dots button{height:6px;width:6px;border-radius:6px;background:#ffffff45}.dots .lit{width:20px;background:var(--gold)}.caption{text-align:center;padding:0 19px}.caption h2{font-size:27px;margin-bottom:5px}.caption p{min-height:41px}.tray{padding:8px;gap:8px;margin-top:13px}.tray .gold{margin:0}.tray .circle{width:49px;height:49px}.actions{gap:17px}.actions .text{min-height:33px}.overlay{position:absolute;inset:0;z-index:5;padding:19px;background:#101013c9;backdrop-filter:blur(28px);-webkit-backdrop-filter:blur(28px);overflow:auto}.overlay h1{font-size:28px;margin:26px 0 12px}.overlay .option{padding:9px 13px 9px 9px}.option img{width:48px;height:62px;border-radius:14px;object-fit:cover}.overlay .gold,.overlay .black:not(.icon){margin-top:17px}.overlay p{margin-bottom:15px}.focus{display:block;height:340px;max-width:100%;margin:auto;object-fit:contain;border-radius:23px}.controls{margin:16px 0;gap:14px}.quote{padding:18px;line-height:1.55;margin:16px 0;border-radius:21px}.overlay video,.overlay audio{max-height:270px;width:100%}#tabs{display:none}
@media(max-width:1160px){main{padding-top:14px}article{display:none;width:min(390px,100%)}article.on{display:block}header{display:none}#tabs{display:flex;gap:6px;justify-content:center;padding-top:12px}#tabs button{padding:10px 18px;font-size:14px;border-radius:24px;background:#ffffff0c}#tabs .on{color:#211808;background:#f6d699}}
@media(max-width:380px){.pad{padding:0 14px}.sheet{padding:16px}.sheet p{font-size:12px}.option{gap:8px}.option small{font-size:11px}.top{padding:0 12px}.switch button{padding:0 12px}.intro h1{font-size:30px}.catalog h1{font-size:25px}.gold{font-size:14px}}
 
main{padding:20px 0}article{width:min(100%,390px)}.return{padding:11px 16px 11px 10px;font-size:14px}.return svg{width:18px}.hidden{display:none}.dots{height:20px;margin:10px 0}.dots button{position:relative}.dots button:before{content:'';position:absolute;inset:-10px -3px}.catalog h1{font-size:clamp(21px,6.4vw,26px)}.num{flex:none}.actions{gap:28px;margin-bottom:6px}.actions .text{font-size:14px}.poster:not(.left,.right){animation:appear .26s ease-out}@keyframes appear{from{opacity:.55;translate:0 5px}}@media(max-width:500px){main{padding:0}article.on{width:100%}section{border-radius:0;height:max(750px,100dvh);box-shadow:none}.stage{height:clamp(335px,calc(100dvh - 430px),430px)}.poster{height:100%;width:auto;aspect-ratio:207/332}.intro{margin:clamp(15px,calc(100dvh - 750px),54px) 0 24px}.option{margin:clamp(10px,calc(100dvh - 751px),18px) 0}}@media(max-width:360px){.intro{margin:10px 0}.option{min-height:70px}.tray{gap:4px}.tray .gold{font-size:13px}.pad{padding:0 12px}.option{padding:10px}}
@media(max-width:500px){main{padding:0!important}}.poster:not(.left,.right){animation:none}
:host([hidden]){display:none!important}:host{display:block;container-type:inline-size}main{padding:0!important}article.on{display:block;width:100%;max-width:480px}section{height:auto;min-height:100%;border-radius:0;box-shadow:none;display:flex;flex-direction:column}
.top{height:69px;flex:none;padding:0 16px}.top .flex{gap:7px}.circle{width:40px;height:40px}.language{font-size:13px;letter-spacing:.5px;color:var(--gold);width:46px}
.bottom{position:static;margin:auto 17px 0;padding:14px 0 16px}.intro{margin:9px 0 16px}.intro h1{font-size:30px}.intro p{max-width:300px}.option{margin:9px 0;min-height:70px;padding:11px}.option small{font-size:12px}.option strong{font-size:15px}
.stage{height:clamp(252px,40dvh,350px);margin-top:15px}.poster{height:100%;width:auto;aspect-ratio:207/332}.dots{margin:6px 0}.caption h2{font-size:24px}.bottom .gold{margin-top:9px}.tray .gold{margin:0}.tray{margin-top:8px}.actions{margin-bottom:0}.overlay{position:relative;flex:1;min-height:100%;background:#101013bb}.overlay h1{margin:17px 0 12px}
.money{color:var(--gold);margin-left:auto;white-space:nowrap}.rowtext{flex:1}.langlist{padding:12px}.langlist b{color:var(--gold)}.balance{font-size:38px;color:var(--gold)}.admin{margin:8px auto;display:flex;gap:12px;justify-content:center}.admin button{min-height:35px}.num{white-space:nowrap}.bottom .black{height:44px}.error{padding:14px;color:#ffcf83}.catalog h1{font-size:23px}
@media(max-width:355px){.brand{font-size:18px}.brand svg{width:21px}.top{padding:0 10px}.top .flex{gap:5px}.option{padding:9px}.tray .circle{width:38px;height:38px}.tray .gold{font-size:13px}.actions{gap:14px}}
/* Keep the source frame intact. The poster extends under any spare space. */
:host(.preview){overflow:hidden;container-type:size}
:host(.preview) main,:host(.preview) article.on,:host(.preview) section{width:100%;max-width:none;height:100%;min-height:0!important}
.player{display:grid;grid-template-rows:auto minmax(0,1fr) auto;height:100%;width:100%;min-height:0;flex:1;overflow:hidden;background:#141416}
.playerHead{padding:6px 12px;display:grid;grid-template-columns:40px 1fr 40px;gap:8px;align-items:center;text-align:center}
.playerHead h1{font-size:19px;letter-spacing:-.55px;margin:0}
.playerHead p{font-size:12px;line-height:16px;margin:3px 0 0;color:#cbc7bf}
.cinema{position:relative;overflow:hidden;isolation:isolate;container-type:size;display:grid;place-items:center}
.cinema .ambient{position:absolute;inset:-10%;width:120%;height:120%;object-fit:cover;filter:blur(22px) saturate(1.12);pointer-events:none;z-index:-1}
.cinema .focus{position:absolute;inset:0;margin:auto;display:block;width:100%;height:100%;max-width:100%;max-height:100%;border-radius:0;object-fit:contain;background:transparent}
@supports(width:1cqh){.cinema .focus{width:min(100cqw,56.25cqh);height:min(100cqh,177.777778cqw)}}
.playerFoot{display:flex;align-items:center;justify-content:center;padding:8px 10px 5px;gap:9px;background:linear-gradient(#242427,#121214)}
@supports(height:1cqh){
 .playerHead{min-height:clamp(0px,calc((100cqh - 177.777778cqw - 7px)/2),88px)}
 .playerFoot{min-height:clamp(0px,calc((100cqh - 177.777778cqw + 7px)/2),95px)}
}
.playerFoot .gold{height:46px;min-width:0;flex:1;max-width:360px;font-size:14px;gap:6px;white-space:nowrap}
.playerFoot .switch{margin:0;flex:none}
.playerFoot .switch button{height:38px;font-size:13px;padding:0 13px}
.playerFoot .gold svg{width:17px}
.previewError{position:absolute;bottom:66px;left:10px;right:10px;background:#1c1c20ed;color:var(--gold);padding:12px;border-radius:15px;text-align:center}
@media(max-width:375px){.playerFoot .switch button{padding:0 10px}.playerFoot .gold{font-size:13px}.playerFoot .gold svg{display:none}.playerFoot{gap:6px;padding-inline:7px}}
@media(max-height:680px){.playerHead p{display:none}.playerHead{padding-block:3px}.playerFoot{padding-block:5px}}
</style><main><article class=on><section></section></article></main>`
const paths={heart:'M12 21 3 12C-2 5 7 0 12 6 17 0 26 5 21 12Z',up:'M5 15l7-7 7 7',down:'M5 9l7 7 7-7',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',go:'M3 12h18m-7-7 7 7-7 7',grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',help:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9a3 3 0 1 1 5 2.2Q12 12 12 14m0 3h.01',person:'M8 7a4 4 0 108 0a4 4 0 10-8 0M4 21a8 8 0 0116 0',idea:'M9 18c0-4-4-4-4-9a7 7 0 0114 0c0 5-4 5-4 9zM10 21h4',duo:'M2 4h8v16H2zM14 4h8v16h-8z',mic:'M9 6a3 3 0 016 0v6a3 3 0 01-6 0z M5 11a7 7 0 0014 0M12 18v4',x:'M5 5l14 14M5 19 19 5',expand:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',logo:'M3 19 10 5h4L7 19zM12 19l6-12 4 7-10 5z'}
const icon=x=>'<svg viewBox="0 0 24 24" fill="'+(x==='logo'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[x]+'"/></svg>',brand='<div class=brand>'+icon('logo')+'Reels</div>',B=(a,x,c='',l='')=>'<button data-a="'+a+'" class="'+c+'" '+(l?'aria-label="'+l+'"':'')+'>'+x+'</button>',circ=(a,x,l,c='')=>B(a,icon(x),'circle glass '+c,l),gold=(a,x)=>B(a,x+icon('go'),'gold'),waves=n=>'<div class=backdrop></div><svg class=waves viewBox="0 0 365 765" preserveAspectRatio="none" fill="none">'+Array.from({length:52},(_,a)=>'<path stroke="'+(a%9===0?'#ffe0a0':'#dadbdf')+'" opacity="'+(.065+.18*Math.pow(Math.cos(a/9),4))+'" stroke-width=".9" d="M-50 '+(510+a*5)+' C130 '+(194+a*9)+' 230 '+(590-a*9)+' 415 '+(n? -80+a*6:200+a*7)+'"/>').join('')+'</svg>'
const s=root.querySelector('section')
const ids=['motion_pro','explainer','expert','animation','duel','inform','zerkalo']
const styles=ids.map(id=>D.styles.find(v=>v.id===id))
const groups=[[2,0,6],[1,5,0],[4,1],[3],ids.map((_,n)=>n)].map(group=>group.filter(n=>styles[n]))
const poster=n=>(HOSTED?'guide/':'/app/guide/')+ids[n]+'/r_'+[3,3,2,1,3,0,4][n]+'.jpg'
const fav=new Set(), stack=[]
let lang=D.goldLang, view='home', topic=4, i=groups[4][0], before=false, me=null, busy=false, error='', start
let saving=Promise.resolve()
const L=(kk,ru,en)=>({kk,ru,en})[lang]
const name=n=>['Motion Pro',L('Инфографика','Инфографика','Infographics'),'Expert',L('Анимация','Анимация','Animation'),L('Дуэль','Дуэль','Duel'),L('Информ','Информ','Info'),L('Айна','Зеркало','Mirror')][n]
window.goldName=id=>ids.includes(id)?name(ids.indexOf(id)):null
const topics=()=>L(['Өзім туралы','Кеңес беру','Салыстыру','Бетімді көрсетпей','Барлық стильдер'],['Рассказать о себе','Поделиться опытом','Сравнить варианты','Снять без лица','Все стили'],['Introduce myself','Share advice','Compare options','Stay off camera','All styles'])
const subtitle=()=>L(['Оқырманмен танысу','Тәжірибе немесе талдау','Екі пікір немесе өнім','Дауыс пен анимация'],['Знакомство с подписчиками','Совет или короткий разбор','Два мнения или продукта','Только голос и анимация'],['Meet your audience','A tip or a short explanation','Two ideas or products','Voice and animation'])
const desc=n=>L(['Негізгі сөздер субтитрде ерекшеленеді','Сөзді сызбалар мен сандар толықтырады','Студия жарығы және ірі тақырыптар','Дауысыңызға сай суреттер','Екі нұсқаны қатар салыстыру','Кеңестер мен таймер','Жұмсақ жарық пен шыны панельдер'],['Главные слова выделены в субтитрах','Схемы и цифры дополняют вашу речь','Студийный свет и крупные заголовки','История в рисунках под ваш голос','Две идеи рядом для сравнения','Советы в карточках с таймером','Мягкая подсветка и стеклянные панели'],['Captions highlight key words','Charts and numbers illustrate your point','Studio lighting and bold titles','Illustrations follow your voice','Compare two ideas side by side','Tip cards and a timer','Soft lighting and glass panels'])[n]
const tips=()=>L(['Менің атым … Мен … айналысамын. Блогымда … көрсетемін.','Бастаған кезде маған осы бір кеңес жетіспеді …','Екеуін де сынап көрдім. Біріншісі … үшін, екіншісі … үшін ыңғайлы.','Сіз … білдіңіз бе? Мысал келтірейін …'],['Меня зовут … Я занимаюсь … В этом блоге я покажу …','Когда я начинал, мне не хватало одного совета …','Я попробовал оба варианта. Первый подойдёт для …, второй для …','А вы знали, что …? Вот пример …'],['My name is … I work in … Here I’ll show you …','One tip I wish I had when I started is …','I tried both. The first works for … The second works for …','Did you know …? Here’s an example …'])[topic]
const language=()=>B('languages',lang==='kk'?'KZ':lang.toUpperCase(),'glass circle language','Қазақша / Русский / English')
const favorite=()=>circ('like','heart',L('Сақтау','Сохранить','Save'),fav.has(i)?'liked':'')
const back=()=>circ('back','left',L('Артқа','Назад','Back'))
const choose=()=>gold('upload',L('Стильді таңдау','Выбрать стиль','Use this style'))
const profile=()=>L('Профиль','Профиль','Profile')
const all=()=>gold('all',L('Барлық стильдерді көру','Смотреть все стили','Explore all styles'))
const fail=()=>L('Қайта көріңіз','Попробуйте ещё раз','Please try again')
const styleRow=n=>B('pick'+n,'<img alt="" src="'+poster(n)+'"><span><strong>'+name(n)+'</strong><small>'+desc(n)+'</small></span>'+icon('right'),'option glass')
function home(){
 const tools=language()+circ('saved','heart',L('Таңдаулы','Избранное','Favorites'))+circ('help','help',L('Көмек','Помощь','Help'))
 const rows=topics().slice(0,4).map((x,n)=>!groups[n].length?'':B('topic'+n,'<span class="icon black">'+icon(['person','idea','duo','mic'][n])+'</span><span><strong>'+x+'</strong><small>'+subtitle()[n]+'</small></span>'+icon('right'),'option glass')).join('')
 const show=D.balance<=0||D.goldPaid||D.admin||me?.madeTotal>=2
 const account=show?B('profile',icon('person')+' '+profile()+' · '+D.balance,'black'):'<div class=fine>'+L('Қалған видео','Доступно видео','Videos left')+' · '+D.balance+'</div>'
 const admin=D.admin?'<div class=admin>'+B('admin',L('Әкімші','Админ-панель','Admin'),'text')+B('studio',L('Құралдар','Инструменты','Tools'),'text')+'</div>':''
 return waves(1)+'<div class=top>'+brand+'<div class=flex>'+tools+'</div></div><div class=pad><div class=intro><div class=eyebrow>'+L('Жаңа видео','Новое видео','New video')+'</div><h1>'+L('Бүгін не<br>түсіргіңіз келеді?','Что хотите<br>снять сегодня?','What would you<br>like to film?')+'</h1><p>'+L('Тақырыпты таңдаңыз, соған сай стильдерді көрсетеміз.','Выберите тему, чтобы увидеть подходящие стили.','Choose a topic to see matching styles.')+'</p></div>'+rows+'</div><div class=bottom>'+admin+account+all()+'</div>'
}
function carousel(){
 const list=groups[topic],pos=list.indexOf(i),len=list.length
 const card=d=>{
  const n=list[(pos+d+len)%len]
  if(len===2&&d&&((d<0)===(pos===0)))return ''
  return B(d<0?'prev':d?'next':'detail','<img alt="'+name(n)+'" src="'+poster(n)+'">'+(d?'':'<span class="circle glass">'+icon('expand')+'</span>'),'poster '+(d<0?'left':d?'right':''))
 }
 return waves(0)+'<div class=top>'+B('home',icon('left')+' '+L('Тақырыптар','Темы','Topics'),'glass return')+'<div class=flex>'+language()+favorite()+'</div></div><div class="pad catalog between"><h1>'+topics()[topic]+'</h1><span class=num><b>'+(pos+1)+'</b> / '+len+'</span></div><div class=stage>'+(len>1?card(-1)+card(1):'')+card(0)+'</div><div class=dots>'+(len>1?list.map(n=>B('dot'+n,'',n===i?'lit':'',name(n))).join(''):'')+'</div><div class=caption><h2>'+name(i)+'</h2><p>'+desc(i)+'</p></div><div class=bottom><div class=actions>'+B('detail',L('Бұрын / Кейін','До / После','Before / After'),'text')+(topic===4?'':B('tip',L('Не айтамын?','Что сказать?','What to say?'),'text'))+'</div><div class="tray glass">'+(len>1?circ('prev','left','‹'):'')+choose()+(len>1?circ('next','right','›'):'')+'</div></div>'
}
function screen(){
 if(view==='home')return home()
 if(view==='carousel')return carousel()
 let x=''
 if(view==='languages')x='<h1>'+L('Тіл','Язык','Language')+'</h1>'+['kk','ru','en'].map((id,n)=>B('lang'+id,['Қазақша','Русский','English'][n]+(lang===id?' ✓':''),'option glass langlist')).join('')
 if(view==='saved')x='<h1>'+L('Таңдаулы','Избранное','Favorites')+'</h1>'+([...fav].map(styleRow).join('')||'<p>'+L('Стильді сақтау үшін жүрекшені басыңыз.','Нажмите на сердце, чтобы сохранить стиль.','Tap the heart to save a style.')+'</p>'+all())
 if(view==='tip')x='<h1>'+topics()[topic]+'</h1><div class="quote glass"><div class=eyebrow>'+L('Осылай бастаңыз','Начните так','Try this opening')+'</div><br>'+tips()+'</div>'+gold('back',L('Стильдерге өту','К стилям','Back to styles'))
 if(view==='help')x='<h1>'+L('Қалай бастаймын?','Как начать?','How to start')+'</h1><p>'+L('Тақырыпты таңдаңыз. Стильдерді жанға сырғытып көріңіз. Үлгіні басып, монтажға дейінгі және кейінгі видеоны салыстырыңыз.','Выберите тему. Листайте стили влево или вправо. Нажмите на пример и сравните видео до и после монтажа.','Choose a topic. Swipe to browse styles and tap a preview to compare the original with the edit.')+'</p><p>'+L('Стильді таңдаған соң файлды жүктеңіз. Дайын видео Telegram-ға келеді.','Выберите стиль и загрузите файл. Готовое видео придёт в Telegram.','Choose a style and upload your file. Your edit will arrive in Telegram.')+'</p>'+all()
 if(view==='detail'){
  const item=styles[i],kind=before?'before':'after'
  const still=item[kind]?demoUrl(item.id,kind+'.jpg'):poster(i)
  const media=item[kind]
    ? '<video class="focus" controls playsinline preload="metadata" poster="'+still+'" src="'+demoUrl(item.id,kind+'.mp4')+'"></video>'
    : '<img class="focus" alt="'+name(i)+'" src="'+still+'">'
  const toggle=item.before&&item.after
    ? '<div class="glass switch">'+B('before',L('Бұрын','До','Before'),before?'selected':'')+B('after',L('Кейін','После','After'),!before?'selected':'')+'</div>'
    : ''
  return '<div class="player"><div class="playerHead">'+back()+'<div><h1>'+name(i)+'</h1><p>'+desc(i)+'</p></div>'+favorite()+'</div>'
    +'<div class="cinema"><img class="ambient" alt="" src="'+still+'">'+media+'</div>'
    +'<div class="playerFoot">'+toggle+choose()+'</div></div>'
 }
 if(view==='profile'){
  const plan=x=>lang==='en'?({mini:'Mini',start:'Start',pro:'Pro',premium:'Premium'}[x.id]||x.name):x.name
  x='<h1>'+profile()+'</h1><div class="quote glass">'+L('Видео балансы','Баланс видео','Video balance')+'<div class=balance>'+D.balance+'</div>'+L('Жасалған видео','Готовых видео','Videos made')+' · '+(me?.madeTotal??'…')+'</div><h2>'+L('Тариф таңдау','Выберите тариф','Choose a plan')+'</h2><p>'+L('Төлем туралы ақпарат чатқа келеді.','Реквизиты придут в чат.','Payment instructions will arrive in the chat.')+'</p>'+D.tariffs.map((x,n)=>B('pay'+n,'<span class=rowtext><strong>'+esc(plan(x))+'</strong><small>'+x.videos+' '+L('видео','видео',x.videos===1?'video':'videos')+'</small></span><b class=money>'+money(x.price)+'</b>'+icon('right'),'option glass')).join('')
 }
 return waves(1)+'<div class=overlay><div class=between>'+back()+brand+(view==='detail'?favorite():view==='languages'?'<span></span>':language())+'</div>'+x+'</div>'
}
function draw(){
 s.querySelector('video')?.pause()
 host.classList.toggle('preview',view==='detail')
 s.innerHTML=screen()+(error?'<div class="previewError">'+esc(error)+'</div>':'')
 host.scrollTop=0
 // Sample only a tiny copy for the margins. The original video remains uncropped.
 const video=s.querySelector('.cinema video')
 if(video){
  const ambient=document.createElement('canvas')
  ambient.width=36;ambient.height=64;ambient.className='ambient'
  const ctx=ambient.getContext('2d')
  video.before(ambient)
  video.ontimeupdate=()=>{
   if(ctx&&video.readyState>=2&&video.isConnected){
    try{ctx.drawImage(video,0,0,36,64)}catch{video.ontimeupdate=null}
   }
  }
 }

}
function go(v){stack.push([view,topic,i,before]);view=v;before=false}
function pop(){[view,topic,i,before]=stack.pop()||['home',4,groups[4][0],false]}
async function account(){
 if(view!=='profile')go('profile')
 draw()
 const r=await api('/api/profile',{token:D.token})
 if(r.ok){me=r.me;D.balance=me.left}else error=fail()
 if(view==='profile')draw()
}
function localize(){
 document.documentElement.lang=lang
 D.lang=lang
 T={...D.t,app_uploading:L('Видео жүктелуде','Видео загружается','Uploading video'),app_cancel:L('Тоқтату','Отмена','Cancel'),app_keep_open:L('Қолданбаны жаппаңыз','Не закрывайте приложение','Keep this screen open'),app_left:L('қалды','осталось','left'),app_failed:fail(),app_too_big:L('Файл тым үлкен','Файл слишком большой','File too large'),app_back:L('Артқа','Назад','Back'),app_other_video:L('Басқа видео','Другое видео','Choose another video'),app_accepted:L('Видео қабылданды','Видео принято','Video received'),app_accepted_text:L('Дайын видео чатқа келеді.','Готовое видео придёт в чат.','Your edit will arrive in the chat.'),app_to_chat:L('Чатқа оралу','Вернуться в чат','Back to chat')}
}
window.goldFailure=r=>{
 if(host.hidden)return false
 if(r.need==='tariffs'){D.balance=0;account()}else{error=fail();draw()}
 return true
}
async function act(q){
 if(busy)return
 error=''
 const n=Number(q.slice(-1)),list=groups[topic]
 if(q==='languages')go(q)
 else if(q.startsWith('lang')){
  lang=q.slice(4);localize();pop()
  const selected=lang
  saving=saving.then(()=>api('/api/gold/language',{token:D.token,lang:selected})).then(r=>{if(!r.ok&&selected===lang){error=fail();draw()}})
 }else if(q==='profile')return account()
 else if(q==='admin'&&D.admin)return openAdmin()
 else if(q==='studio'&&D.admin){if(typeof enterStudio==='function')enterStudio();host.hidden=true;studio.hidden=false;stop();return}
 else if(q.startsWith('pay')){
  busy=true
  await saving
  const r=await api('/api/tariff',{token:D.token,id:D.tariffs[Number(q.slice(3))].id})
  busy=false;payResult(r);return
 }else if(q==='upload'){
  if(D.balance<=0)return account()
  s.querySelector('video')?.pause()
  busy=true
  try{await saving;pick(styles[i]);await $('send').onclick()}catch{error=fail();draw()}finally{busy=false}
  return
 }else if(q==='home'){stack.length=0;view='home'}
 else if(q==='all'||q.startsWith('topic')){
  stack.length=0;topic=q==='all'?4:n;i=groups[topic][0];view='carousel'
 }else if(q==='prev'||q==='next'||q.startsWith('dot')){
  i=q.startsWith('dot')?n:list[(list.indexOf(i)+(q==='prev'?-1:1)+list.length)%list.length]
 }else if(q==='before'||q==='after')before=q==='before'
 else if(q==='like'){
  fav.has(i)?fav.delete(i):fav.add(i)
  s.querySelector('[data-a=like]').classList.toggle('liked',fav.has(i));return
 }else if(q==='back')pop()
 else if(q.startsWith('pick')){go('detail');i=n}
 else go(q)
 draw()
}
s.onclick=e=>{const b=e.target.closest('[data-a]');if(b){haptic();act(b.dataset.a)}}
s.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true})
s.addEventListener('touchend',e=>{
 if(!start||view!=='carousel')return
 const end=e.changedTouches[0],dx=start.clientX-end.clientX,dy=start.clientY-end.clientY
 if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy))act(dx>0?'next':'prev')
 start=null
},{passive:true})
const theme=document.createElement('style')
theme.textContent=`
body.goldMode #pgGuide .gres,body.goldMode #pgGuide .gchip,body.goldMode #pgGuide .gttl{white-space:normal;overflow-wrap:anywhere;max-width:100%}
body.goldMode #pgGuide .gside{overflow:auto}
body.goldMode .pg,body.goldMode #pgGuide{background:radial-gradient(ellipse at 95% 5%,#464447,transparent 47%),#101113}
body.goldMode .pg .glass,body.goldMode .pnTile,body.goldMode .pnCard,body.goldMode #pgGuide .grow{background:linear-gradient(130deg,#ffffff1e,#ffffff08);border:1px solid #ffffff33;box-shadow:inset 0 1px 1px #fff4,0 8px 20px #0003}
body.goldMode .pg .pnB.gold,body.goldMode #pgGuide .gsend,body.goldMode .cta{background:linear-gradient(108deg,#c79749,#ffebbd,#d7a659);color:#19140d}
body.goldMode .pg .pnTile b,body.goldMode .pg h4{color:#f1ce92}
#goldReturn{position:absolute;top:calc(var(--top) + 60px);left:12px;z-index:6;border-radius:22px;padding:10px 16px;background:#141416c9;color:#ffdc98;border:1px solid #fff5}
`
const studio=document.createElement('button')
studio.id='goldReturn';studio.textContent='‹ Reels';studio.hidden=true
studio.onclick=()=>{stop();showPod(false);document.body.classList.remove('studioOpen');host.hidden=false;studio.hidden=true}
localize();draw()
document.head.append(theme)
document.body.classList.add('goldMode')
$('app').append(host)
if(D.admin)$('app').append(studio)
document.addEventListener('visibilitychange',async()=>{
 if(document.hidden){s.querySelector('video')?.pause();return}
 if(view==='home'||view==='profile'){
  const r=await api('/api/profile',{token:D.token})
  if(r.ok&&(view==='home'||view==='profile')){me=r.me;D.balance=me.left;draw()}
 }
})
const resize=()=>{s.style.minHeight=host.clientHeight+'px'}
if(window.ResizeObserver)new ResizeObserver(resize).observe(host)
else window.addEventListener('resize',resize)
resize()
if($('launch'))$('launch').hidden=true
})()
