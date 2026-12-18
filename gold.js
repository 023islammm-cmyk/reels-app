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
 
main{padding:20px 0}article{width:min(100%,390px)}section:has(.collectionTabs){overflow:clip}.bottom [data-a=admin],.bottom [data-a=profile]{min-height:50px;margin-bottom:9px}.bottom:has([data-a=admin]),.bottom:has([data-a=profile]){position:sticky;bottom:0;background:linear-gradient(transparent,#101113ec 24%,#101113);z-index:5;padding-bottom:5px}.return{padding:11px 16px 11px 10px;font-size:14px}.return svg{width:18px}.hidden{display:none}.dots{height:20px;margin:10px 0}.dots button{position:relative}.dots button:before{content:'';position:absolute;inset:-10px -3px}.catalog h1{font-size:clamp(21px,6.4vw,26px)}.num{flex:none}.actions{gap:28px;margin-bottom:6px}.actions .text{font-size:14px}.poster:not(.left,.right){animation:appear .26s ease-out}@keyframes appear{from{opacity:.55;translate:0 5px}}@media(max-width:500px){main{padding:0}article.on{width:100%}section{border-radius:0;height:max(750px,100dvh);box-shadow:none}.stage{height:clamp(335px,calc(100dvh - 430px),430px)}.poster{height:100%;width:auto;aspect-ratio:207/332}.intro{margin:clamp(15px,calc(100dvh - 750px),54px) 0 24px}.option{margin:clamp(10px,calc(100dvh - 751px),18px) 0}}@media(max-width:360px){.intro{margin:10px 0}.option{min-height:70px}.tray{gap:4px}.tray .gold{font-size:13px}.pad{padding:0 12px}.option{padding:10px}}
@media(max-width:500px){main{padding:0!important}}.poster:not(.left,.right){animation:none}
:host([hidden]){display:none!important}:host{display:block;container-type:inline-size}main{padding:0!important}article.on{display:block;width:100%;max-width:480px}section{height:auto;min-height:100%;border-radius:0;box-shadow:none;display:flex;flex-direction:column}
.top{height:69px;flex:none;padding:0 16px}.top .flex{gap:7px}.circle{width:40px;height:40px}.language{font-size:13px;letter-spacing:.5px;color:var(--gold);width:46px}
.bottom{position:static;margin:auto 17px 0;padding:14px 0 16px}.intro{margin:9px 0 16px}.intro h1{font-size:30px}.intro p{max-width:300px}.option{margin:9px 0;min-height:70px;padding:11px}.option small{font-size:12px}.option strong{font-size:15px}
.stage{height:clamp(252px,40dvh,350px);margin-top:15px}.poster{height:100%;width:auto;aspect-ratio:207/332}.dots{margin:6px 0}.caption h2{font-size:24px}.bottom .gold{margin-top:9px}.tray .gold{margin:0}.tray{margin-top:8px}.actions{margin-bottom:0}.overlay{position:relative;flex:1;min-height:100%;background:#101013bb}.overlay h1{margin:17px 0 12px}
.money{color:var(--gold);margin-left:auto;white-space:nowrap}.rowtext{flex:1}.langlist{padding:12px}.langlist b{color:var(--gold)}.balance{font-size:38px;color:var(--gold)}.num{white-space:nowrap}.bottom .black{height:44px}.error{padding:14px;color:#ffcf83}.catalog h1{font-size:23px}
@media(max-width:355px){.brand{font-size:18px}.brand svg{width:21px}.top{padding:0 10px}.top .flex{gap:5px}.option{padding:9px}.tray .circle{width:38px;height:38px}.tray .gold{font-size:13px}.actions{gap:14px}}
/* Keep the source frame intact. The poster extends under any spare space. */
:host(.preview){overflow:hidden;container-type:size}
:host(.preview) main,:host(.preview) article.on,:host(.preview) section{width:100%;max-width:none;height:100%;min-height:0!important}
.player{display:grid;grid-template-rows:auto minmax(0,1fr) auto;height:100%;width:100%;min-height:0;flex:1;overflow:hidden;background:#141416}
.playerHead{padding:6px 12px;display:grid;grid-template-columns:auto minmax(0,1fr) 40px;gap:8px;align-items:center;text-align:center}
.playerHead .return{font-size:12px;padding:9px 10px 9px 5px}.playerHead h1{font-size:19px;letter-spacing:-.55px;margin:0}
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
.collectionTabs{margin:4px 16px 0;width:auto;flex:none}
.collectionTabs button{font-size:14px;flex:1;padding:0 2px;height:39px}
h1.head{font-size:clamp(22px,6.65cqw,29px);letter-spacing:-.95px;margin:clamp(15px,3dvh,27px) 16px clamp(15px,2.7dvh,25px);text-align:center;text-wrap:balance}
h1.head.sub{margin:10px 20px 19px}
.groups{display:grid;padding:0 16px;gap:14px}
.group{display:block;text-align:left;position:relative;min-width:0;overflow:hidden;border-radius:24px;isolation:isolate}
.group.premium{background:radial-gradient(ellipse at 85% 115%,#bf8e4854,transparent 68%),linear-gradient(120deg,#483d30,#18171a 58%)}
.group.premium:after{background:linear-gradient(125deg,#ffe8b6,#a5753988 47%,#ffda8d 90%)}
.premium .name{color:#ffe1ab}
.name{font-size:clamp(16px,4.9cqw,21px);font-weight:600;line-height:1.14;letter-spacing:-.44px}
.number{color:#dfdcdc;display:block;font-size:13px;font-weight:400;margin-top:8px}
.premium .number{color:var(--gold)}
.cover{position:relative;display:block;background:#232323;overflow:hidden;isolation:isolate}
.cover img,.cover video{position:absolute;width:100%;height:100%;inset:0;object-fit:cover;display:block;pointer-events:none}
.cover video{opacity:0;transition:opacity .32s}
.cover.lit video{opacity:1}
.cover:after{content:'';position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px #fff3,inset 0 1px 1px #fff3;pointer-events:none}
.arrow{display:grid;place-items:center;color:var(--gold);flex:none}
.arrow svg{width:17px;height:17px}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.v3{grid-template-columns:1fr 1fr;gap:11px}
.v3 .group{display:flex;align-items:end;height:clamp(168px,25dvh,258px);padding:14px}
.v3 .cover{position:absolute;inset:0;z-index:-2}
.v3 .cover:after{background:linear-gradient(transparent 34%,#111114dd 64%,#0b0b0cf7 95%);box-shadow:none}
.v3 .number{margin-top:5px}
.v3 .group.premium{grid-column:span 2;height:clamp(140px,19dvh,203px);align-items:center;padding:0 18px;background:linear-gradient(100deg,#413426,#1f1c1b 45%,#211f20)}
.v3 .premium .copy{width:54%}
.v3 .group:not(.premium) .cover img,.v3 .group:not(.premium) .cover video{object-position:center top}
.v3 .group[data-a="more3"]{background:linear-gradient(105deg,#302d28,#17191c 49%,#15191f)}
.v3 .group[data-a="more3"] .cover:after{background:linear-gradient(90deg,#18191c 0%,#18191c85 22%,transparent 60%),linear-gradient(transparent 74%,#0009)}
.v3 .group[data-a="more3"] .cover img,.v3 .group[data-a="more3"] .cover video{object-position:center 34%}
.v3 .premium .name{font-size:clamp(16px,5.1cqw,22px)}
.v3 .premium .cover{left:43%}
.v3 .premium .cover:after{background:linear-gradient(90deg,#201c1a 0%,#201c1a7a 20%,transparent 64%),linear-gradient(transparent 70%,#0009)}
.v3 .premium .cover img,.v3 .premium .cover video{object-position:center 40%}
.v3 .arrow{position:absolute;right:10px;bottom:10px;background:#1118;backdrop-filter:blur(15px);box-shadow:inset 0 0 0 1px #fff4;width:29px;height:29px;border-radius:50%}
.v3 .group[data-a="more4"]{height:clamp(175px,23dvh,232px);background:radial-gradient(ellipse at 82% 43%,#844c5070,transparent 53%),linear-gradient(112deg,#422f31,#21191e 57%,#251d20)}
.v3 .group[data-a="more4"] .name{color:#ffe0d2}
.v3 .group[data-a="more4"] .number{color:#f3c3b4}
.v3 .group[data-a="more4"] .cover{inset:0 12% 0 auto;height:100%;width:auto;aspect-ratio:9/16;box-shadow:0 1px 24px #170d1190}
.v3 .group[data-a="more4"] .cover:after{background:linear-gradient(transparent 82%,#27151a63)}
.v3 .group[data-a="more4"] .copy{width:53%}
.v3 .group[data-a="more4"] .arrow{background:linear-gradient(125deg,#eca891,#ffe7d9,#d09e8c)}
.v3 .premium .arrow{background:linear-gradient(125deg,#e8b96c,#ffedc4,#dfae5f);color:#17100a}
.grid{padding:0 13px;row-gap:13px}
.entry{min-width:0;display:flex;flex-direction:column;align-items:stretch;position:relative}
.entry .cover{width:100%;aspect-ratio:9/16;border-radius:16px}
.entry .label{font-size:clamp(11px,3.4cqw,15px);line-height:1.15;letter-spacing:-.18px;margin:6px 0 0;text-wrap:balance}
.grid3{gap:5px}
.grid3 .label{border:0;background:linear-gradient(transparent,#080808ed);backdrop-filter:none;left:0;right:0;bottom:0;border-radius:0 0 15px 15px;padding:29px 2px 10px}
.entry .liked{position:absolute;right:5px;top:5px;display:flex;background:#151519aa;border-radius:50%;padding:5px}
.entry .liked svg{width:13px;height:13px}
.showcase{margin:3px 15px 12px;display:flex;align-items:center;justify-content:space-between;font-size:18px;letter-spacing:-.4px}
.showcase small{font-size:13px;color:var(--gold);font-weight:500}
[data-library="4"] .grid3 .label{color:#ffebdb;letter-spacing:.05px;font-weight:600;padding:28px 2px 11px;background:linear-gradient(transparent,#201116e6 68%,#1b1115f5)}
[data-library="4"] .showcase small{color:#f6c5ae}
.grid+.showcase{margin-top:22px}

.library{margin:0;gap:0}.library h1.head{margin:clamp(15px,3dvh,27px) 16px clamp(15px,2.7dvh,25px)}
.collection{padding-bottom:25px}.grid+.grid{margin-top:6px}
.grid3 .label{position:absolute;line-height:1.16;letter-spacing:-.15px;font-size:clamp(11px,3.2cqw,14px);text-shadow:0 1px 3px #0009}
.cover video{transition:opacity .22s;pointer-events:none}
@container(max-width:355px){.groups{padding:0 10px}.v3 .group{padding:10px}.grid{padding:0 8px;gap:7px}.top{padding:0 11px}.top .flex{gap:5px}}
.slideNum{min-width:145px;color:var(--gold);text-align:center;font-size:14px}
@media(max-width:365px){.collectionTabs button{font-size:13px}.library h1{font-size:24px}}
@media(max-height:740px){.library{gap:7px;margin-top:13px}.library h1{font-size:22px}.top{height:57px}}
.billing{margin:auto;width:min(100%,420px);text-align:left;padding-bottom:18px}
.billing h1{text-align:left;letter-spacing:-.8px}
.billing p,.payNote{font-size:14px;color:#dfdcd9;line-height:1.43;margin:13px 0}
.selectedStyle,.planCard{display:flex;align-items:center;gap:13px}
.selectedStyle img{width:42px;height:60px;object-fit:cover;border-radius:8px}
.selectedStyle strong,.planCard strong{display:block;font-size:17px;line-height:1.24}
.billing small{font-size:12px;color:#cccbca;display:block;line-height:1.35;margin-top:4px}
.selectedStyle small{margin:0 0 3px}
.packages{display:grid;gap:10px;margin:18px 0}
.planCard{width:100%;min-height:77px;padding:13px 15px;border-radius:20px;text-align:left;gap:9px}
.planCard:active{background:#dfb57626}
.planPrice{margin-left:auto;text-align:right}
.planPrice strong{color:#ffda98;font-size:19px;white-space:nowrap;font-variant-numeric:tabular-nums}
.planCard svg{width:15px;height:15px;color:var(--gold);flex:none}
.payNote{color:#bcb7b2;font-size:13px}
@media(max-width:355px){.planCard{padding:11px;gap:6px}.planPrice strong{font-size:17px}.billing small{font-size:11px}}

</style><main><article class=on><section></section></article></main>`
const paths={heart:'M12 21 3 12C-2 5 7 0 12 6 17 0 26 5 21 12Z',up:'M5 15l7-7 7 7',down:'M5 9l7 7 7-7',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',go:'M3 12h18m-7-7 7 7-7 7',grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',help:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9a3 3 0 1 1 5 2.2Q12 12 12 14m0 3h.01',person:'M8 7a4 4 0 108 0a4 4 0 10-8 0M4 21a8 8 0 0116 0',idea:'M9 18c0-4-4-4-4-9a7 7 0 0114 0c0 5-4 5-4 9zM10 21h4',duo:'M2 4h8v16H2zM14 4h8v16h-8z',mic:'M9 6a3 3 0 016 0v6a3 3 0 01-6 0z M5 11a7 7 0 0014 0M12 18v4',x:'M5 5l14 14M5 19 19 5',expand:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',logo:'M3 19 10 5h4L7 19zM12 19l6-12 4 7-10 5z'}
const icon=x=>'<svg viewBox="0 0 24 24" fill="'+(x==='logo'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[x]+'"/></svg>',brand='<div class=brand>'+icon('logo')+'Reels</div>',B=(a,x,c='',l='')=>'<button data-a="'+a+'" class="'+c+'" '+(l?'aria-label="'+l+'"':'')+'>'+x+'</button>',circ=(a,x,l,c='')=>B(a,icon(x),'circle glass '+c,l),gold=(a,x)=>B(a,x+icon('go'),'gold'),waves=n=>'<div class=backdrop></div><svg class=waves viewBox="0 0 365 765" preserveAspectRatio="none" fill="none">'+Array.from({length:52},(_,a)=>'<path stroke="'+(a%9===0?'#ffe0a0':'#dadbdf')+'" opacity="'+(.065+.18*Math.pow(Math.cos(a/9),4))+'" stroke-width=".9" d="M-50 '+(510+a*5)+' C130 '+(194+a*9)+' 230 '+(590-a*9)+' 415 '+(n? -80+a*6:200+a*7)+'"/>').join('')+'</svg>'
const s=root.querySelector('section')
const ids=['motion_pro','explainer','expert','animation','duel','inform','zerkalo']
// Blog entries stay read-only until the server offers the corresponding style.
const blog=[["M01", "Жылы сөз", "Тёплые слова", "Warm words", "Қою әріп, алтын екпін", "Крупный шрифт и золото", "Bold gold accents"],
 ["M02", "Қимыл", "Движение", "Movement", "Жасыл маркер сөзбен ілеседі", "Лаймовый маркер по словам", "Lime word tracking"],
 ["M03", "Бірінші бет", "Первая страница", "Front page", "Ақшыл қағаз, қызыл жиек", "Бумага с красным краем", "Paper and red trim"],
 ["M04", "Дауыс", "Голос", "Voice", "Жұмсақ өрік реңкі", "Мягкий абрикосовый акцент", "Soft apricot highlights"],
 ["M05", "Кідіріс", "Пауза", "Pause", "Сол жақтағы жіңішке сызық", "Строка слева с подчёркиванием", "Left-aligned fine rule"],
 ["M06", "Уақыт өлшемі", "Мера времени", "Time scale", "Қою көк фонда мыс реңкі", "Медь на тёмно-синем", "Copper on navy"],
 ["M07", "Іспен көрсету", "На деле", "In action", "Көк сызық сөзбен жылжиды", "Голубая линия за речью", "Blue word underline"],
 ["M08", "Өнеге", "Пример", "Example", "Көлбеу қаріп, жұқа сызық", "Курсив и тонкая линия", "Italic with a fine rule"],
 ["M09", "Қайталап көр", "Повтори", "Repeat", "Сары маркер, ірі әріптер", "Жёлтый маркер и прописные", "Yellow marker in caps"],
 ["M10", "Бір сәт", "Момент", "A moment", "Көгілдір екпін, анық әріптер", "Чёткий шрифт с бирюзой", "Crisp turquoise type"],
 ["W01", "Орта", "Окружение", "Circle", "Кітап қарпі, алтын сызық", "Книжный шрифт, золотая черта", "Book type and a gold rule"],
 ["W02", "Сиямен", "Чернила", "Ink", "Қолтаңба, нәзік қызғылт түс", "Рукопись в розовых тонах", "Rose handwriting"],
 ["W03", "Диалог", "Диалог", "Dialogue", "Күлгін жиек, ашық мәтін", "Сиреневый край и светлый текст", "Lilac edge and light type"],
 ["W04", "Үйдегі тәртіп", "Порядок дома", "Home routine", "Ақшыл фонда қоңыр жазу", "Тёмный текст на кремовом", "Dark type on cream"],
 ["W05", "Жеке тәжірибе", "Личный опыт", "My story", "Биік әріптер, жылы екпін", "Высокие буквы и тёплый акцент", "Tall warm lettering"],
 ["W06", "Сатира", "Сатира", "Satire", "Бал түсті маркер", "Медовый маркер", "Honey marker"],
 ["W07", "Асүй", "Кухня", "Kitchen", "Жалбыз түсті сызық", "Мятное подчёркивание", "Mint underline"],
 ["W08", "Ішкі дауыс", "Внутренний голос", "Inner voice", "Жұмсақ көлбеу әріп", "Мягкий курсив", "Gentle italics"],
 ["W09", "Үш әңгіме", "Три истории", "Three stories", "Жасыл фонда ірі әріптер", "Прописные на зелёном", "Caps on deep green"],
 ["W10", "Баспа", "Печать", "Print", "Сол жақтағы кітап мәтіні", "Книжная строка слева", "Left-aligned book type"],
 ["A11", "Інжу", "Жемчуг", "Pearl", "Інжу мен нәзік алтын жазу", "Жемчуг и золотые акценты", "Pearls and golden accents"], ["A12", "Ай сәулесі", "Лунный свет", "Moonlight", "Ай сәулесі мен жұмсақ көлбеу әріп", "Лунный свет и мягкий курсив", "Moonlight and soft italics"], ["A13", "Күнделік", "Дневник", "Diary", "Қағаз беті мен маржан түсті екпін", "Бумага и коралловые акценты", "Paper and coral accents"], ["A14", "Зәйтүн", "Олива", "Olive", "Зәйтүн жапырағы мен дөңгелек әріп", "Листья оливы и округлый шрифт", "Olive leaves and rounded type"], ["A15", "Көкжиек", "Горизонт", "Horizon", "Көгілдір сызықтар мен кеңістік", "Голубые линии и перспектива", "Blue lines and perspective"], ["A16", "Жібек", "Шёлк", "Silk", "Жібек иірімі мен жылы реңк", "Шёлковые линии и тёплый тон", "Silk ribbons and warm tones"], ["A17", "Жаңғырық", "Эхо", "Echo", "Күлгін толқындар мен анық жазу", "Сиреневые волны и чёткий текст", "Lilac ripples and crisp type"], ["A18", "Қанат", "Крылья", "Wings", "Қолтаңба мен көбелек қанаты", "Рукопись и крылья бабочки", "Handwriting and butterfly wings"], ["A19", "Сахна", "Сцена", "Stage", "Сахна жарығы мен биік әріп", "Свет сцены и высокий шрифт", "Spotlight and tall type"], ["A20", "Алтын жіп", "Золотая нить", "Gold thread", "Алтын жіп пен кітап қарпі", "Золотая нить и книжный шрифт", "Golden thread and book type"],
 ["P11", "Уақыт", "Время", "Time", "Сағат пен уақыт аралығы", "Часы и отрезки времени", "Clock and time spans"],
 ["P12", "Астар", "Подтекст", "Subtext", "Кідіріс пен жауап екпіні", "Акцент на паузе и ответе", "Pauses and replies"],
 ["P13", "Қимыл сызбасы", "Схема движения", "Action plan", "Әр қадамға жеке сызба", "Схемы действий по шагам", "Step-by-step diagrams"],
 ["P14", "Ықпал", "Влияние", "Influence", "Ойларды жалғайтын сызықтар", "Связи между мыслями", "Links between ideas"],
 ["P15", "Сөз бен іс", "Слово и дело", "Words and deeds", "Екі ойды қатар салыстыру", "Сопоставление двух идей", "Side-by-side contrast"],
 ["P16", "Шежіре", "Хроника", "Chronicle", "Мұрағат қағазы мен сия", "Архивная бумага и чернила", "Archive paper and ink"],
 ["P17", "Тәжірибе", "Эксперимент", "Experiment", "Сұрақ пен ойлану сәті", "Вопрос и пауза на размышление", "A question and time to reflect"],
 ["P18", "Қаржы тілі", "Язык финансов", "Money matters", "Сома мен ақша қозғалысы", "Суммы и движение денег", "Amounts and money flow"],
 ["P19", "Әкеге хат", "Письмо отцу", "Letter to Dad", "Қолжазба және ой екпіні", "Рукописные акценты", "Handwritten emphasis"],
 ["P20", "Бір ауыз сөз", "Одно слово", "One word", "Тірек сөздің өзгеруі", "Смена ключевых слов", "Evolving keywords"],
 ["J11", "Раушан", "Роза", "Rose", "Журнал мұқабасы мен нәзік дәйексөз", "Журнальная обложка и нежные цитаты", "Magazine cover and soft quotes"],
 ["J12", "Сырлы хат", "Личное письмо", "Love Letter", "Қолжазба тақырып пен сөз екпіні", "Рукописный заголовок и акценты", "Handwriting and word accents"],
 ["J13", "Ақ фарфор", "Белый фарфор", "Porcelain", "Жіңішке әріп пен ашық өріс", "Тонкие буквы и светлые поля", "Fine lettering and pale panels"],
 ["J14", "Шілтер", "Кружево", "Lace", "Нәзік сопақша мен көлбеу жазу", "Тонкий овал и курсив", "Fine oval and italic type"],
 ["J15", "Бал реңкі", "Медовый тон", "Honey", "Жылы реңк пен өрнекті атау", "Тёплая палитра и фигурный заголовок", "Warm tones and a decorative title"],
 ["J16", "Күміс нұр", "Серебряный свет", "Silver Light", "Ақ-қара портрет пен ірі әріп", "Монохромный портрет и крупный шрифт", "Monochrome portrait and bold type"],
 ["J17", "Бордо", "Бордо", "Bordeaux", "Сән журналы мен шарап түсті екпін", "Модная обложка и бордовые акценты", "Fashion cover and burgundy accents"],
 ["J18", "Жұпаргүл", "Сирень", "Lilac", "Жұмсақ күлгін реңк пен жарық доғасы", "Лиловые тона и дуга света", "Lilac hues and a soft arc"],
 ["J19", "Даршын", "Корица", "Cinnamon", "Иілген жазу мен жылы реңктер", "Плавные буквы и тёплые оттенки", "Curved letters and warm tones"],
 ["J20", "Алтын ою", "Золотой узор", "Gold Filigree", "Алтын доға мен қазақы ою", "Золотая арка и казахский орнамент", "Gold arch and Kazakh ornament"],
 ["M11", "Кітап құны", "Ценность книги", "Book value", "Кино реңкі мен алтын тақырып", "Кинематографичный свет и золотой титр", "Amber film titles"],
 ["M12", "Сөз бен іс", "Слово и дело", "Words and deeds", "Қозғалмалы ірі әріптер", "Крупная кинетическая типографика", "Giant kinetic type"],
 ["M13", "Тартылыс", "Притяжение", "Gravity", "Жұлдыздар мен орбита", "Звёзды и орбита", "Stars and orbit"],
 ["M14", "Әке ізі", "След отца", "Legacy", "Естелік пен кинопленка", "Архивная киноплёнка", "Archive film"],
 ["M15", "Цифрлық егіз", "Цифровой двойник", "Digital twin", "Жарық сканері мен тор", "Световой сканер и сетка", "Scanning light and mesh"],
 ["M16", "Миллион", "Миллион", "Million", "Көлемді сандар мен деректер", "Объёмные цифры и данные", "Numbers and data"],
 ["M17", "Ана", "Мама", "Mother", "Ақ-қара портрет пен күміс әріп", "Монохром и серебро", "Monochrome and silver"],
 ["M18", "Сахна", "Сцена", "Stage", "Сахна жарығы мен перде", "Театральный свет и занавес", "Spotlight and curtains"],
 ["M19", "Тұлға", "Личность", "Portrait", "Журнал беті мен қызыл екпін", "Журнальная полоса с красным акцентом", "Magazine layout with scarlet accents"],
 ["M20", "Тереңдік", "Глубина", "Depth", "Кеңістікке енетін жазу", "Текст с эффектом глубины", "Perspective titles"]]
const commonCount=ids.length
ids.push(...blog.map(([code])=>'blog2_'+code.toLowerCase()))
// Demo media are independently available from the list of orderable styles.
const blogSources={"P11": 3, "P12": 1, "P13": 2, "P14": 3, "P15": 2, "P16": 3, "P17": 2, "P18": 1, "P19": 2, "P20": 1,"M01": 1, "M02": 2, "M03": 3, "M04": 1, "M05": 1, "M06": 3, "M07": 2, "M08": 3, "M09": 2, "M10": 3, "W01": 5, "W02": 9, "W03": 4, "W04": 6, "W05": 8, "W06": 4, "W07": 7, "W08": 9, "W09": 5, "W10": 8}
const blogClips=new Set(blog.map(([code])=>'blog2_'+code.toLowerCase()))
function previewURL(n,kind,ext){
 const source=blogSources[entry(n)?.[0]]
 return demoUrl(source&&kind==='before'?'blog_source'+source:ids[n],kind+'.'+ext)
}
const styles=ids.map(id=>{
 const live=D.styles.find(v=>v.id===id)
 return blogClips.has(id)?{...(live||{id,previewOnly:true}),before:true,after:true}:live
})
const groups=[[2,0,6],[1,5,0],[4,1],[3],Array.from({length:commonCount},(_,n)=>n)].map(group=>group.filter(n=>styles[n]))
const shelves=['M','W','A','P','J'].map(letter=>blog.flatMap(([code],n)=>code[0]===letter?[commonCount+n]:[]))
const entry=n=>blog[n-commonCount]
function poster(n){
 const code=entry(n)?.[0],base=HOSTED?'guide/':'/app/guide/'
 return code?base+'blog2_'+code[0].toLowerCase()+'/r_'+(Number(code.slice(1))-('APJ'.includes(code[0])?11:1))+'.jpg'
            :base+ids[n]+'/r_'+[3,3,2,1,3,0,4][n]+'.jpg'
}
let shared=false
const offsets={}
const shelfTitle=row=>row===4?L('Қыздарға арналған эстетикалық блог','Эстетичный блог для девушек','Aesthetic blog for women'):row===3?L('Ерлерге арналған премиум дизайн','Премиум-дизайн для мужчин','Premium design for men'):row===2?L('Қыздарға арналған премиум дизайн','Премиум-дизайн для девушек','Premium design for women'):row?L('Қыздарға арналған','Для девушек','For women'):L('Ерлерге арналған блог','Мужской блог','Men’s blog')
const sharedLabel=()=>L('Ортақ стильдер','Общие стили','Shared styles')
function tileMedia(n,trailer=false){
 const cover='<img alt="" src="'+poster(n)+'">'
 if(!blogClips.has(ids[n]))return cover
 return cover+'<video muted loop playsinline preload="none" aria-hidden="true" disablepictureinpicture data-loop="'+demoUrl(trailer?(entry(n)?.[0][0]==='M'?'blog2_m_trailer':'blog2_j_trailer'):ids[n]+'_loop','after.mp4')+'"></video>'
}
// Only the visible row's current preview is active. Keep the poster if autoplay is unavailable.
let rotation=0, timer=0, observer
function refreshTiles(){
 clearInterval(timer)
 observer?.disconnect()
 const rows=[...s.querySelectorAll('[data-previews]')]
 if(!rows.length)return
 rotation=0
 const visible=new Set()
 function playRow(row){
  const videos=[...row.querySelectorAll('video[data-loop]')]
  // The film contains one continuous three-second segment per style.
  // If autoplay is blocked, keep the ten matching covers rotating too.
  const feature=row.closest('[data-a="more4"],[data-a="more0"]')
  if(feature&&visible.has(row)){
   const img=row.querySelector('img')
   const list=feature.dataset.a==='more0'?shelves[0].slice(10):shelves[4]
   if(videos[0].paused)img.src=poster(list[rotation%list.length])
  }
  const active=(rotation+Number(row.dataset.previews))%videos.length
  videos.forEach((v,k)=>{
   const show=visible.has(row)&&k===active&&!document.hidden&&!host.hidden
   if(!show){v.pause();v.style.opacity='0';return}
   if(!v.paused)return
   if(!v.hasAttribute('src')){
    v.muted=true
    v.onplaying=()=>{if(!v.paused)v.style.opacity='1'}
    v.onerror=()=>{v.hidden=true}
    v.src=v.dataset.loop
   }
   if(v.readyState>=1)v.currentTime=0
   v.play().catch(()=>{})
  })
 }
 if(window.IntersectionObserver){
  observer=new IntersectionObserver(entries=>{
   for(const e of entries){
    if(!e.target.isConnected)continue
    if(e.isIntersecting)visible.add(e.target);else visible.delete(e.target)
    playRow(e.target)
   }
  },{root:host})
  rows.forEach(row=>observer.observe(row))
 }else requestAnimationFrame(()=>rows.forEach(row=>{visible.add(row);playRow(row)}))
 timer=setInterval(()=>{if(!document.hidden&&!host.hidden){rotation++;visible.forEach(playRow)}},3000)
}
function shelf(list,row){
 const n=list[row===2?7:0],title=shelfTitle(row)
 return B('more'+row,'<span class=copy><span class=name>'+title+'</span><span class=number>'+list.length+L(' стиль',' стилей',' styles')+'</span></span><span class=cover data-previews="0">'+tileMedia(n,row===4||row===0)+'</span><span class=arrow>'+icon('right')+'</span>','group glass'+(row>=2?' premium':''),title)
}
function gallery(row){
 const list=shelves[row]
 function block(subset,title,start){
  let html='<h2 class=showcase>'+title+'<small>'+String(subset.length).padStart(2,'0')+'</small></h2>'
  for(let j=0;j<subset.length;j+=3){
   html+='<div class="grid grid3" data-previews="'+(start+j/3)+'">'+subset.slice(j,j+3).map(n=>
    B('pick'+n,'<span class=cover>'+tileMedia(n)+'</span><span class=label>'+name(n)+'</span>'+(fav.has(n)?'<span class=liked>'+icon('heart')+'</span>':''),'entry',name(n))).join('')+'</div>'
  }
  return html
 }
 return waves(1)+'<div class=top>'+B('back',icon('left')+L('Артқа','Назад','Back'),'glass return')+'<div class=flex>'+libraryTools()+'</div></div><div class="collection" data-library="'+row+'"><h1 class="head sub">'+shelfTitle(row)+'</h1>'+
 (row===0?block(list.slice(10),L('Жаңа стильдер','Новые стили','New styles'),0)+block(list.slice(0,10),L('Бастапқы топтама','Первая коллекция','First collection'),4):block(list.slice(0,3),L('Алдымен көріңіз','Посмотрите сначала','Start here'),0)+
 block(list.slice(3),L('Қалған стильдер','Другие стили','More styles'),1))+'</div>'
}

function blogNav(toggle){
 return circ('earlier','left',L('Алдыңғы','Назад','Previous'))+(toggle||'<div class=slideNum>'+entry(i)[0]+' · '+L('Жақында','Скоро','Coming soon')+'</div>')+circ('later','right',L('Келесі','Далее','Next'))
}
const fav=new Set(), stack=[]
let lang=D.goldLang, view='home', topic=4, i=groups[4][0], before=false, me=null, busy=false, error='', start
let saving=Promise.resolve()
const L=(kk,ru,en)=>({kk,ru,en})[lang]
const name=n=>entry(n)?L(...entry(n).slice(1,4)):['Motion Pro',L('Инфографика','Инфографика','Infographics'),'Expert',L('Анимация','Анимация','Animation'),L('Дуэль','Дуэль','Duel'),L('Информ','Информ','Info'),L('Айна','Зеркало','Mirror')][n]
window.goldName=id=>ids.includes(id)?name(ids.indexOf(id)):null
const topics=()=>L(['Өзім туралы','Кеңес беру','Салыстыру','Бетімді көрсетпей','Барлық стильдер'],['Рассказать о себе','Поделиться опытом','Сравнить варианты','Снять без лица','Все стили'],['Introduce myself','Share advice','Compare options','Stay off camera','All styles'])
const subtitle=()=>L(['Оқырманмен танысу','Тәжірибе немесе талдау','Екі пікір немесе өнім','Дауыс пен анимация'],['Знакомство с подписчиками','Совет или короткий разбор','Два мнения или продукта','Только голос и анимация'],['Meet your audience','A tip or a short explanation','Two ideas or products','Voice and animation'])
const desc=n=>entry(n)?L(...entry(n).slice(4)):L(['Негізгі сөздер субтитрде ерекшеленеді','Сөзді сызбалар мен сандар толықтырады','Студия жарығы және ірі тақырыптар','Дауысыңызға сай суреттер','Екі нұсқаны қатар салыстыру','Кеңестер мен таймер','Жұмсақ жарық пен шыны панельдер'],['Главные слова выделены в субтитрах','Схемы и цифры дополняют вашу речь','Студийный свет и крупные заголовки','История в рисунках под ваш голос','Две идеи рядом для сравнения','Советы в карточках с таймером','Мягкая подсветка и стеклянные панели'],['Captions highlight key words','Charts and numbers illustrate your point','Studio lighting and bold titles','Illustrations follow your voice','Compare two ideas side by side','Tip cards and a timer','Soft lighting and glass panels'])[n]
const tips=()=>L(['Менің атым … Мен … айналысамын. Блогымда … көрсетемін.','Бастаған кезде маған осы бір кеңес жетіспеді …','Екеуін де сынап көрдім. Біріншісі … үшін, екіншісі … үшін ыңғайлы.','Сіз … білдіңіз бе? Мысал келтірейін …'],['Меня зовут … Я занимаюсь … В этом блоге я покажу …','Когда я начинал, мне не хватало одного совета …','Я попробовал оба варианта. Первый подойдёт для …, второй для …','А вы знали, что …? Вот пример …'],['My name is … I work in … Here I’ll show you …','One tip I wish I had when I started is …','I tried both. The first works for … The second works for …','Did you know …? Here’s an example …'])[topic]
const language=()=>B('languages',lang==='kk'?'KZ':lang.toUpperCase(),'glass circle language','Қазақша / Русский / English')
const favorite=()=>circ('like','heart',L('Сақтау','Сохранить','Save'),fav.has(i)?'liked':'')
const back=()=>B('back',icon('left')+L('Артқа','Назад','Back'),'glass return')
const choose=()=>gold('upload',L('Видео жіберу','Отправить видео','Send video'))
const profile=()=>L('Профиль','Профиль','Profile')
const all=()=>groups[4].length?gold('all',sharedLabel()+' · '+groups[4].length):''
const fail=()=>L('Қайта көріңіз','Попробуйте ещё раз','Please try again')
const styleRow=n=>B('pick'+n,'<img alt="" src="'+poster(n)+'"><span><strong>'+name(n)+'</strong><small>'+desc(n)+'</small></span>'+icon('right'),'option glass')
function libraryTools(){return language()+circ('saved','heart',L('Таңдаулы','Избранное','Favorites'))+circ('help','help',L('Көмек','Помощь','Help'))
}
function home(){
 const tools=libraryTools()
 const rows=topics().slice(0,4).map((x,n)=>!groups[n].length?'':B('topic'+n,'<span class="icon black">'+icon(['person','idea','duo','mic'][n])+'</span><span><strong>'+x+'</strong><small>'+subtitle()[n]+'</small></span>'+icon('right'),'option glass')).join('')
 const account=D.admin
  ?B('admin',icon('person')+' '+L('Әкімші','Администратор','Admin'),'gold')
  :B('profile',icon('person')+' '+profile()+' · '+D.balance,'black')
 const quickStart=!shared&&groups[4].length&&!styles.slice(commonCount).some(v=>v&&!v.previewOnly)
  ?gold('all',L('Монтажға дайын стильдер','Стили для монтажа','Ready to edit')+' · '+groups[4].length):''
 const tabs=(shared?'<div class=pad>'+B('blog',icon('left')+L('Артқа','Назад','Back'),'glass return')+'</div>':'')+'<div class="glass switch collectionTabs">'+B('blog',L('Блог стильдері','Для блога','Blog styles'),shared?'':'selected')+B('shared',sharedLabel(),shared?'selected':'')+'</div>'
 const library='<div class=library><h1 class=head>'+L('Блог стилін таңдаңыз','Выберите стиль блога','Choose a blog style')+'</h1><div class="groups v3">'+shelves.map(shelf).join('')+'</div></div>'
 const common='<div class=pad><div class=intro><h1>'+L('Не түсіргіңіз келеді?','Что хотите снять?','What will you film?')+'</h1></div>'+rows+all()+'</div>'
 return waves(1)+'<div class=top>'+brand+'<div class=flex>'+tools+'</div></div>'+tabs+(shared?common:library)+'<div class=bottom>'+account+quickStart+'</div>'
}
function carousel(){
 const list=groups[topic],pos=list.indexOf(i),len=list.length
 const card=d=>{
  const n=list[(pos+d+len)%len]
  if(len===2&&d&&((d<0)===(pos===0)))return ''
  return B(d<0?'prev':d?'next':'detail','<img alt="'+name(n)+'" src="'+poster(n)+'">'+(d?'':'<span class="circle glass">'+icon('expand')+'</span>'),'poster '+(d<0?'left':d?'right':''))
 }
 return waves(0)+'<div class=top>'+B('home',icon('left')+' '+L('Артқа','Назад','Back'),'glass return')+'<div class=flex>'+language()+favorite()+'</div></div><div class="pad catalog between"><h1>'+topics()[topic]+'</h1><span class=num><b>'+(pos+1)+'</b> / '+len+'</span></div><div class=stage>'+(len>1?card(-1)+card(1):'')+card(0)+'</div><div class=dots>'+(len>1?list.map(n=>B('dot'+n,'',n===i?'lit':'',name(n))).join(''):'')+'</div><div class=caption><h2>'+name(i)+'</h2><p>'+desc(i)+'</p></div><div class=bottom><div class=actions>'+B('detail',L('Бұрын / Кейін','До / После','Before / After'),'text')+(topic===4?'':B('tip',L('Не айтамын?','Что сказать?','What to say?'),'text'))+'</div><div class="tray glass">'+(len>1?circ('prev','left','‹'):'')+choose()+(len>1?circ('next','right','›'):'')+'</div></div>'
}
const tariffTitle=()=>L('Тариф таңдаңыз','Выберите тариф','Choose a plan')
function packages(){
 const plans=D.tariffs||[]
 const one=L('1 видео','1 видео','1 video')
 const per=x=>money(Math.round(x.price/x.videos))
 return '<div class="packages">'+plans.map((x,n)=>{
  const label=lang==='en'?({mini:'Mini',start:'Start',pro:'Pro',premium:'Premium'}[x.id]||x.name):x.name
  const volume=x.videos+' '+L('видео','видео',x.videos===1?'video':'videos')
  const unit=x.videos===1?L('Бір рет алуға болады','Доступен один раз','One-time purchase'):
    one+' · '+(x.price%x.videos?'≈ ':'')+per(x)
  return B('pay'+n,'<span class="planName"><strong>'+esc(label)+'</strong><small>'+volume+'</small></span>'+
   '<span class="planPrice"><strong>'+money(x.price)+'</strong><small>'+unit+'</small></span>'+icon('right'),'planCard glass')
 }).join('')+'</div>'
}
function billing(forUpload){
 const nameHere=forUpload?'<div class="selectedStyle"><img src="'+poster(i)+'" alt=""><span><small>'+L('Таңдаған стиліңіз','Выбранный стиль','Selected style')+'</small><strong>'+esc(name(i))+'</strong></span></div>':''
 const summary=forUpload?'':'<div class="quote glass">'+L('Видео балансы','Баланс видео','Video balance')+'<div class=balance>'+D.balance+'</div>'+L('Жасалған видео','Готовых видео','Videos made')+' · '+(me?.madeTotal??'…')+'</div>'
 const title=forUpload?tariffTitle():profile()
 const hint=forUpload?L('Барлық үлгіні тегін көре аласыз. Өз видеоңызды монтаждау үшін тариф таңдаңыз.','Все примеры можно смотреть бесплатно. Для монтажа своего видео выберите тариф.','All previews are free. Choose a plan to edit your video.'):''
 return '<div class=billing><h1>'+title+'</h1>'+summary+nameHere+
  (forUpload?'<p>'+hint+'</p>':'<h2>'+tariffTitle()+'</h2>')+packages()+
  '<div class=payNote>'+L('Тарифті бассаңыз, Kaspi төлем деректері Telegram чатына келеді.','Нажмите на тариф, чтобы получить реквизиты Kaspi в Telegram.','Tap a plan to receive Kaspi payment details in Telegram.')+'</div></div>'
}
function showPlans(){
 if(D.admin){error=L('Монтажға қолжетімді видео жоқ','Нет доступных видео для монтажа','No edits available');draw();return}
 if(view!=='plans')go('plans')
 draw()
}


function screen(){
 if(view==='home')return home()
 if(view==='carousel')return carousel()
 let x=''
 if(view==='languages')x='<h1>'+L('Тіл','Язык','Language')+'</h1>'+['kk','ru','en'].map((id,n)=>B('lang'+id,['Қазақша','Русский','English'][n]+(lang===id?' ✓':''),'option glass langlist')).join('')
 if(/^more[01234]$/.test(view))return gallery(Number(view.slice(-1)))
 if(view==='saved')x='<h1>'+L('Таңдаулы','Избранное','Favorites')+'</h1>'+([...fav].map(styleRow).join('')||'<p>'+L('Стильді сақтау үшін жүрекшені басыңыз.','Нажмите на сердце, чтобы сохранить стиль.','Tap the heart to save a style.')+'</p>'+all())
 if(view==='tip')x='<h1>'+topics()[topic]+'</h1><div class="quote glass"><div class=eyebrow>'+L('Осылай бастаңыз','Начните так','Try this opening')+'</div><br>'+tips()+'</div>'+gold('back',L('Стильдерге өту','К стилям','Back to styles'))
 if(view==='help')x='<h1>'+L('Қалай бастаймын?','Как начать?','How to start')+'</h1><p>'+L('Блог үлгісін ашып, «Бұрын» және «Кейін» арқылы салыстырыңыз.','Откройте пример и сравните «До» и «После».','Open a blog preview to compare Before and After.')+'</p><p>'+L('Үлгілер тегін. «Видео жіберу» батырмасын басыңыз. Баланс бос болса, тариф таңдаңыз. Дайын видео Telegram-ға келеді.','Примеры бесплатны. Нажмите «Отправить видео». Если баланс пуст, выберите тариф. Готовое видео придёт в Telegram.','Previews are free. Tap Send video. If you have no credits, choose a plan. Your edit will arrive in Telegram.')+'</p>'+all()
 if(view==='detail'){
  const item=styles[i]||{},kind=before?'before':'after'
  const still=item[kind]&&(!entry(i)||blogClips.has(item.id))?previewURL(i,kind,'jpg'):poster(i)
  const media=item[kind]
    ? '<video class="focus" controls playsinline preload="metadata" poster="'+still+'" src="'+previewURL(i,kind,'mp4')+'"></video>'
    : '<img class="focus" alt="'+name(i)+'" src="'+still+'">'
  const toggle=item.before&&item.after
    ? '<div class="glass switch">'+B('before',L('Бұрын','До','Before'),before?'selected':'')+B('after',L('Кейін','После','After'),!before?'selected':'')+'</div>'
    : ''
  return '<div class="player"><div class="playerHead">'+back()+'<div><h1>'+name(i)+'</h1><p>'+desc(i)+'</p></div>'+favorite()+'</div>'
    +'<div class="cinema"><img class="ambient" alt="" src="'+still+'">'+media+'</div>'
    +'<div class="playerFoot">'+(entry(i)&&(!item.id||item.previewOnly)?blogNav(toggle):toggle+choose())+'</div></div>'
 }
 if(view==='profile'||view==='plans')x=billing(view==='plans')
 return waves(1)+'<div class=overlay><div class=between>'+back()+brand+(view==='detail'?favorite():view==='languages'?'<span></span>':language())+'</div>'+x+'</div>'
}
function draw(resume){
 observer?.disconnect()
 for(const v of s.querySelectorAll('video'))v.pause()
 if(s.querySelector('.collectionTabs'))offsets[s.querySelector('.selected').dataset.a]=host.scrollTop
 const previous=s.querySelector('[data-library]')
 if(previous)offsets['more'+previous.dataset.library]=host.scrollTop
 host.classList.toggle('preview',view==='detail')
 s.innerHTML=screen()+(error?'<div class="previewError">'+esc(error)+'</div>':'')
 host.scrollTop=view==='home'?(offsets[shared?'shared':'blog']||0):0
 if(view.startsWith('more'))host.scrollTop=offsets[view]||0
 refreshTiles()
 // Sample only a tiny copy for the margins. The original video remains uncropped.
 const video=s.querySelector('.cinema video')
 if(video){
  if(!resume&&entry(i))video.play().catch(()=>{})
  if(resume){
   video.currentTime=resume.time
   if(resume.playing)video.play().catch(()=>{})
  }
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
 D.lang=lang;D.goldLang=lang
 T={...D.t,app_uploading:L('Видео жүктелуде','Видео загружается','Uploading video'),app_cancel:L('Тоқтату','Отмена','Cancel'),app_keep_open:L('Қолданбаны жаппаңыз','Не закрывайте приложение','Keep this screen open'),app_left:L('қалды','осталось','left'),app_failed:fail(),app_too_big:L('Файл тым үлкен','Файл слишком большой','File too large'),app_back:L('Артқа','Назад','Back'),app_other_video:L('Басқа видео','Другое видео','Choose another video'),app_accepted:L('Видео қабылданды','Видео принято','Video received'),app_accepted_text:L('Дайын видео чатқа келеді.','Готовое видео придёт в чат.','Your edit will arrive in the chat.'),app_to_chat:L('Чатқа оралу','Вернуться в чат','Back to chat')}
}
window.goldFailure=r=>{
 if(host.hidden)return false
 if(r.need==='tariffs'){D.balance=0;showPlans()}else{error=fail();draw()}
 return true
}
async function act(q){
 if(busy)return
 error=''
 const n=Number(q.match(/\d+$/)?.[0]),list=groups[topic]
 if(q==='blog'||q==='shared'){shared=q==='shared';stack.length=0;view='home'}
 else if(q==='earlier'||q==='later'){
  const rail=shelves.find(a=>a.includes(i))
  i=rail[(rail.indexOf(i)+(q==='earlier'?-1:1)+rail.length)%rail.length]
  before=false
 }
 else if(q==='languages')go(q)
 else if(q.startsWith('lang')){
  lang=q.slice(4);localize();pop()
  const selected=lang
  saving=saving.then(()=>api('/api/gold/language',{token:D.token,lang:selected})).then(r=>{if(!r.ok&&selected===lang){error=fail();draw()}})
 }else if(q==='profile')return account()
 else if(q==='admin'&&D.admin){
  for(const v of s.querySelectorAll('video'))v.pause()
  return openAdmin()
 }
 else if(q.startsWith('pay')){
  busy=true
  await saving
  const r=await api('/api/tariff',{token:D.token,id:D.tariffs[Number(q.slice(3))].id})
  busy=false;payResult(r);return
 }else if(q==='upload'){
  if(!styles[i]||styles[i].previewOnly)return
  if(!D.admin&&D.balance<=0)return showPlans()
  s.querySelector('video')?.pause()
  busy=true
  try{await saving;pick(styles[i]);await $('send').onclick()}catch{error=fail();draw()}finally{busy=false}
  return
 }else if(q==='home'){stack.length=0;view='home'}
 else if(q==='all'||q.startsWith('topic')){
  stack.length=0;shared=true;topic=q==='all'?4:n;i=groups[topic][0];view='carousel'
 }else if(q==='prev'||q==='next'||q.startsWith('dot')){
  i=q.startsWith('dot')?n:list[(list.indexOf(i)+(q==='prev'?-1:1)+list.length)%list.length]
 }else if(q==='before'||q==='after'){
  if(before===(q==='before'))return
  const v=s.querySelector('.cinema video')
  before=q==='before'
  return draw(v&&entry(i)?{time:v.currentTime,playing:!v.paused}:null)
 }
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
 if(!start||!(view==='carousel'||(view==='detail'&&entry(i))))return
 const end=e.changedTouches[0],dx=start.clientX-end.clientX,dy=start.clientY-end.clientY
 if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy))act(view==='detail'?(dx>0?'later':'earlier'):(dx>0?'next':'prev'))
 start=null
},{passive:true})
const theme=document.createElement('style')
theme.textContent=`
body.goldMode #app:has(#goldHome:not([hidden])){overflow:clip}
body.goldMode #pgGuide .gres,body.goldMode #pgGuide .gchip,body.goldMode #pgGuide .gttl{white-space:normal;overflow-wrap:anywhere;max-width:100%}
body.goldMode #pgGuide .gside{overflow:auto}
body.goldMode .pg,body.goldMode #pgGuide{background:radial-gradient(ellipse at 95% 5%,#464447,transparent 47%),#101113}
body.goldMode .pg .glass,body.goldMode .pnTile,body.goldMode .pnCard,body.goldMode #pgGuide .grow{background:linear-gradient(130deg,#ffffff1e,#ffffff08);border:1px solid #ffffff33;box-shadow:inset 0 1px 1px #fff4,0 8px 20px #0003}
body.goldMode .pg .pnB.gold,body.goldMode #pgGuide .gsend,body.goldMode .cta{background:linear-gradient(108deg,#c79749,#ffebbd,#d7a659);color:#19140d}
body.goldMode .pg .pnTile b,body.goldMode .pg h4{color:#f1ce92}
body.goldMode .pg{--gold:#efce93;--muted:#b5b5bb;--line:#ffffff1c;background:radial-gradient(85% 390px at 100% 0,#48484a66,transparent),radial-gradient(55% 480px at 0 50%,#b0956320,transparent),#101113}
body.goldMode .pg .pgtop{position:sticky;top:calc(0px - var(--top) - 14px);padding:calc(10px + var(--top)) 14px 11px;margin:calc(0px - var(--top) - 14px) -14px 16px;z-index:9;display:flex;flex-direction:row-reverse;justify-content:flex-end;gap:16px;background:#101113ec;backdrop-filter:blur(22px);border-bottom:1px solid var(--line)}
body.goldMode .pg .pgtop b{font-size:17px;letter-spacing:-.45px;line-height:1.2}
body.goldMode .pg .pgx,body.goldMode .pnSheet .panelBack{width:auto;height:39px;display:flex;align-items:center;gap:6px;flex:none;padding:0 14px 0 10px;font:600 14px system-ui;color:#ffdfa5;border:1px solid #edcf983b;border-radius:24px;background:#dec18f0f}
body.goldMode .pg .pgx:before,body.goldMode .panelBack:before{content:"";display:inline-block;width:8px;height:8px;border:solid currentColor;border-width:0 0 1.8px 1.8px;transform:rotate(45deg)}
body.goldMode .pg .glass{box-shadow:inset 0 1px #ffffff0c,0 5px 18px #0001;border-color:#ffffff22}
body.goldMode .pg input.find{min-height:46px;color:#fff;border-radius:16px;outline-color:#e5c283}
body.goldMode .pg .urow{padding:13px 12px;border-bottom:1px solid var(--line)}
body.goldMode .pg .urow b{font-size:14px}body.goldMode .pg .urow .n span{font-size:12px;color:#bcbab7}
body.goldMode .pg .pgx{cursor:pointer}body.goldMode .pg .pnTabs{gap:4px;padding:4px;border:1px solid var(--line);border-radius:24px;background:#09090a80}
body.goldMode .pg .pnTab{background:transparent;border-radius:24px;font-size:12px}
body.goldMode .pg .pnTab.on,body.goldMode .pnB.gold,body.goldMode .pg .pnSw.on{color:#20190f;background:linear-gradient(120deg,#cca062,#ffedbf,#d7b377)}
body.goldMode .pg .pnCard,body.goldMode .pg .card2{border-radius:22px;padding:16px}
body.goldMode .pg .pnB{border-radius:22px;min-height:44px}
body.goldMode .pnSheet{background:radial-gradient(ellipse at top right,#373533,#161719 72%);border-top-color:#d9be8f70;border-radius:28px 28px 0 0}
body.goldMode .panelBack{margin-bottom:14px;position:sticky;top:0;z-index:4;backdrop-filter:blur(26px)}
body.goldMode .pg .pnTiles{gap:9px;margin-block:14px}
body.goldMode .pg .pnTile{border-radius:20px;padding:14px;min-height:104px}
body.goldMode .pg .pnTile i{display:flex;align-items:center;justify-content:space-between;color:#f7d699}
body.goldMode .pg .pnTile i:after{content:'›';color:#fff8;font:20px system-ui}
body.goldMode .pg .pnTile b{color:#fff;margin:10px 0 3px}
body.goldMode .pg .pnTile em{right:29px}
body.goldMode .pg .pnTile svg{display:block;stroke:currentColor;stroke-width:1.6;fill:none;width:23px;height:23px;stroke-linecap:round;stroke-linejoin:round}
body.goldMode .pg .pnRow{padding:11px 0;overflow-wrap:anywhere}
body.goldMode .pg .pnRow b{min-width:23%}
body.goldMode .pg .pnSeg{border-radius:24px}
body.goldMode .pg .pnSeg span{padding:10px 4px}
body.goldMode .pg .pnSeg span.on{background:#e4c18b24;color:#ffdd9f}
`
localize();draw()
document.head.append(theme)
document.body.classList.add('goldMode')
$('app').append(host)
window.addEventListener('panelclosed',refreshTiles)
document.addEventListener('visibilitychange',async()=>{
 if(document.hidden){for(const v of s.querySelectorAll('video'))v.pause();return}
 refreshTiles()
 if(view==='home'||view==='profile'||view==='plans'){
  const r=await api('/api/profile',{token:D.token})
  if(r.ok&&(view==='home'||view==='profile'||view==='plans')){
   me=r.me;D.balance=me.left
   if(view==='plans'&&D.balance>0)pop()
   draw()
  }
 }
})
const resize=()=>{s.style.minHeight=host.clientHeight+'px'}
if(window.ResizeObserver)new ResizeObserver(resize).observe(host)
else window.addEventListener('resize',resize)
resize()
if($('launch'))$('launch').hidden=true
})()
