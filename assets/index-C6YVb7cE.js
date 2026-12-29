(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=[{id:`mage`,name:`마법사`,desc:`빠르게 연사하는 원거리 딜러`,weapon:`bolt`,bonus:`공격 쿨타임 -10%`,apply:e=>{e.cooldownMul*=.9},look:{eyes:`#3f8fe0`,skin:`#ffdcb8`,hair:`#7b4a2d`,hairStyle:`short`,outfit:`#5b8cf5`,outfitDark:`#3560d0`,trim:`#ffd76a`,pants:`#2b3160`,boots:`#8a5230`,cape:`#d1405b`,head:`wizard`,headColor:`#8468f0`,headDark:`#5a3fd0`,item:`staff`}},{id:`knight`,name:`기사`,desc:`튼튼한 근접 전사`,weapon:`slash`,bonus:`최대 체력 +40`,apply:e=>{e.maxHp+=40,e.hp+=40},look:{eyes:`#3fa259`,skin:`#f7cfa4`,hair:`#e8c25a`,hairStyle:`short`,outfit:`#d5deee`,outfitDark:`#8d9bb8`,trim:`#e0314f`,pants:`#4a5578`,boots:`#5d6680`,cape:`#3560d0`,head:`helmet`,headColor:`#e6eefb`,headDark:`#8d9bb8`,item:`sword`}},{id:`ranger`,name:`궁수`,desc:`발 빠른 관통 사격수`,weapon:`arrow`,bonus:`이동 속도 +12%`,apply:e=>{e.speed*=1.12},look:{eyes:`#c8843c`,skin:`#ffdcb8`,hair:`#c8643c`,hairStyle:`pony`,outfit:`#6fbf62`,outfitDark:`#3a7d44`,trim:`#f2e2b0`,pants:`#6b4a2f`,boots:`#4a3020`,head:`hood`,headColor:`#3f8f52`,headDark:`#2c6a3c`,item:`bow`}},{id:`ninja`,name:`닌자`,desc:`표창을 두른 강력한 암살자`,weapon:`orbit`,bonus:`모든 피해 +15%`,apply:e=>{e.damageMul+=.15},look:{eyes:`#c93a55`,skin:`#f2c9a0`,hair:`#2a2a3a`,hairStyle:`short`,outfit:`#474d70`,outfitDark:`#2b2f48`,trim:`#e0314f`,pants:`#2b2f48`,boots:`#1b1d30`,head:`bandana`,headColor:`#e0314f`,headDark:`#2b2f48`,item:`kunai`}},{id:`cleric`,name:`성직자`,desc:`스스로 회복하는 성역의 수호자`,weapon:`aura`,bonus:`초당 체력 1 회복`,apply:e=>{e.regen+=1},look:{eyes:`#8468f0`,skin:`#ffe2c4`,hair:`#f4d58a`,hairStyle:`long`,outfit:`#fdf6e6`,outfitDark:`#d9cfb8`,trim:`#f2b84b`,pants:`#b8a988`,boots:`#8a6a40`,head:`veil`,headColor:`#ffffff`,headDark:`#d9cfb8`,item:`mace`}}],t={mage:[{name:`마법사`,look:{}},{name:`대마법사`,look:{head:`archHood`,body:`robe`,extras:[`beard`,`shoulders`],hair:`#f4f4f4`,cape:void 0}},{name:`소환사`,look:{head:`catHood`,extras:[`scarf`],hairStyle:`long`,hair:`#ffb0c4`,cape:void 0}}],knight:[{name:`왕국 기사`,look:{}},{name:`용기사`,look:{head:`hornHelm`,body:`armor`,extras:[`shoulders`,`dragonWings`],cape:void 0}},{name:`왕자`,look:{head:`crown`,body:`armor`,extras:[`shoulders`],hairStyle:`short`}},{name:`야만인`,look:{head:`hornHelm`,extras:[`scarf`],cape:void 0}}],ranger:[{name:`숲의 궁수`,look:{}},{name:`방랑 사냥꾼`,look:{head:`featherHat`,extras:[`scarf`,`quiver`],hairStyle:`short`}},{name:`엘프 명사수`,look:{head:`elf`,body:`robe`,extras:[`quiver`],hairStyle:`long`,hair:`#f4e3a0`}}],ninja:[{name:`그림자 닌자`,look:{}},{name:`무사`,look:{head:`kabuto`,body:`armor`,extras:[`shoulders`]}},{name:`여우 가면`,look:{head:`fox`,extras:[`scarf`],hairStyle:`pony`,hair:`#f4f4f4`}}],cleric:[{name:`성녀`,look:{}},{name:`천사`,look:{head:`halo`,body:`robe`,extras:[`angelWings`]}},{name:`현자`,look:{head:`mitre`,body:`robe`,extras:[`shoulders`,`beard`],hairStyle:`short`,hair:`#f4f4f4`}}]},n={mage:[{name:`고목나무 지팡이`,style:0},{name:`대마법사 지팡이`,style:1},{name:`보석 지팡이`,style:2}],knight:[{name:`장검과 방패`,style:0},{name:`대검`,style:1},{name:`창과 방패`,style:2}],ranger:[{name:`활`,style:0},{name:`석궁`,style:2},{name:`쌍 보우건`,style:1}],ninja:[{name:`쿠나이`,style:0},{name:`표창`,style:1},{name:`양손 갈퀴`,style:2}],cleric:[{name:`빛의 홀`,style:0},{name:`십자가`,style:1},{name:`인도자의 등불`,style:2}]},r={mage:[{name:`창공`,primary:`#5b8cf5`,secondary:`#8468f0`},{name:`화염`,primary:`#e5533d`,secondary:`#c93a55`},{name:`서리`,primary:`#e8f4ff`,secondary:`#5fb6ee`},{name:`숲`,primary:`#5fae5a`,secondary:`#2f7a48`},{name:`심연`,primary:`#474d70`,secondary:`#7a4fd0`},{name:`벚꽃`,primary:`#ffb0cc`,secondary:`#e86aa0`},{name:`황혼`,primary:`#f0a04a`,secondary:`#8a4ad0`},{name:`민트`,primary:`#7fe0c8`,secondary:`#2f9a8a`},{name:`흑요석`,primary:`#2c2f3f`,secondary:`#5cf0ff`},{name:`백금`,primary:`#f4f0e0`,secondary:`#d8b85a`}],knight:[{name:`강철`,primary:`#d5deee`,secondary:`#e6eefb`},{name:`칠흑`,primary:`#474d70`,secondary:`#5d6680`},{name:`황금`,primary:`#ffe08a`,secondary:`#ffd34d`},{name:`진홍`,primary:`#d1405b`,secondary:`#f0a0ae`},{name:`청옥`,primary:`#4f7fec`,secondary:`#9ad0ff`},{name:`에메랄드`,primary:`#4fbf8a`,secondary:`#bff0d0`},{name:`자수정`,primary:`#8a5ad8`,secondary:`#d0b0ff`},{name:`구릿빛`,primary:`#c8783c`,secondary:`#f0c090`},{name:`설백`,primary:`#f6fbff`,secondary:`#bfe4ff`},{name:`장미금`,primary:`#f0a8b0`,secondary:`#ffe0d0`}],ranger:[{name:`신록`,primary:`#6fbf62`,secondary:`#3f8f52`},{name:`단풍`,primary:`#e59a3d`,secondary:`#b8532a`},{name:`달빛`,primary:`#7a8cf0`,secondary:`#4a55b0`},{name:`사막`,primary:`#e6d3a0`,secondary:`#b08a5e`},{name:`장미`,primary:`#ff8fa8`,secondary:`#c93a66`},{name:`밤의 숲`,primary:`#2f5a48`,secondary:`#1f3a30`},{name:`하늘`,primary:`#7fc8f0`,secondary:`#3f8fd0`},{name:`흑단`,primary:`#3a3440`,secondary:`#8a6a50`},{name:`황금`,primary:`#f0c850`,secondary:`#b88a2a`},{name:`라벤더`,primary:`#b8a0f0`,secondary:`#7a5ad0`}],ninja:[{name:`어둠`,primary:`#474d70`,secondary:`#e0314f`},{name:`백야`,primary:`#f4fbff`,secondary:`#3fd0ff`},{name:`독사`,primary:`#3a7d44`,secondary:`#b4ff4d`},{name:`노을`,primary:`#e5533d`,secondary:`#ffd34d`},{name:`자수정`,primary:`#7a4fd0`,secondary:`#ff8fd0`},{name:`강철`,primary:`#8d9bb8`,secondary:`#dfe8f2`},{name:`벚꽃`,primary:`#ffb8d2`,secondary:`#e0314f`},{name:`심해`,primary:`#1f4a7a`,secondary:`#5cf0ff`},{name:`황금`,primary:`#f0c850`,secondary:`#2c2a44`},{name:`유령`,primary:`#d8d0f0`,secondary:`#8468f0`}],cleric:[{name:`순백`,primary:`#fdf6e6`,secondary:`#ffffff`},{name:`장미`,primary:`#ffd0dc`,secondary:`#ff9ab0`},{name:`밤`,primary:`#474d70`,secondary:`#8468f0`},{name:`하늘`,primary:`#bfe4ff`,secondary:`#5fb6ee`},{name:`새싹`,primary:`#d0f0c0`,secondary:`#6fbf62`},{name:`황금`,primary:`#ffe9a0`,secondary:`#f2b84b`},{name:`라벤더`,primary:`#e0d0ff`,secondary:`#b48cff`},{name:`바다`,primary:`#a8e8e0`,secondary:`#3fb0a8`},{name:`석양`,primary:`#ffd8b0`,secondary:`#ff9a5c`},{name:`흑단`,primary:`#3a3440`,secondary:`#ffd34d`}]},i={mage:[{name:`기본`,swatch:`#5cf0ff`},{name:`태양`,swatch:`#ffd34d`,fx:`#ffd34d`},{name:`심연`,swatch:`#b48cff`,fx:`#b48cff`},{name:`진홍`,swatch:`#ff5d73`,fx:`#ff6b82`},{name:`신록`,swatch:`#8fffb0`,fx:`#8fffb0`},{name:`서리`,swatch:`#a8e8ff`,fx:`#a8e8ff`},{name:`장미`,swatch:`#ff9ac8`,fx:`#ff9ac8`},{name:`황혼`,swatch:`#ff9a4d`,fx:`#ff9a4d`},{name:`백광`,swatch:`#ffffff`,fx:`#ffffff`},{name:`맹독`,swatch:`#b4ff4d`,fx:`#b4ff4d`}],knight:[{name:`기본`,swatch:`#e6eefb`},{name:`화염`,swatch:`#ff8a3d`,fx:`#ff9a4d`},{name:`서리`,swatch:`#7fd0ff`,fx:`#8fe3ff`},{name:`황금`,swatch:`#ffd34d`,fx:`#ffd34d`},{name:`암흑`,swatch:`#b48cff`,fx:`#b48cff`},{name:`신록`,swatch:`#8fffb0`,fx:`#8fffb0`},{name:`진홍`,swatch:`#ff5d73`,fx:`#ff5d73`},{name:`백광`,swatch:`#ffffff`,fx:`#ffffff`},{name:`장미`,swatch:`#ff9ac8`,fx:`#ff9ac8`},{name:`심해`,swatch:`#4f8fff`,fx:`#4f8fff`}],ranger:[{name:`기본`,swatch:`#b9743f`},{name:`바람`,swatch:`#8fffd0`,fx:`#8fffd0`},{name:`용암`,swatch:`#ff6b3d`,fx:`#ff8a3d`},{name:`달빛`,swatch:`#a8c8ff`,fx:`#a8c8ff`},{name:`장미`,swatch:`#ff8fd0`,fx:`#ff8fd0`},{name:`황금`,swatch:`#ffd34d`,fx:`#ffd34d`},{name:`서리`,swatch:`#a8e8ff`,fx:`#a8e8ff`},{name:`맹독`,swatch:`#b4ff4d`,fx:`#b4ff4d`},{name:`암흑`,swatch:`#b48cff`,fx:`#b48cff`},{name:`백광`,swatch:`#ffffff`,fx:`#ffffff`}],ninja:[{name:`기본`,swatch:`#cfd9ea`},{name:`혈월`,swatch:`#ff4d6d`,fx:`#ff5d73`},{name:`맹독`,swatch:`#b4ff4d`,fx:`#b4ff4d`},{name:`뇌광`,swatch:`#ffe14d`,fx:`#ffe14d`},{name:`빙결`,swatch:`#7fd0ff`,fx:`#8fe3ff`},{name:`벚꽃`,swatch:`#ff9ac8`,fx:`#ff9ac8`},{name:`황혼`,swatch:`#ff9a4d`,fx:`#ff9a4d`},{name:`자수정`,swatch:`#b48cff`,fx:`#b48cff`},{name:`신록`,swatch:`#8fffb0`,fx:`#8fffb0`},{name:`백광`,swatch:`#ffffff`,fx:`#ffffff`}],cleric:[{name:`기본`,swatch:`#ffd76a`},{name:`달빛`,swatch:`#a8d8ff`,fx:`#a8d8ff`},{name:`진홍`,swatch:`#ff5d73`,fx:`#ff7a8a`},{name:`새싹`,swatch:`#8fffb0`,fx:`#8fffb0`},{name:`자수정`,swatch:`#c89aff`,fx:`#c89aff`},{name:`태양`,swatch:`#ff9a4d`,fx:`#ff9a4d`},{name:`장미`,swatch:`#ff9ac8`,fx:`#ff9ac8`},{name:`바다`,swatch:`#6fe0d0`,fx:`#6fe0d0`},{name:`백광`,swatch:`#ffffff`,fx:`#ffffff`},{name:`심해`,swatch:`#4f8fff`,fx:`#4f8fff`}]},a={design:0,color:0,weapon:0,weaponColor:0,skill:0,aura:0},o=[null,{name:`불꽃`,color:`#ff7a3d`,accent:`#ffd34d`,shape:`ember`},{name:`서리`,color:`#8fd4ff`,accent:`#ffffff`,shape:`shard`},{name:`별빛`,color:`#ffd76a`,accent:`#fff6c8`,shape:`star`},{name:`꽃잎`,color:`#ff9ac0`,accent:`#ffe0ec`,shape:`petal`},{name:`번개`,color:`#6fe0ff`,accent:`#ffffff`,shape:`spark`},{name:`그림자`,color:`#8a5ad8`,accent:`#d0b0ff`,shape:`smoke`},{name:`신성`,color:`#ffe08a`,accent:`#fffbe6`,shape:`halo`},{name:`바람`,color:`#7fdc9a`,accent:`#d8ffe0`,shape:`leaf`}],s=(e,t,n=`default`,r,i=`#ffe9a0`,a,o=0)=>({name:e,desc:t,shape:n,color:r,accent:i,mote:a,drift:o}),c={mage:[s(`비전`,`청록빛 마력`),s(`서리`,`얼음 조각과 흩날리는 눈`,`shard`,`#9ad8ff`,`#ffffff`,`#eaf6ff`,.7),s(`별빛`,`별 모양 탄환과 금빛 가루`,`star`,`#ffd76a`,`#fff6c8`,`#fff0a0`,.15)],knight:[s(`강철`,`서늘한 흰 검기`),s(`화염`,`불타는 검기와 튀는 불똥`,`flame`,`#ff7a3d`,`#ffd34d`,`#ffb04d`,-2.4),s(`성광`,`금빛 검기와 솟는 빛줄기`,`ray`,`#ffe08a`,`#ffffff`,`#fff6c8`,-1.2)],ranger:[s(`사냥꾼`,`노란 깃의 화살`),s(`숲`,`초록 화살과 흩날리는 나뭇잎`,`leaf`,`#7fdc7a`,`#d8ffc8`,`#5fc76a`,1.3),s(`폭풍`,`푸른 화살과 번개 잔상`,`spark`,`#6fc8ff`,`#e8f8ff`,`#bfe8ff`,0)],ninja:[s(`강철`,`은빛 칼날`),s(`그림자`,`보라 잔상과 피어오르는 연기`,`smoke`,`#a06cff`,`#e0c8ff`,`#6a3fc0`,-.7),s(`벚꽃`,`분홍 칼날과 떨어지는 꽃잎`,`petal`,`#ff9ac0`,`#ffe0ec`,`#ffb8d2`,1.4)],cleric:[s(`신성`,`따뜻한 금빛`),s(`달빛`,`은청색 빛과 초승달`,`moon`,`#a8c8ff`,`#f0f6ff`,`#d8e6ff`,-.5),s(`장미`,`분홍빛과 떨어지는 꽃잎`,`petal`,`#ff8fb0`,`#ffe0e8`,`#ff9ab8`,1.4)]};function l(e,t){let n=parseInt(e.slice(1),16),r=e=>Math.round((n>>e&255)*(1-t)).toString(16).padStart(2,`0`);return`#${r(16)}${r(8)}${r(0)}`}function u(e,a){let s=t[e.id]?.[a.design]??{look:{}},u={...e.look,...s.look};`cape`in s.look&&!s.look.cape&&delete u.cape;let d=r[e.id]?.[a.color];d&&a.color>0&&(u.outfit=d.primary,u.outfitDark=l(d.primary,.3),u.headColor=d.secondary,u.headDark=l(d.secondary,.3),u.cape&&=l(d.secondary,.15)),u.itemStyle=n[e.id]?.[a.weapon]?.style??0;let f=i[e.id]?.[a.weaponColor];f?.fx&&(u.itemGlow=f.swatch);let p=c[e.id];return{look:u,design:a.design,skill:p[a.skill]??p[0],aura:o[a.aura]??null}}var d={common:{name:`일반`,color:`#b8c4d8`,rate:.55,refund:60},rare:{name:`희귀`,color:`#5cb8ff`,rate:.3,refund:120},epic:{name:`영웅`,color:`#c77dff`,rate:.11,refund:300},legend:{name:`전설`,color:`#ffd34d`,rate:.04,refund:800}},f={cost:200,cost10:1800,pityEpic:10,pityLegend:40,newWeight:3},p={hp:e=>`최대 체력 +${e}`,hpPct:e=>`최대 체력 +${e}%`,damage:e=>`모든 피해 +${e}%`,cooldown:e=>`공격 쿨타임 -${e}%`,speed:e=>`이동 속도 +${e}%`,pickup:e=>`경험치 획득 범위 +${e}%`,regen:e=>`초당 체력 +${e} 회복`,armor:e=>`받는 피해 -${e}%`,xp:e=>`경험치 획득량 +${e}%`,gold:e=>`골드 획득량 +${e}%`,crit:e=>`치명타 확률 +${e}%`,critDmg:e=>`치명타 피해 +${e}%`,area:e=>`공격 범위 +${e}%`,bossDmg:e=>`보스에게 주는 피해 +${e}%`,killHeal:e=>`처치 시 ${e}% 확률로 체력 1 회복`,levelHeal:e=>`레벨업 시 체력 ${e} 회복`,itemLuck:e=>`아이템이 떨어질 확률 +${e}%`,bossGold:e=>`보스 처치 골드 +${e}%`,itemGold:e=>`아이템을 주울 때 골드 +${e}`,invuln:e=>`맞은 뒤 무적 시간 +${e}초`,bossHeal:e=>`보스 처치 시 체력 ${e}% 회복`,killGold:e=>`처치 골드 +${e}%`,timeGold:e=>`생존 시간 골드 +${e}%`,lowHpDmg:e=>`체력이 절반 이하일 때 피해 +${e}%`,fullHpDmg:e=>`체력이 90% 이상일 때 피해 +${e}%`,earlyDmg:e=>`시작 후 2분 동안 피해 +${e}%`,lateDmg:e=>`10분이 지난 뒤 피해 +${e}%`,classDmg:e=>`피해 +${e}%`,dodge:e=>`${e}% 확률로 공격을 피함`,thorns:e=>`맞으면 주변 적에게 피해 ${e}`,reroll:e=>`레벨업 다시 뽑기 +${e}번`},m=(e,t,n,r,i)=>({id:e,name:t,rarity:n,fx:r,hero:i}),h=t=>e.find(e=>e.id===t)?.name??``,g=[m(`grail`,`생명의 성배`,`common`,{hp:14}),m(`feather`,`바람의 깃털`,`common`,{speed:3}),m(`compass`,`탐험가의 나침반`,`common`,{pickup:10}),m(`tome`,`지혜의 서`,`common`,{xp:6}),m(`coin`,`행운의 동전`,`common`,{gold:5}),m(`mark`,`사냥꾼의 표식`,`common`,{bossDmg:8}),m(`leaf`,`재생의 잎`,`common`,{regen:.15}),m(`seed`,`성장의 씨앗`,`common`,{levelHeal:5}),m(`clover`,`네잎클로버`,`common`,{itemLuck:12}),m(`key`,`황금 열쇠`,`common`,{bossGold:10}),m(`whetstone`,`숫돌`,`common`,{damage:3}),m(`bracer`,`수련의 팔찌`,`common`,{cooldown:1.5}),m(`boots`,`여행자의 장화`,`common`,{speed:2,pickup:5}),m(`hourglass`,`모래시계`,`common`,{timeGold:10}),m(`purse`,`두둑한 주머니`,`common`,{killGold:8}),m(`dice`,`행운의 주사위`,`common`,{crit:1.5,itemLuck:6}),m(`horn`,`돌격 나팔`,`common`,{earlyDmg:10}),m(`piggy`,`돼지 저금통`,`common`,{itemGold:8}),m(`scroll`,`고대 두루마리`,`common`,{xp:4,pickup:5}),m(`herb`,`약초 주머니`,`common`,{regen:.1,levelHeal:3}),m(`ring`,`용사의 반지`,`rare`,{damage:5}),m(`crystal`,`마력의 수정`,`rare`,{cooldown:2.5}),m(`shield`,`수호의 방패`,`rare`,{armor:4}),m(`eye`,`매의 눈`,`rare`,{crit:2.5}),m(`amp`,`마력 증폭기`,`rare`,{area:5}),m(`fang`,`흡혈 송곳니`,`rare`,{killHeal:2}),m(`heart`,`거인의 심장`,`rare`,{hpPct:5}),m(`plate`,`강철 흉갑`,`rare`,{hp:10,armor:2}),m(`magnet`,`자철석`,`rare`,{pickup:16}),m(`dagger`,`암살자의 단검`,`rare`,{critDmg:15}),m(`rage`,`분노의 보석`,`rare`,{lowHpDmg:10}),m(`crown`,`완벽주의자의 왕관`,`rare`,{fullHpDmg:8}),m(`sunstone`,`태양석`,`rare`,{lateDmg:8}),m(`trophy`,`사냥 전리품`,`rare`,{bossDmg:6,bossGold:6}),m(`chalice`,`승리의 잔`,`rare`,{bossHeal:8}),m(`cloak`,`그림자 망토`,`rare`,{invuln:.08}),m(`sealMage`,`마법사의 인장`,`epic`,{classDmg:6},`mage`),m(`sealKnight`,`기사의 문장`,`epic`,{classDmg:6},`knight`),m(`sealRanger`,`궁수의 깃`,`epic`,{classDmg:6},`ranger`),m(`sealNinja`,`닌자의 비전서`,`epic`,{classDmg:6},`ninja`),m(`sealCleric`,`성직자의 성표`,`epic`,{classDmg:6},`cleric`),m(`dragonHeart`,`용의 심장`,`epic`,{hp:20,regen:.2}),m(`warDrum`,`전쟁의 북`,`epic`,{damage:4,cooldown:2}),m(`windRune`,`바람의 룬`,`epic`,{speed:3,cooldown:2}),m(`goldCrown`,`황금 왕관`,`epic`,{gold:6,bossGold:8}),m(`sageStone`,`현자의 돌`,`epic`,{xp:8,gold:4}),m(`phoenix`,`불사조의 깃`,`legend`,{hpPct:5,levelHeal:6,bossHeal:6}),m(`excalibur`,`전설의 검`,`legend`,{damage:7,crit:2,critDmg:10}),m(`worldTree`,`세계수의 가지`,`legend`,{hp:15,regen:.2,armor:3}),m(`starShard`,`별의 조각`,`legend`,{area:5,cooldown:3,pickup:10}),m(`bandage`,`낡은 붕대`,`common`,{regen:.12}),m(`ration`,`전투 식량`,`common`,{hp:10,levelHeal:2}),m(`sandal`,`가벼운 샌들`,`common`,{speed:2.5}),m(`lens`,`확대경`,`common`,{area:3}),m(`quill`,`깃펜`,`common`,{xp:5}),m(`pouch`,`가죽 주머니`,`common`,{gold:4,itemGold:4}),m(`charm`,`토끼발 부적`,`common`,{itemLuck:10}),m(`thimble`,`골무`,`common`,{armor:2}),m(`needle`,`바늘`,`common`,{crit:2}),m(`flint`,`부싯돌`,`common`,{earlyDmg:6,damage:1}),m(`candle`,`양초`,`common`,{lateDmg:6}),m(`bell`,`작은 종`,`common`,{bossDmg:5,bossHeal:3}),m(`net`,`채집망`,`common`,{pickup:8,xp:2}),m(`tooth`,`짐승 이빨`,`common`,{critDmg:8}),m(`pebble`,`매끈한 조약돌`,`common`,{cooldown:1.2}),m(`ticket`,`복권`,`common`,{bossGold:8,killGold:5}),m(`gauntlet`,`거인의 장갑`,`rare`,{damage:4,hp:8}),m(`pendulum`,`시계추`,`rare`,{cooldown:2,speed:2}),m(`mirror`,`은거울`,`rare`,{dodge:2}),m(`thornmail`,`가시 갑옷`,`rare`,{thorns:25,armor:2}),m(`talisman`,`수호 부적`,`rare`,{invuln:.06,armor:2}),m(`bloodstone`,`혈석`,`rare`,{killHeal:1.5,lowHpDmg:6}),m(`scope`,`조준경`,`rare`,{crit:2,critDmg:8}),m(`banner`,`전쟁 깃발`,`rare`,{area:4,damage:2}),m(`beacon`,`등대의 불빛`,`rare`,{pickup:12,itemLuck:8}),m(`ledger`,`장부`,`rare`,{gold:6,timeGold:8}),m(`elixir`,`활력의 비약`,`rare`,{hpPct:3,regen:.12}),m(`medal`,`용맹의 훈장`,`rare`,{fullHpDmg:6,bossDmg:5}),m(`astrolabe`,`천체의`,`rare`,{xp:6,lateDmg:5}),m(`berserk`,`광전사의 투구`,`epic`,{lowHpDmg:12,damage:4}),m(`aegis`,`이지스`,`epic`,{armor:4,dodge:2}),m(`mercury`,`수은의 날개`,`epic`,{speed:4,cooldown:2.5}),m(`midas`,`미다스의 손`,`epic`,{gold:10,itemGold:10}),m(`assassin`,`암살자의 인장`,`epic`,{crit:3,critDmg:12}),m(`hydra`,`히드라의 피`,`epic`,{regen:.3,hpPct:4}),m(`stormcall`,`폭풍의 뿔피리`,`epic`,{area:6,bossDmg:8}),m(`oracle`,`예언자의 수정구`,`epic`,{xp:10,reroll:1}),m(`titanHeart`,`타이탄의 심장`,`legend`,{hpPct:8,armor:3,thorns:40}),m(`chrono`,`시간의 모래`,`legend`,{cooldown:4,speed:3,earlyDmg:8}),m(`dragonHoard`,`용의 보물`,`legend`,{gold:12,bossGold:15,itemLuck:12})],_=e=>String(Math.round(e*100)/100);function v(e,t=1){let n=Object.keys(e.fx).map(n=>p[n](Number(_(e.fx[n]*t))));return(e.hero?`${h(e.hero)} 전용 · `:``)+n.join(` · `)}function y(e,t){let n=Object.fromEntries(Object.keys(p).map(e=>[e,0]));for(let r of g){let i=Math.min(3,e[r.id]??0);if(!(!i||r.hero&&r.hero!==t))for(let e of Object.keys(r.fx))n[e]+=r.fx[e]*i}return n}function b(e){e.pity.epic++,e.pity.legend++;let t;if(e.pity.legend>=f.pityLegend)t=`legend`;else{let n=Math.random();t=n<d.legend.rate?`legend`:n<d.legend.rate+d.epic.rate?`epic`:n<d.legend.rate+d.epic.rate+d.rare.rate?`rare`:`common`,e.pity.epic>=f.pityEpic&&(t===`common`||t===`rare`)&&(t=`epic`)}t===`legend`&&(e.pity.legend=0),(t===`legend`||t===`epic`)&&(e.pity.epic=0);let n=t=>e.relics[t.id]??0,r=e=>n(e)<3?f.newWeight:1,i=g.filter(e=>e.rarity===t),a=Math.random()*i.reduce((e,t)=>e+r(t),0),o=i[0];for(let e of i)if((a-=r(e))<=0){o=e;break}return n(o)>=3?{relic:o,isNew:!1,level:3,refund:d[t].refund}:(e.relics[o.id]=n(o)+1,{relic:o,isNew:!0,level:e.relics[o.id],refund:0})}var x={maxHp:100,hp:100,speed:220,damageMul:1,cooldownMul:1,pickup:110,regen:0,armor:0,crit:.05,critMul:2},S=1.9,C=.75,w=(e,t,n)=>e>=6?n:t,T=(e,t,n,r,i,a,o)=>({id:t,name:n,kind:`weapon`,color:r,maxLevel:6,text:i,hero:e,spec:o,evo:{name:a[0],text:a[1]}}),E=(...e)=>({...T(...e),ultimate:!0}),D=[T(`mage`,`bolt`,`에너지 볼트`,`#5cf0ff`,`가까운 적에게 자동 발사`,[`성운 탄막`,`다섯 갈래로 쏟아지며 적을 꿰뚫는다`],{type:`shot`,model:`bolt`,cooldown:.5,speed:620,life:1.2,range:650,radius:10,target:`nearest`,damage:e=>w(e,12+5*(e-1),42),count:e=>w(e,1+Math.floor(e/2),5),pierce:e=>w(e,0,2)}),T(`mage`,`fireball`,`화염구`,`#ff9a4d`,`닿으면 폭발하는 불덩이`,[`유성우`,`세 개의 유성이 거대한 폭발을 일으킨다`],{type:`shot`,model:`fireball`,cooldown:2.2,speed:340,life:2.2,range:600,radius:14,target:`random`,damage:e=>w(e,24+10*(e-1),85),count:e=>w(e,e>=4?2:1,3),explode:e=>w(e,75+10*e,160)}),T(`mage`,`lightning`,`번개`,`#a8d8ff`,`무작위 적에게 벼락이 떨어진다`,[`천벌`,`여섯 줄기의 벼락이 한꺼번에 내리친다`],{type:`strike`,visual:`lightning`,cooldown:1.5,range:520,color:`#a8d8ff`,damage:e=>w(e,22+9*(e-1),78),count:e=>w(e,1+Math.floor(e/2),6),radius:e=>w(e,60,85)}),T(`mage`,`vortex`,`중력 구체`,`#b48cff`,`적을 한곳으로 끌어모아 짓누른다`,[`특이점`,`더 넓게 끌어모으고 마지막에 크게 터진다`],{type:`special`,kind:`vortex`,cooldown:6,color:`#b48cff`,damage:e=>w(e,13+6*(e-1),43),radius:e=>w(e,110+8*e,190),count:()=>1,duration:e=>w(e,2.4,3.6)}),T(`knight`,`slash`,`검기`,`#bff3ff`,`가까운 적 방향으로 넓게 벤다`,[`회전 참격`,`주변 전체를 한 바퀴 휩쓴다`],{type:`slash`,cooldown:.8,color:`#bff3ff`,damage:e=>w(e,16+7*(e-1),62),range:e=>w(e,115+12*e,205),both:e=>e>=3,full:e=>e>=6}),T(`knight`,`shield`,`수호 방패`,`#e6eefb`,`주위를 돌며 적을 밀쳐 내는 방패`,[`불굴의 성벽`,`다섯 장의 방패가 빈틈없이 에워싼다`],{type:`orbit`,model:`shield`,radius:85,spin:2.4,hitCooldown:.5,hitRadius:26,damage:e=>w(e,10+5*e,52),count:e=>w(e,1+Math.floor(e/2),5)}),T(`knight`,`quake`,`대지 강타`,`#ffb04d`,`땅을 내리쳐 주변을 휩쓴다`,[`대지 분쇄`,`훨씬 넓은 충격이 두 번 연달아 퍼진다`],{type:`nova`,cooldown:2.6,color:`#ffb04d`,damage:e=>w(e,16+9*e,88),radius:e=>w(e,120+22*e,300),twice:e=>e>=6}),T(`knight`,`counter`,`반격의 갑주`,`#ffd76a`,`맞는 순간 충격파로 되받아친다`,[`응징의 갑주`,`훨씬 넓은 충격파가 적을 얼려 세운다`],{type:`special`,kind:`counter`,cooldown:1.2,color:`#ffd76a`,damage:e=>w(e,40+18*(e-1),215),radius:e=>w(e,150+12*e,280),count:()=>1,duration:e=>w(e,0,1.2)}),T(`ranger`,`arrow`,`관통 화살`,`#ffd76a`,`적을 꿰뚫는 빠른 화살`,[`폭풍 화살`,`다섯 발이 끝까지 모든 적을 꿰뚫는다`],{type:`shot`,model:`arrow`,cooldown:.95,speed:820,life:1.1,range:700,radius:9,target:`fan`,spread:.16,damage:e=>w(e,14+6*(e-1),56),count:e=>w(e,1+Math.floor((e-1)/2),5),pierce:e=>w(e,2+e,99)}),T(`ranger`,`boomerang`,`사냥 부메랑`,`#8fe0b0`,`날아갔다 돌아오며 모두 벤다`,[`쌍둥이 초승달`,`네 개의 부메랑이 사방으로 날아간다`],{type:`shot`,model:`boomerang`,cooldown:1.7,speed:560,life:3.5,range:500,radius:24,target:`nearest`,damage:e=>w(e,12+5*(e-1),46),count:e=>w(e,1+Math.floor(e/3),4),pierce:()=>1/0,returns:!0}),T(`ranger`,`rain`,`화살비`,`#ffe9a0`,`여러 적의 머리 위로 화살이 쏟아진다`,[`화살 폭풍`,`열두 곳에 동시에 화살이 쏟아진다`],{type:`strike`,visual:`arrows`,cooldown:1.8,range:480,color:`#ffe9a0`,damage:e=>w(e,12+5*(e-1),42),count:e=>w(e,2+e,12),radius:e=>w(e,48,60)}),T(`ranger`,`trap`,`사냥 덫`,`#c8a060`,`지나간 자리에 밟으면 터지는 덫을 놓는다`,[`연쇄 폭뢰`,`일곱 개의 덫이 넓게 터지며 적을 묶는다`],{type:`special`,kind:`trap`,cooldown:2.4,color:`#ffb04d`,damage:e=>w(e,34+14*(e-1),235),radius:e=>w(e,85+6*e,150),count:e=>w(e,2+Math.floor(e/2),7),duration:()=>20}),T(`ninja`,`orbit`,`회전 표창`,`#9adfff`,`주위를 도는 표창`,[`칼날 폭풍`,`여덟 개의 표창이 넓게 휘몰아친다`],{type:`orbit`,model:`shuriken`,radius:110,spin:3.2,hitCooldown:.4,hitRadius:20,damage:e=>w(e,8+3*e,26),count:e=>w(e,e+1,8)}),T(`ninja`,`kunai`,`쿠나이 난사`,`#cfd9ea`,`가까운 적에게 부채꼴로 던진다`,[`천 개의 칼날`,`열한 자루가 적을 꿰뚫고 지나간다`],{type:`shot`,model:`kunai`,cooldown:.7,speed:760,life:.6,range:420,radius:8,target:`fan`,spread:.2,damage:e=>w(e,9+3*(e-1),24),count:e=>w(e,2+e,11),pierce:e=>w(e,0,1)}),T(`ninja`,`shadow`,`그림자 베기`,`#b48cff`,`앞뒤를 동시에 빠르게 벤다`,[`그림자 난무`,`주변 전체를 한 바퀴 베어 낸다`],{type:`slash`,cooldown:.65,color:`#b48cff`,damage:e=>w(e,11+5*(e-1),40),range:e=>w(e,95+9*e,175),both:()=>!0,full:e=>e>=6}),T(`ninja`,`clone`,`그림자 분신`,`#8a5ad8`,`제자리에 남아 주변을 베는 분신을 세운다`,[`분신술`,`두 분신이 더 오래, 더 넓게 벤다`],{type:`special`,kind:`clone`,cooldown:7,color:`#a06cff`,damage:e=>w(e,12+5*(e-1),44),radius:e=>w(e,120+8*e,190),count:e=>w(e,1,2),duration:e=>w(e,4,6)}),T(`cleric`,`aura`,`성역`,`#ffe9a0`,`발밑 마법진이 계속 피해를 준다`,[`대성역`,`훨씬 넓은 마법진이 강하게 태운다`],{type:`aura`,tick:.5,color:`#ffd76a`,damage:e=>w(e,6+3.5*e,38),radius:e=>w(e,85+13*e,225)}),T(`cleric`,`judge`,`심판의 빛`,`#fff1b8`,`하늘에서 빛기둥이 내리꽂힌다`,[`최후의 심판`,`네 개의 거대한 빛기둥이 내리꽂힌다`],{type:`strike`,visual:`light`,cooldown:2.4,range:480,color:`#ffe9a0`,damage:e=>w(e,32+13*(e-1),135),count:e=>w(e,1+Math.floor(e/3),4),radius:e=>w(e,85+8*e,155)}),T(`cleric`,`holy`,`신성 폭발`,`#fff1b8`,`주기적으로 주변에 빛을 터뜨린다`,[`신성 초신성`,`훨씬 넓은 빛이 두 번 연달아 터진다`],{type:`nova`,cooldown:3,color:`#ffe9a0`,damage:e=>w(e,18+10*e,100),radius:e=>w(e,130+25*e,330),twice:e=>e>=6}),T(`cleric`,`barrier`,`수호의 장막`,`#9ad8ff`,`공격을 한 번 막아 주고, 깨질 때 빛이 터지며 회복한다`,[`천상의 장막`,`두 번 막아 주고 훨씬 넓게 터진다`],{type:`special`,kind:`barrier`,cooldown:7,color:`#bfe8ff`,damage:e=>w(e,90+36*(e-1),660),radius:e=>w(e,170+10*e,280),count:e=>w(e,1,2),duration:()=>0}),E(`mage`,`meteor`,`운석 낙하`,`#ff8a3d`,`하늘에서 운석이 떨어져 넓게 폭발한다`,[`대재앙`,`다섯 개의 운석이 넓은 범위를 초토화한다`],{type:`strike`,visual:`meteor`,cooldown:3.6,range:560,color:`#ff8a3d`,damage:e=>w(e,40+14*(e-1),150),count:e=>w(e,1+Math.floor(e/2),5),radius:e=>w(e,110+8*e,190)}),E(`knight`,`wave`,`검기 파동`,`#bff3ff`,`모든 적을 가르며 날아가는 거대한 검기`,[`천지 가르기`,`네 줄기의 거대한 검기가 모든 것을 가른다`],{type:`shot`,model:`wave`,cooldown:1.8,speed:520,life:1.3,range:600,radius:46,target:`nearest`,damage:e=>w(e,34+12*(e-1),130),count:e=>w(e,1+Math.floor(e/3),4),pierce:()=>1/0}),E(`ranger`,`volley`,`사방 일제 사격`,`#ffd76a`,`사방으로 화살을 한꺼번에 쏜다`,[`천 개의 화살`,`스물여덟 발이 사방으로 꿰뚫고 나간다`],{type:`shot`,model:`arrow`,cooldown:2.6,speed:760,life:.9,range:500,radius:9,target:`ring`,damage:e=>w(e,16+6*(e-1),60),count:e=>w(e,8+2*e,28),pierce:e=>w(e,1,3)}),E(`ninja`,`storm`,`대형 표창`,`#9adfff`,`큰 표창이 사방으로 날아갔다 돌아온다`,[`수라의 바람개비`,`여덟 개의 대형 표창이 사방을 휩쓸고 돌아온다`],{type:`shot`,model:`bigShuriken`,cooldown:2.4,speed:600,life:3.5,range:600,radius:34,target:`ring`,damage:e=>w(e,18+7*(e-1),70),count:e=>w(e,3+Math.floor(e/2),8),pierce:()=>1/0,returns:!0}),E(`cleric`,`orbs`,`빛의 구슬`,`#fff1b8`,`빛나는 구슬이 넓게 공전하며 적을 태운다`,[`천상의 고리`,`일곱 개의 빛 구슬이 넓게 공전한다`],{type:`orbit`,model:`orb`,radius:170,spin:1.9,hitCooldown:.35,hitRadius:30,damage:e=>w(e,14+6*e,70),count:e=>w(e,2+Math.floor(e/2),7)}),{id:`might`,name:`파괴력`,kind:`passive`,color:`#ff6b5c`,maxLevel:5,text:`모든 피해 +15%`,apply:e=>{e.damageMul+=.15}},{id:`haste`,name:`가속 회로`,kind:`passive`,color:`#7dff7a`,maxLevel:5,text:`공격 쿨타임 -10%`,apply:e=>{e.cooldownMul*=.9}},{id:`swift`,name:`날개 장화`,kind:`passive`,color:`#5c9dff`,maxLevel:5,text:`이동 속도 +10%`,apply:e=>{e.speed+=x.speed*.1}},{id:`vital`,name:`강화 외피`,kind:`passive`,color:`#ff4d6d`,maxLevel:5,text:`최대 체력 +20, 체력 20 회복`,apply:e=>{e.maxHp+=20,e.hp=Math.min(e.maxHp,e.hp+20)}},{id:`magnet`,name:`자석`,kind:`passive`,color:`#6dffcf`,maxLevel:5,text:`경험치 획득 범위 +30%`,apply:e=>{e.pickup+=x.pickup*.3}},{id:`keen`,name:`예리한 눈`,kind:`passive`,color:`#ffe14d`,maxLevel:5,text:`치명타 확률 +5%`,apply:e=>{e.crit+=.05}},{id:`lethal`,name:`급소 공략`,kind:`passive`,color:`#ff9a3d`,maxLevel:5,text:`치명타 피해 +20%`,apply:e=>{e.critMul+=.2}},{id:`guard`,name:`굳건한 방패`,kind:`passive`,color:`#9ad0ff`,maxLevel:5,text:`받는 피해 -5%`,apply:e=>{e.armor=Math.min(.75,e.armor+.05)}},{id:`mend`,name:`재생의 숨결`,kind:`passive`,color:`#8fe6a0`,maxLevel:5,text:`초당 체력 +0.5 회복`,apply:e=>{e.regen+=.5}},{id:`xMight`,name:`한계 돌파: 힘`,kind:`passive`,color:`#ff6b5c`,maxLevel:999,endless:!0,text:`모든 피해 +6%`,apply:e=>{e.damageMul+=.06}},{id:`xVital`,name:`한계 돌파: 생명`,kind:`passive`,color:`#ff4d6d`,maxLevel:999,endless:!0,text:`최대 체력 +15, 체력 30 회복`,apply:e=>{e.maxHp+=15,e.hp=Math.min(e.maxHp,e.hp+30)}},{id:`xHaste`,name:`한계 돌파: 속공`,kind:`passive`,color:`#7dff7a`,maxLevel:999,endless:!0,text:`공격 쿨타임 -3%`,apply:e=>{e.cooldownMul*=.97}},{id:`xLethal`,name:`한계 돌파: 일격`,kind:`passive`,color:`#ffe14d`,maxLevel:999,endless:!0,text:`치명타 확률 +2%, 치명타 피해 +12%`,apply:e=>{e.crit+=.02,e.critMul+=.12}}],O=e=>D.find(t=>t.id===e),k=(e,t=!1)=>D.filter(n=>n.hero===e&&(t||!n.ultimate));function A(e,t){let n=e.spec;if(!n)return e.text;let r=!!e.evo&&t>=e.maxLevel,i=`피해 ${n.damage(t)}`,a=i;if(n.type===`shot`){a=`${i} · ${n.count(t)}발`;let e=n.pierce?.(t);e&&Number.isFinite(e)&&(a+=` · 관통 ${e}`),n.explode&&(a+=` · 폭발 ${n.explode(t)}`)}else if(n.type===`slash`)a=`${i} · 범위 ${n.range(t)}${n.full?.(t)?` · 전방위`:n.both(t)?` · 앞뒤`:``}`;else if(n.type===`special`){let e=n.count(t),r=n.duration(t);a=`${i} · 범위 ${n.radius(t)}${e>1?` · ${e}${n.kind===`barrier`?`회`:`개`}`:``}${r&&n.kind!==`trap`&&n.kind!==`counter`?` · ${r}초`:``}`}else a=n.type===`nova`||n.type===`aura`?`${i} · 범위 ${n.radius(t)}`:n.type===`strike`?`${i} · ${n.count(t)}회`:`${i} · ${n.count(t)}개`;return`${r?e.evo.text:e.text}
${a}`}var j=(e,t)=>e.evo&&t>=e.maxLevel?e.evo.name:e.name;function ee(e){return Math.floor(3+e*2+e**1.8+.02*e**3)}var M={base:45,growth:1.25,big:3.5},te={hp:{char:`체`,name:`단련된 몸`,text:e=>`최대 체력 +${e}`},damage:{char:`공`,name:`날카로운 무기`,text:e=>`모든 피해 +${e}%`},cooldown:{char:`쿨`,name:`숙련`,text:e=>`공격 쿨타임 -${e}%`},speed:{char:`속`,name:`가벼운 발`,text:e=>`이동 속도 +${e}%`},pickup:{char:`범`,name:`수집가`,text:e=>`경험치 획득 범위 +${e}%`},regen:{char:`생`,name:`재생`,text:e=>`초당 체력 +${e} 회복`},armor:{char:`방`,name:`굳은살`,text:e=>`받는 피해 -${e}%`},xp:{char:`경`,name:`통찰`,text:e=>`경험치 획득량 +${e}%`},gold:{char:`골`,name:`탐욕`,text:e=>`골드 획득량 +${e}%`},crit:{char:`치`,name:`예리함`,text:e=>`치명타 확률 +${e}%`},critDmg:{char:`급`,name:`급소 공략`,text:e=>`치명타 피해 +${e}%`}},N={crit:{name:`치명 일격`,text:`공격이 10% 확률로 2배 피해`},startLv2:{name:`준비된 자`,text:`시작 무기를 2레벨로 들고 시작`},revive:{name:`불사조의 깃털`,text:`한 판에 한 번, 체력 절반으로 부활`},bossHeal:{name:`승리의 숨결`,text:`보스를 처치하면 체력 30% 회복`},invuln:{name:`구르기`,text:`맞은 뒤 무적 시간 +0.3초`},itemLuck:{name:`행운의 발견`,text:`아이템이 떨어질 확률 +50%`},extraChoice:{name:`넓은 식견`,text:`레벨업 선택지가 4장으로 늘어난다`},reroll:{name:`다시 한 번`,text:`한 판에 2번, 레벨업 선택지를 다시 뽑는다`},itemGold:{name:`황금 손`,text:`아이템을 주울 때마다 골드 +30`},bossGold:{name:`현상금 사냥꾼`,text:`보스 처치 골드 2배`},headStart:{name:`선행 학습`,text:`레벨 2로 시작 (강화 하나를 바로 고른다)`},mastery:{name:`직업 숙련`,text:`쿨타임 -5%`},awaken:{name:`각성`,text:`모든 피해 +10%`},overpower:{name:`압도`,text:`공격 범위 +10%`},bossSlayer:{name:`거인 사냥꾼`,text:`보스에게 주는 피해 +15%`},jackpot:{name:`대박`,text:`골드 획득량 +15%`},scholar:{name:`석학`,text:`경험치 획득량 +10%`},secondWind:{name:`재정비`,text:`레벨이 오를 때 체력 10 회복`},vampire:{name:`생명 흡수`,text:`적을 처치하면 3% 확률로 체력 1 회복`},luck2:{name:`보물 사냥꾼`,text:`아이템이 떨어질 확률 +50%`},reroll2:{name:`한 번 더`,text:`레벨업 선택지 다시 뽑기 +2번`},mastery2:{name:`달인`,text:`쿨타임 -5%`},awaken2:{name:`초월`,text:`모든 피해 +10%`},executioner:{name:`처형인`,text:`치명타 피해 +25%`},sharpEye:{name:`꿰뚫는 눈`,text:`치명타 확률 +5%`},overkill:{name:`파멸`,text:`모든 피해 +15%`},fortune:{name:`황금기`,text:`골드 획득량 +25%`},banker:{name:`수집광`,text:`아이템을 주울 때마다 골드 +30`},genius:{name:`천재`,text:`경험치 획득량 +15%`},fortress:{name:`철옹성`,text:`받는 피해 -8%`},revive2:{name:`두 번째 깃털`,text:`한 판에 한 번 더, 체력 절반으로 부활`},titan:{name:`거인의 피`,text:`최대 체력 +15%`},reroll3:{name:`끝없는 탐구`,text:`레벨업 선택지 다시 뽑기 +3번`},swift:{name:`질풍`,text:`이동 속도 +8%`},area2:{name:`광역`,text:`공격 범위 +12%`},awaken3:{name:`극의`,text:`모든 피해 +15%`},mastery3:{name:`무아지경`,text:`쿨타임 -6%`},limit:{name:`한계 초월`,text:`모든 피해 +12%, 쿨타임 -4%`}},ne=`core`,re=[1,3,5,7,9,11,13,15],ie=(e,t,n,r,i,a)=>({id:e,name:t,color:n,angle:r,trunk:i,twigs:a.map((e,t)=>({from:re[t],side:t%2?-1:1,nodes:e}))}),ae=[ie(`atk`,`공격`,`#ff6b5c`,-90,[`damage:3`,`damage:3`,`cooldown:2`,`damage:3`,`K:startLv2`,`damage:3`,`cooldown:2`,`K:crit`,`damage:3`,`cooldown:2`,`K:overpower`,`crit:1`,`damage:4`,`critDmg:5`,`damage:4`,`crit:1`,`K:executioner`],[[`damage:3`,`damage:3`,`cooldown:2`],[`damage:3`,`damage:3`,`damage:4`,`damage:4`],[`cooldown:2`,`damage:3`,`damage:3`,`cooldown:2`],[`damage:3`,`damage:3`,`cooldown:2`,`damage:4`,`crit:1`],[`damage:3`,`damage:4`,`damage:4`,`K:bossSlayer`,`critDmg:5`],[`crit:1`,`critDmg:5`,`damage:4`,`crit:1`,`K:sharpEye`],[`damage:4`,`cooldown:2`,`damage:4`,`critDmg:5`,`damage:5`],[`crit:1`,`damage:5`,`critDmg:8`,`damage:5`,`K:overkill`]]),ie(`gold`,`재화`,`#ffd34d`,-18,[`gold:7`,`xp:4`,`gold:7`,`xp:4`,`K:itemGold`,`gold:7`,`xp:4`,`K:bossGold`,`gold:8`,`xp:5`,`K:jackpot`,`gold:8`,`xp:5`,`gold:10`,`xp:5`,`gold:10`,`K:fortune`],[[`gold:7`,`xp:4`,`gold:7`],[`xp:4`,`gold:7`,`K:headStart`,`gold:8`],[`xp:4`,`gold:7`,`gold:8`,`xp:5`],[`gold:8`,`xp:5`,`gold:8`,`gold:10`,`gold:8`],[`xp:5`,`gold:8`,`xp:5`,`K:scholar`,`xp:5`],[`gold:8`,`xp:5`,`gold:10`,`xp:5`,`K:banker`],[`xp:5`,`gold:10`,`xp:6`,`gold:10`,`gold:12`],[`gold:10`,`xp:6`,`gold:12`,`xp:6`,`K:genius`]]),ie(`def`,`생존`,`#62e06a`,54,[`hp:10`,`hp:10`,`regen:0.25`,`hp:10`,`K:bossHeal`,`armor:3`,`hp:10`,`K:revive`,`hp:12`,`armor:3`,`K:secondWind`,`hp:15`,`armor:2`,`regen:0.3`,`hp:15`,`armor:2`,`K:fortress`],[[`hp:10`,`armor:3`,`hp:10`],[`regen:0.25`,`hp:10`,`K:invuln`,`hp:12`],[`armor:3`,`regen:0.25`,`hp:10`,`regen:0.25`],[`hp:12`,`armor:3`,`hp:12`,`regen:0.3`,`hp:12`],[`hp:12`,`hp:12`,`armor:3`,`K:vampire`,`regen:0.3`],[`hp:15`,`armor:2`,`hp:15`,`regen:0.3`,`K:revive2`],[`hp:15`,`hp:15`,`armor:2`,`hp:20`,`regen:0.4`],[`armor:2`,`hp:20`,`regen:0.4`,`hp:20`,`K:titan`]]),ie(`util`,`탐험`,`#5cb8ff`,126,[`speed:2`,`pickup:7`,`speed:2`,`pickup:7`,`K:itemLuck`,`speed:2`,`pickup:7`,`K:extraChoice`,`speed:2`,`pickup:8`,`K:luck2`,`speed:2`,`pickup:8`,`cooldown:1.5`,`speed:2`,`pickup:8`,`K:reroll3`],[[`pickup:7`,`speed:2`,`pickup:7`],[`cooldown:1.5`,`speed:2`,`K:reroll`,`speed:2`],[`hp:8`,`cooldown:1.5`,`hp:8`,`pickup:8`],[`pickup:8`,`speed:2`,`cooldown:1.5`,`hp:8`,`pickup:8`],[`speed:2`,`pickup:8`,`hp:8`,`K:reroll2`,`speed:2`],[`pickup:8`,`speed:2`,`crit:1`,`hp:10`,`K:swift`],[`cooldown:1.5`,`pickup:8`,`speed:2`,`crit:1`,`hp:10`],[`speed:2`,`cooldown:2`,`pickup:10`,`critDmg:5`,`K:area2`]])],oe=ie(``,``,`#c89aff`,198,[`WD:0:8`,`hp:10`,`WD:1:8`,`WC:0:5`,`K:mastery`,`WD:2:8`,`damage:4`,`K:awaken`,`WD:0:8`,`WD:1:8`,`K:awaken2`,`WD:0:10`,`WD:1:10`,`WD:2:10`,`damage:5`,`crit:2`,`K:awaken3`],[[`WD:0:8`,`WC:0:5`,`WD:0:10`],[`WD:1:8`,`WC:1:5`,`WD:1:10`,`WC:1:5`],[`WD:2:8`,`WC:2:5`,`WD:2:10`,`WC:2:5`],[`WD:0:8`,`WD:1:8`,`WD:2:8`,`damage:4`,`WC:0:5`],[`WC:0:5`,`WD:2:10`,`hp:15`,`K:mastery2`,`critDmg:8`],[`WD:0:10`,`WC:0:5`,`WD:0:12`,`crit:1`,`K:mastery3`],[`WD:1:10`,`WC:1:5`,`WD:1:12`,`WD:2:10`,`WD:2:12`],[`WC:2:5`,`damage:5`,`critDmg:8`,`hp:20`,`K:limit`]]),se=e=>Math.round(e/5)*5,P=function(){let t=[],n=(e,n)=>{let r=n?k(n.id):[],i=(i,a,o,s,c,l,u)=>{let[d,f,p]=a.split(`:`),m=d===`K`,h=M.base*M.growth**(c-1)*(m?M.big:1),g={id:i,branch:e.name,color:e.color,x:Math.round(o),y:Math.round(s),cost:se(h),parent:l,big:m,hero:n?.id,core:n?u:void 0},_=n?`${n.name} 전용 · `:``;if(m){let e=f;t.push({...g,key:e,char:`★`,name:N[e].name,text:_+N[e].text})}else if(d===`WD`||d===`WC`){let e=r[Number(f)],n=e.spec?.type===`orbit`||e.spec?.type===`aura`,i=d===`WC`&&!n,a=Number(p);t.push({...g,weapon:e.id,weaponKind:i?`cd`:`dmg`,amount:a,char:`무`,name:`${e.name} ${i?`숙련`:`연마`}`,text:`${_}${e.name} ${i?`쿨타임 -${a}%`:`피해 +${a}%`}`})}else{let e=d,n=Number(f);t.push({...g,stat:e,amount:n,char:te[e].char,name:te[e].name,text:_+te[e].text(n)})}},a=e.angle*Math.PI/180,o=Math.cos(a),s=Math.sin(a);e.trunk.forEach((t,n)=>{let r=130+n*105;i(`${e.id}${n}`,t,o*r,s*r,n+1,n===0?ne:`${e.id}${n-1}`,n<8)});for(let t of e.twigs){let n=130+t.from*105,r=-s*t.side,a=o*t.side;t.nodes.forEach((c,l)=>{let u=86*(l+1),d=60*(l+1);i(`${e.id}${t.from}t${l}`,c,o*(n+d)+r*u,s*(n+d)+a*u,t.from+2+l,l===0?`${e.id}${t.from}`:`${e.id}${t.from}t${l-1}`,t.from<=5&&l<3)})}};for(let e of ae)n(e);for(let t of e)n({...oe,id:t.id,name:t.name},t);return t}(),F=e=>P.find(t=>t.id===e),ce=(e,t)=>!e.includes(t.id)&&(t.parent===`core`||e.includes(t.parent)),le=e=>P.filter(t=>!t.hero||t.hero===e);function ue(e,t){let n=P.filter(e=>e.hero===t&&e.core),r=n.filter(t=>e.includes(t.id)).length;return{done:r,total:n.length,complete:r===n.length}}function de(e,t,n={},r=``){let i=y(n,r),a={hp:0,damage:0,cooldown:0,speed:0,pickup:0,regen:0,armor:0,xp:0,gold:0,crit:0,critDmg:0},o=new Set,s={},c={};for(let t of e){let e=F(t);if(!(!e||e.hero&&e.hero!==r)&&(e.stat&&(a[e.stat]+=e.amount??0),e.key&&o.add(e.key),e.weapon)){let t=e.weaponKind===`cd`?c:s;t[e.weapon]=(t[e.weapon]??0)+(e.amount??0)/100}}let l=(e,t)=>o.has(e)?t:0;return t.maxHp=Math.round((t.maxHp+a.hp+i.hp)*(1+i.hpPct/100+l(`titan`,.15))),t.hp=t.maxHp,t.damageMul+=(a.damage+i.damage+i.classDmg)/100+l(`awaken`,.1)+l(`awaken2`,.1)+l(`overkill`,.15)+l(`awaken3`,.15)+l(`limit`,.12),t.cooldownMul*=(1-a.cooldown/100)*(1-i.cooldown/100)*(1-l(`mastery`,.05))*(1-l(`mastery2`,.05))*(1-l(`mastery3`,.06))*(1-l(`limit`,.04)),t.speed*=1+(a.speed+i.speed)/100+l(`swift`,.08),t.pickup*=1+(a.pickup+i.pickup)/100,t.regen+=a.regen+i.regen,t.armor=Math.min(.6,t.armor+(a.armor+i.armor)/100+l(`fortress`,.08)),t.crit+=(a.crit+i.crit)/100+l(`crit`,.1)+l(`sharpEye`,.05),t.critMul+=(a.critDmg+i.critDmg)/100+l(`executioner`,.25),{xpMul:1+(a.xp+i.xp)/100+l(`scholar`,.1)+l(`genius`,.15),goldMul:1+(a.gold+i.gold)/100+l(`jackpot`,.15)+l(`fortune`,.25),revives:l(`revive`,1)+l(`revive2`,1),rerolls:l(`reroll`,2)+l(`reroll2`,2)+l(`reroll3`,3)+Math.round(i.reroll),extraChoice:l(`extraChoice`,1),startLv2:o.has(`startLv2`),headStart:o.has(`headStart`),bossHeal:l(`bossHeal`,.3)+i.bossHeal/100,invuln:l(`invuln`,.3)+i.invuln,itemLuck:1+l(`itemLuck`,.5)+l(`luck2`,.5)+i.itemLuck/100,itemGold:l(`itemGold`,30)+l(`banker`,30)+i.itemGold,bossGoldMul:1+l(`bossGold`,1)+i.bossGold/100,weaponDmg:s,weaponCd:c,ultimate:!!r&&ue(e,r).complete,area:1+i.area/100+l(`overpower`,.1)+l(`area2`,.12),bossDmg:1+i.bossDmg/100+l(`bossSlayer`,.15),killHeal:i.killHeal/100+l(`vampire`,.03),levelHeal:i.levelHeal+l(`secondWind`,10),lowHpDmg:i.lowHpDmg/100,fullHpDmg:i.fullHpDmg/100,earlyDmg:i.earlyDmg/100,lateDmg:i.lateDmg/100,killGoldMul:1+i.killGold/100,timeGoldMul:1+i.timeGold/100,dodge:Math.min(.3,i.dodge/100),thorns:i.thorns}}var fe={boost:1.5,perKill:.2,killSoft:3e3,killHard:9e3,perBoss:100,per10Seconds:2},pe=new URLSearchParams(location.search),me=pe.get(`sim`)===`empty`,he=pe.get(`sim`)===`half`,ge=(Number(pe.get(`limit`))||20)*60,_e=Number(pe.get(`runs`))||10;function ve(){let t={};if(he)for(let e of g)(e.rarity===`common`||e.rarity===`rare`)&&(t[e.id]=1);else if(!me)for(let e of g)t[e.id]=3;let n=pe.get(`hero`);return e.filter(e=>!n||e.id===n).flatMap(e=>{let n=le(e.id).slice().sort((e,t)=>e.cost-t.cost),r=me?[]:(he?n.slice(0,Math.floor(n.length/2)):n).map(e=>e.id);return Array.from({length:_e},()=>({hero:e.id,tree:r,relics:t}))})}var ye=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,be=e=>e.length?e.reduce((e,t)=>e+t,0)/e.length:0;function xe(t){return e.map(e=>{let n=t.filter(t=>t.hero===e.id),r=n.map(e=>e.time);return{hero:e.name,runs:n.length,survived:n.filter(e=>e.survived).length,avgTime:ye(be(r)),minTime:ye(r.length?Math.min(...r):0),maxTime:ye(r.length?Math.max(...r):0),avgLevel:Math.round(be(n.map(e=>e.level))),avgKills:Math.round(be(n.map(e=>e.kills))),avgGold:Math.round(be(n.map(e=>e.gold)))}})}var Se=class{constructor(e){this.total=e,this.root=document.createElement(`div`),this.root.style.cssText=`position:fixed;inset:0;z-index:50;padding:28px;overflow:auto;background:#0b1a20;color:#e6f2f6;font:600 15px/1.6 system-ui,sans-serif;pointer-events:auto`,document.body.appendChild(this.root)}draw(t,n){let r=`padding:4px 14px 4px 0;text-align:left;white-space:nowrap`,i=[`직업`,`끝난 판`,`${ge/60}분 생존`,`평균 생존`,`최단`,`최장`,`평균 레벨`,`평균 처치`,`평균 골드`].map(e=>`<th style="${r};color:#8fb4c2">${e}</th>`).join(``),a=xe(t).map(e=>`<tr>${[e.hero,`${e.runs} / ${_e}`,e.runs?`${e.survived}판`:`-`,e.runs?e.avgTime:`-`,e.runs?e.minTime:`-`,e.runs?e.maxTime:`-`,e.runs?e.avgLevel:`-`,e.runs?e.avgKills:`-`,e.runs?e.avgGold:`-`].map(e=>`<td style="${r}">${e}</td>`).join(``)}</tr>`).join(``),o=t.length>=this.total?`<span style="color:#8fe6a0">모든 판이 끝났습니다.</span>`:n?`진행 중: ${(t=>e.find(e=>e.id===t)?.name??t)(n.hero)} · ${ye(n.time)} · Lv.${n.level}`:`준비 중`;this.root.innerHTML=`<div style="font-size:20px;font-weight:800;margin-bottom:4px">밸런스 시뮬레이션</div><div style="color:#8fb4c2;margin-bottom:14px">${me?`지도와 유물을 하나도 채우지 않은 상태`:he?`지도의 싼 쪽 절반과 일반·희귀 유물 1단계만 채운 상태`:`지도와 유물을 전부 채운 상태`} · 직업마다 ${_e}판 · ${ge/60}분을 버티면 생존</div><div style="margin-bottom:12px">${t.length} / ${this.total}판 · ${o}</div><table style="border-collapse:collapse"><tr>${i}</tr>${a}</table>`}},I={shot:.07,slash:.09,nova:.12,strike:.09,hit:.055,kill:.07,gem:.04,hurt:.18,slam:.15},Ce=e=>440*2**((e-69)/12),we=class{constructor(){this.ctx=null,this.last=new Map,this.sfxVolume=.7,this.musicVolume=.5,this.track=null,this.timer=0,this.step=0,this.nextTime=0,this.gemCombo=0,this.gemTime=0}unlock(){if(!this.ctx){let e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t=this.ctx=new e,n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=8,n.connect(t.destination),this.sfxBus=t.createGain(),this.musicBus=t.createGain(),this.sfxBus.connect(n);let r=t.createBiquadFilter();r.type=`lowpass`,r.frequency.value=3400,this.musicBus.connect(r).connect(n);let i=t.createConvolver(),a=Math.floor(t.sampleRate*1.5),o=t.createBuffer(2,a,t.sampleRate);for(let e=0;e<2;e++){let t=o.getChannelData(e);for(let e=0;e<a;e++)t[e]=(Math.random()*2-1)*(1-e/a)**2.6}i.buffer=o;let s=t.createBiquadFilter();s.type=`lowpass`,s.frequency.value=2600,i.connect(s).connect(n);let c=t.createGain(),l=t.createGain();c.gain.value=.14,l.gain.value=.3,this.sfxBus.connect(c).connect(i),r.connect(l).connect(i),this.applyVolumes(),this.noiseBuf=t.createBuffer(1,t.sampleRate,t.sampleRate);let u=this.noiseBuf.getChannelData(0);for(let e=0;e<u.length;e++)u[e]=Math.random()*2-1;document.addEventListener(`visibilitychange`,()=>{document.hidden?t.suspend():t.resume()}),this.track&&this.startLoop()}this.ctx.state===`suspended`&&!document.hidden&&this.ctx.resume()}get ready(){return!!this.ctx&&this.ctx.state===`running`}setVolumes(e,t){this.sfxVolume=e,this.musicVolume=t,this.ctx&&this.applyVolumes()}applyVolumes(){let e=this.ctx.currentTime;this.sfxBus.gain.setTargetAtTime(this.sfxVolume*.9,e,.03),this.musicBus.gain.setTargetAtTime(this.musicVolume*.55,e,.2)}tone(e,t,n,r,i,a,o=0,s=.004,c=0){let l=this.ctx,u=l.currentTime+o,d=l.createOscillator(),f=l.createGain();if(d.type=t,d.frequency.setValueAtTime(n,u),r!==n&&d.frequency.exponentialRampToValueAtTime(Math.max(20,r),u+i),f.gain.setValueAtTime(1e-4,u),f.gain.linearRampToValueAtTime(a,u+s),f.gain.exponentialRampToValueAtTime(1e-4,u+i),c){let t=l.createBiquadFilter();t.type=`lowpass`,t.frequency.setValueAtTime(c,u),t.frequency.exponentialRampToValueAtTime(Math.max(120,c*.35),u+i),d.connect(t).connect(f).connect(e)}else d.connect(f).connect(e);d.start(u),d.stop(u+i+.02)}noise(e,t,n,r,i,a,o=0,s=1){let c=this.ctx,l=c.currentTime+o,u=c.createBufferSource(),d=c.createBiquadFilter(),f=c.createGain();u.buffer=this.noiseBuf,u.loop=!0,u.loopStart=Math.random()*.5,d.type=t,d.Q.value=s,d.frequency.setValueAtTime(n,l),d.frequency.exponentialRampToValueAtTime(Math.max(30,r),l+i),f.gain.setValueAtTime(a,l),f.gain.exponentialRampToValueAtTime(1e-4,l+i),u.connect(d).connect(f).connect(e),u.start(l,u.loopStart),u.stop(l+i+.02)}notes(e,t,n,r,i,a=0){t.forEach((t,o)=>this.tone(this.sfxBus,e,Ce(t),Ce(t),r,i,a+o*n,.008,e===`sine`?0:1800))}chord(e,t,n,r=0){for(let i of e)this.tone(this.sfxBus,`triangle`,Ce(i),Ce(i),t,n,r,.04,1400)}sfx(e){if(!this.ready)return;let t=this.ctx.currentTime,n=I[e];if(n){if(t-(this.last.get(e)??-1)<n)return;this.last.set(e,t)}let r=this.sfxBus,i=1+(Math.random()-.5)*.12;switch(e){case`click`:this.noise(r,`bandpass`,1700,800,.03,.09,0,1.5),this.tone(r,`sine`,260,180,.05,.1);break;case`deny`:this.tone(r,`sine`,115,78,.18,.2),this.noise(r,`lowpass`,500,150,.12,.1);break;case`buy`:this.chord([52,59,64],.4,.11),this.noise(r,`bandpass`,3200,1800,.05,.06,0,3),this.tone(r,`sine`,90,55,.2,.16);break;case`start`:this.noise(r,`lowpass`,180,2200,.4,.1),this.tone(r,`sine`,95,42,.5,.3,.32),this.chord([45,52,57],.8,.09,.32);break;case`pick`:this.chord([55,62],.3,.12),this.tone(r,`sine`,110,70,.14,.14);break;case`pull`:this.noise(r,`bandpass`,200,1800,.55,.13,0,2),this.tone(r,`sine`,70,220,.55,.14);break;case`reveal0`:this.chord([55],.3,.12);break;case`reveal1`:this.chord([52,59],.4,.12);break;case`reveal2`:this.chord([45,52,57,61],.8,.12),this.tone(r,`sine`,80,45,.4,.2),this.noise(r,`bandpass`,2500,5e3,.5,.03);break;case`reveal3`:this.tone(r,`sine`,70,32,.9,.34),this.noise(r,`lowpass`,2400,120,.7,.16),this.chord([38,45,50,57,62,66],1.6,.11,.05),this.noise(r,`bandpass`,3e3,6e3,1,.035,.1);break;case`shot`:this.noise(r,`bandpass`,1500*i,500,.07,.08,0,1.2),this.tone(r,`sine`,300*i,140,.06,.06);break;case`slash`:this.noise(r,`bandpass`,1900*i,320,.17,.2,0,1.1),this.tone(r,`sine`,130,60,.12,.12);break;case`nova`:this.tone(r,`sine`,105,36,.34,.3),this.noise(r,`lowpass`,900,110,.28,.14);break;case`strike`:this.noise(r,`bandpass`,2200,220,.18,.16,0,.8),this.tone(r,`triangle`,240*i,55,.2,.18,0,.004,900);break;case`hit`:this.tone(r,`sine`,185*i,52,.1,.3,0,.002),this.noise(r,`bandpass`,950*i,260,.06,.2,0,.9),this.noise(r,`highpass`,2600,2e3,.014,.06);break;case`kill`:this.tone(r,`sine`,230*i,44,.17,.26,0,.002),this.noise(r,`lowpass`,1800,160,.14,.16);break;case`gem`:{this.gemCombo=t-this.gemTime<.6?Math.min(7,this.gemCombo+1):0,this.gemTime=t;let e=64+[0,3,5,7,10][this.gemCombo%5]+12*Math.floor(this.gemCombo/5);this.tone(r,`sine`,Ce(e),Ce(e),.11,.05,0,.006),this.tone(r,`sine`,Ce(e-12),Ce(e-12),.09,.03);break}case`item`:this.chord([50,57,62],.45,.12),this.tone(r,`sine`,120,60,.2,.16);break;case`hurt`:this.tone(r,`sawtooth`,150,50,.22,.22,0,.003,700),this.noise(r,`lowpass`,700,140,.16,.2);break;case`levelup`:this.tone(r,`sine`,62,110,.5,.22,0,.05),this.chord([45,52],.7,.1),this.chord([57,61,64],.9,.1,.16),this.noise(r,`bandpass`,1200,4200,.5,.03,.1);break;case`evolve`:this.tone(r,`sawtooth`,55,220,.6,.14,0,.05,900),this.tone(r,`sine`,80,34,.7,.32,.55),this.chord([40,47,52,56,59],1.3,.1,.55),this.noise(r,`lowpass`,3e3,200,.6,.14,.55);break;case`boss`:this.tone(r,`sawtooth`,62,46,1.5,.2,0,.2,500),this.tone(r,`sawtooth`,65.5,49,1.5,.16,0,.2,500),this.tone(r,`sine`,46,30,1.4,.26,0,.1),this.noise(r,`lowpass`,350,70,1.3,.14);break;case`slam`:this.tone(r,`sine`,110,30,.45,.36),this.noise(r,`lowpass`,1e3,90,.4,.24);break;case`bossdie`:this.noise(r,`lowpass`,2600,50,1.3,.32),this.tone(r,`sine`,140,26,1,.36),this.chord([43,50,55,59,62],1.6,.1,.4);break;case`revive`:this.tone(r,`sine`,70,280,.6,.2),this.chord([48,55,60,64],1,.1,.35);break;case`gameover`:this.chord([50,53,57],1.2,.11),this.chord([45,48,52],1.6,.11,.7),this.tone(r,`sine`,55,30,1.8,.24,.7,.1)}}music(e){e!==this.track&&(this.track=e,this.ctx&&this.startLoop())}startLoop(){clearInterval(this.timer),this.track&&(this.step=0,this.nextTime=this.ctx.currentTime+.1,this.timer=window.setInterval(()=>this.schedule(),100))}schedule(){let e=this.ctx;if(!e||!this.track||e.state!==`running`)return;let t=Te[this.track],n=60/t.bpm/4;for(this.nextTime<e.currentTime-.5&&(this.nextTime=e.currentTime+.05);this.nextTime<e.currentTime+.3;)this.playStep(t,this.step,this.nextTime-e.currentTime,n),this.step=(this.step+1)%(t.chords.length*16),this.nextTime+=n}playStep(e,t,n,r){let i=this.musicBus,a=Math.floor(t/16),o=t%16,[s,...c]=e.chords[a];if(o===0){for(let t of c)this.tone(i,`sawtooth`,Ce(t),Ce(t),r*17,e.pad,n,r*4,e.padCut);this.tone(i,`sine`,Ce(s-12),Ce(s-12),r*16,e.sub,n,r*2)}e.bass[o]&&this.tone(i,`sawtooth`,Ce(s),Ce(s),r*1.7,e.bassGain,n,.008,420);let l=e.arp[o];if(l>=0){let t=c[l%c.length]+12*Math.floor(l/c.length);this.tone(i,`triangle`,Ce(t),Ce(t),r*3,e.arpGain,n,.01,1500)}e.kick[o]&&(this.tone(i,`sine`,115,36,.2,.6,n,.002),this.noise(i,`lowpass`,900,200,.03,.12,n)),e.hat[o]&&this.noise(i,`bandpass`,5200,4200,.035,e.hat[o]*.05,n,1.5),e.snare[o]&&(this.noise(i,`bandpass`,1300,500,.16,.24,n,.6),this.tone(i,`sine`,190,110,.09,.14,n))}},Te={lobby:{bpm:62,chords:[[45,57,60,64,71],[41,57,60,64,69],[36,55,60,64,67],[43,55,59,62,69],[45,57,60,64,71],[41,53,57,60,64],[38,57,60,65,69],[40,56,59,64,68]],bass:[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],arp:[-1,-1,-1,-1,2,-1,-1,-1,-1,-1,4,-1,-1,-1,3,-1],kick:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],hat:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],snare:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],padCut:900,pad:.05,sub:.14,bassGain:.14,arpGain:.07},battle:{bpm:120,chords:[[38,50,53,57],[38,50,53,57],[34,50,53,58],[36,48,52,55],[38,50,53,57],[41,48,53,57],[34,50,53,58],[33,49,52,57]],bass:[1,0,1,1,0,1,1,0,1,0,1,1,0,1,1,0],arp:[-1,-1,4,-1,-1,6,-1,-1,5,-1,-1,4,-1,-1,6,-1],kick:[1,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0],hat:[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0],snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],padCut:800,pad:.035,sub:.12,bassGain:.22,arpGain:.05},boss:{bpm:138,chords:[[33,45,48,52],[33,45,48,52],[34,46,50,53],[32,44,47,52],[33,45,48,52],[29,45,48,53],[34,46,50,53],[32,44,47,50]],bass:[1,1,0,1,1,0,1,1,1,1,0,1,1,0,1,1],arp:[4,-1,-1,5,-1,-1,6,-1,4,-1,-1,5,-1,7,-1,-1],kick:[1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0],hat:[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1],snare:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,1],padCut:700,pad:.035,sub:.14,bassGain:.24,arpGain:.05}},L=new we,Ee=new URLSearchParams(location.search).has(`touch`)||navigator.maxTouchPoints>0&&matchMedia(`(pointer: coarse)`).matches,R=new URLSearchParams(location.search),et=R.has(`test`)||R.has(`sim`)?`my-game.test`:`my-game.save.v2`,tt={hp:[60,1.45],damage:[80,1.5],cooldown:[120,1.7],speed:[70,1.6],pickup:[60,1.6],regen:[100,1.7],xp:[100,1.7],gold:[100,1.7],revive:[1500,1]};function nt(e){let t=0;for(let[n,r]of Object.entries(e)){let e=tt[n];if(e)for(let n=0;n<r;n++)t+=Math.round(e[0]*e[1]**+n/10)*10}return t}function rt(e){let t={},n=0;for(let r of g){let i=Math.max(0,Math.floor(Number(e[r.id])||0));i&&(t[r.id]=Math.min(3,i),n+=Math.max(0,i-3)*d[r.rarity].refund)}return{relics:t,refund:n}}var it=(e,t=0)=>typeof e==`number`&&Number.isFinite(e)?e:t,at=e=>Array.isArray(e)?e.filter(e=>typeof e==`string`):[],ot=e=>e&&typeof e==`object`&&!Array.isArray(e)?e:{};function st(e){let t=ot(e.best),n=ot(e.pity),r=ot(e.settings),i=(e,t)=>Math.min(1,Math.max(0,it(e,t))),a=rt(ot(e.relics)),o=e=>{let t=ot(e);return{time:it(t.time),kills:it(t.kills),level:it(t.level),gold:it(t.gold)}},s=o(e.records);return{gold:Math.max(0,Math.floor(it(e.gold)))+(e.perm?nt(ot(e.perm)):0)+function(e){let t={color:60,weaponColor:60,weapon:300,design:800};return e.reduce((e,n)=>e+(t[n.split(`:`)[0]]??0),0)}(at(e.owned))+a.refund,tree:at(e.tree),hero:typeof e.hero==`string`?e.hero:`mage`,map:typeof e.map==`string`?e.map:`meadow`,skins:ot(e.skins),best:{time:it(t.time),kills:it(t.kills),level:it(t.level)},records:{time:Math.max(s.time,it(t.time)),kills:Math.max(s.kills,it(t.kills)),level:Math.max(s.level,it(t.level)),gold:s.gold},last:e.last?o(e.last):null,settings:{damageNumbers:r.damageNumbers!==!1,shake:r.shake!==!1,sfx:i(r.sfx,.7),music:i(r.music,.7),fast:r.fast===!0},relics:a.relics,pity:{epic:it(n.epic),legend:it(n.legend)}}}var z=function(){let e={};try{e=JSON.parse(localStorage.getItem(et)??`{}`)}catch{}return st(e)}();function ct(){try{localStorage.setItem(et,JSON.stringify(z))}catch{}}function lt(e){return{...a,...z.skins[e]}}var ut=`MMS1.`;function dt(){let e=new TextEncoder().encode(JSON.stringify(z)),t=``;for(let n of e)t+=String.fromCharCode(n);return ut+btoa(t)}function ft(e){let t=e.trim(),n;if(!t.startsWith(ut))return{ok:!1,error:`이 게임의 저장 코드가 아닙니다.`};try{let e=atob(t.slice(5));n=JSON.parse(new TextDecoder().decode(Uint8Array.from(e,e=>e.charCodeAt(0))))}catch{return{ok:!1,error:`코드가 잘렸거나 손상되었습니다. 처음부터 끝까지 다시 복사해 주세요.`}}return!n||typeof n!=`object`||Array.isArray(n)?{ok:!1,error:`저장 코드의 내용이 올바르지 않습니다.`}:(Object.assign(z,st(n)),ct(),{ok:!0})}var pt=`attached`,mt=1e3,ht=1001,gt=1002,_t=1003,vt=1004,yt=1005,bt=1006,xt=1007,St=1008,Ct=1009,wt=1010,Tt=1011,Et=1012,en=1013,tn=1014,nn=1015,rn=1016,an=1017,on=1018,sn=1020,cn=35902,ln=35899,un=1021,dn=1022,fn=1023,pn=1026,mn=1027,hn=1028,gn=1029,_n=1030,vn=1031,yn=1033,bn=33776,xn=33777,Sn=33778,Cn=33779,wn=35840,Tn=35841,En=35842,er=35843,tr=36196,nr=37492,rr=37496,ir=37488,ar=37489,or=37490,sr=37491,cr=37808,lr=37809,ur=37810,dr=37811,fr=37812,pr=37813,mr=37814,hr=37815,gr=37816,_r=37817,vr=37818,yr=37819,br=37820,xr=37821,Sr=36492,Cr=36494,wr=36495,Tr=36283,Er=36284,ei=36285,ti=36286,ni=2300,ri=2301,ii=2302,ai=2303,oi=2400,si=2401,ci=2402,li=2500,ui=3200,di=`srgb`,fi=`srgb-linear`,pi=`linear`,mi=`srgb`,hi=7680,gi=35044,_i=2e3;function vi(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function yi(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function bi(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function xi(){let e=bi(`canvas`);return e.style.display=`block`,e}var Si={};function Ci(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wi(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=wi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=wi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ti(...e){let t=e.join(` `);t in Si||(Si[t]=!0,B(...e))}function Ei(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ea={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ta=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},na=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ra=1234567,ia=Math.PI/180,aa=180/Math.PI;function oa(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(na[e&255]+na[e>>8&255]+na[e>>16&255]+na[e>>24&255]+`-`+na[t&255]+na[t>>8&255]+`-`+na[t>>16&15|64]+na[t>>24&255]+`-`+na[n&63|128]+na[n>>8&255]+`-`+na[n>>16&255]+na[n>>24&255]+na[r&255]+na[r>>8&255]+na[r>>16&255]+na[r>>24&255]).toLowerCase()}function sa(e,t,n){return Math.max(t,Math.min(n,e))}function ca(e,t){return(e%t+t)%t}function la(e,t,n){return(1-n)*e+n*t}function ua(e){return 2**Math.floor(Math.log2(e))}function da(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function fa(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=da(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pa(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=da(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var ma={DEG2RAD:ia,RAD2DEG:aa,generateUUID:oa,clamp:sa,euclideanModulo:ca,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:la,damp:function(e,t,n,r){return la(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(ca(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ra=e);let t=ra+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ia},radToDeg:function(e){return e*aa},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:ua,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:pa,denormalize:fa},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=sa(this.x,e.x,t.x),this.y=sa(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=sa(this.x,e,t),this.y=sa(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sa(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sa(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ha=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(sa(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_a.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_a.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=sa(this.x,e.x,t.x),this.y=sa(this.y,e.y,t.y),this.z=sa(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=sa(this.x,e,t),this.y=sa(this.y,e,t),this.z=sa(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sa(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ga.copy(this).projectOnVector(e),this.sub(ga)}reflect(e){return this.sub(ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sa(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ga=new U,_a=new ha,va=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ti(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ya.makeScale(e,t)),this}rotate(e){return Ti(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ya.makeRotation(-e)),this}translate(e,t){return Ti(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ya.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ya=new va,ba=new va().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xa=new va().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Sa=function(){let e={enabled:!0,workingColorSpace:fi,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ca(e.r),e.g=Ca(e.g),e.b=Ca(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=wa(e.r),e.g=wa(e.g),e.b=wa(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?pi:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[fi]:{primaries:t,whitePoint:r,transfer:pi,toXYZ:ba,fromXYZ:xa,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:di},outputColorSpaceConfig:{drawingBufferColorSpace:di}},[di]:{primaries:t,whitePoint:r,transfer:mi,toXYZ:ba,fromXYZ:xa,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:di}}}),e}();function Ca(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function wa(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ta,Ea=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ta===void 0&&(Ta=bi(`canvas`)),Ta.width=e.width,Ta.height=e.height;let t=Ta.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ta}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=bi(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ca(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ca(t[e]/255)*255):t[e]=Ca(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},eo=0,to=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eo++}),this.uuid=oa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(no(r[t].image)):e.push(no(r[t]))}else e=no(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function no(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ea.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var ro=0,io=new U,ao=class e extends ta{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ht,i=ht,a=bt,o=St,s=fn,c=Ct,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ro++}),this.uuid=oa(),this.name=``,this.source=new to(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new va,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(io).x}get height(){return this.source.getSize(io).y}get depth(){return this.source.getSize(io).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mt:e.x-=Math.floor(e.x);break;case ht:e.x=e.x<0?0:1;break;case gt:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case mt:e.y-=Math.floor(e.y);break;case ht:e.y=e.y<0?0:1;break;case gt:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ao.DEFAULT_IMAGE=null,ao.DEFAULT_MAPPING=300,ao.DEFAULT_ANISOTROPY=1;var oo=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=sa(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=sa(this.x,e.x,t.x),this.y=sa(this.y,e.y,t.y),this.z=sa(this.z,e.z,t.z),this.w=sa(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=sa(this.x,e,t),this.y=sa(this.y,e,t),this.z=sa(this.z,e,t),this.w=sa(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sa(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},so=class extends ta{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new oo(0,0,e,t),this.scissorTest=!1,this.viewport=new oo(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ao({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new to(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},co=class extends so{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lo=class extends ao{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_t,this.minFilter=_t,this.wrapR=ht,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},uo=class extends ao{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_t,this.minFilter=_t,this.wrapR=ht,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},fo=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/po.setFromMatrixColumn(e,0).length(),i=1/po.setFromMatrixColumn(e,1).length(),a=1/po.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ho,e,go)}lookAt(e,t,n){let r=this.elements;return yo.subVectors(e,t),yo.lengthSq()===0&&(yo.z=1),yo.normalize(),_o.crossVectors(n,yo),_o.lengthSq()===0&&(Math.abs(n.z)===1?yo.x+=1e-4:yo.z+=1e-4,yo.normalize(),_o.crossVectors(n,yo)),_o.normalize(),vo.crossVectors(yo,_o),r[0]=_o.x,r[4]=vo.x,r[8]=yo.x,r[1]=_o.y,r[5]=vo.y,r[9]=yo.y,r[2]=_o.z,r[6]=vo.z,r[10]=yo.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*N,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*N,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*N,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*N,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=po.set(r[0],r[1],r[2]).length(),o=po.set(r[4],r[5],r[6]).length(),s=po.set(r[8],r[9],r[10]).length();i<0&&(a=-a),mo.copy(this);let c=1/a,l=1/o,u=1/s;return mo.elements[0]*=c,mo.elements[1]*=c,mo.elements[2]*=c,mo.elements[4]*=l,mo.elements[5]*=l,mo.elements[6]*=l,mo.elements[8]*=u,mo.elements[9]*=u,mo.elements[10]*=u,t.setFromRotationMatrix(mo),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=_i,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=_i,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},po=new U,mo=new fo,ho=new U(0,0,0),go=new U(1,1,1),_o=new U,vo=new U,yo=new U,bo=new fo,xo=new ha,So=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(sa(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-sa(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(sa(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-sa(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(sa(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-sa(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xo.setFromEuler(this),this.setFromQuaternion(xo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};So.DEFAULT_ORDER=`XYZ`;var Co=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},wo=0,To=new U,Eo=new ha,es=new fo,ts=new U,ns=new U,rs=new U,is=new ha,as=new U(1,0,0),os=new U(0,1,0),ss=new U(0,0,1),cs={type:`added`},ls={type:`removed`},us={type:`childadded`,child:null},ds={type:`childremoved`,child:null},fs=!0,ps=!0,ms=class e extends ta{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wo++}),this.uuid=oa(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new So,r=new ha,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fo},normalMatrix:{value:new va}}),this.matrix=new fo,this.matrixWorld=new fo,this.matrixAutoUpdate=fs,this.matrixWorldAutoUpdate=ps,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Eo.setFromAxisAngle(e,t),this.quaternion.multiply(Eo),this}rotateOnWorldAxis(e,t){return Eo.setFromAxisAngle(e,t),this.quaternion.premultiply(Eo),this}rotateX(e){return this.rotateOnAxis(as,e)}rotateY(e){return this.rotateOnAxis(os,e)}rotateZ(e){return this.rotateOnAxis(ss,e)}translateOnAxis(e,t){return To.copy(e).applyQuaternion(this.quaternion),this.position.add(To.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(as,e)}translateY(e){return this.translateOnAxis(os,e)}translateZ(e){return this.translateOnAxis(ss,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ts.copy(e):ts.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(ns,ts,this.up):es.lookAt(ts,ns,this.up),this.quaternion.setFromRotationMatrix(es),r&&(es.extractRotation(r.matrixWorld),Eo.setFromRotationMatrix(es),this.quaternion.premultiply(Eo.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cs),us.child=e,this.dispatchEvent(us),us.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ls),ds.child=e,this.dispatchEvent(ds),ds.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),es.multiply(e.parent.matrixWorld)),e.applyMatrix4(es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cs),us.child=e,this.dispatchEvent(us),us.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,e,rs),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,is,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ti(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),fs}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ti(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),fs=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ti(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ps}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ti(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ps=e}};ms.DEFAULT_UP=new U(0,1,0);var hs=class extends ms{constructor(){super(),this.isGroup=!0,this.type=`Group`}},gs={type:`move`},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gs)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new hs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vs={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ys={h:0,s:0,l:0},bs={h:0,s:0,l:0};function xs(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=di){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Sa.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Sa.workingColorSpace){return this.r=e,this.g=t,this.b=n,Sa.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Sa.workingColorSpace){if(e=ca(e,1),t=sa(t,0,1),n=sa(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=xs(i,r,e+1/3),this.g=xs(i,r,e),this.b=xs(i,r,e-1/3)}return Sa.colorSpaceToWorking(this,r),this}setStyle(e,t=di){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=di){let n=vs[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ca(e.r),this.g=Ca(e.g),this.b=Ca(e.b),this}copyLinearToSRGB(e){return this.r=wa(e.r),this.g=wa(e.g),this.b=wa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=di){return Sa.workingToColorSpace(Ss.copy(this),e),Math.round(sa(Ss.r*255,0,255))*65536+Math.round(sa(Ss.g*255,0,255))*256+Math.round(sa(Ss.b*255,0,255))}getHexString(e=di){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Sa.workingColorSpace){Sa.workingToColorSpace(Ss.copy(this),t);let n=Ss.r,r=Ss.g,i=Ss.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Sa.workingColorSpace){return Sa.workingToColorSpace(Ss.copy(this),t),e.r=Ss.r,e.g=Ss.g,e.b=Ss.b,e}getStyle(e=di){Sa.workingToColorSpace(Ss.copy(this),e);let t=Ss.r,n=Ss.g,r=Ss.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ys),this.setHSL(ys.h+e,ys.s+t,ys.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ys),e.getHSL(bs),ys.s===0&&(ys.h=bs.h),bs.s===0&&(bs.h=ys.h);let n=la(ys.h,bs.h,t),r=la(ys.s,bs.s,t),i=la(ys.l,bs.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ss=new W;W.NAMES=vs;var Cs=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new W(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ws=class extends ms{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new So,this.environmentIntensity=1,this.environmentRotation=new So,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ts=new U,Es=new U,ec=new U,tc=new U,nc=new U,rc=new U,ic=new U,ac=new U,oc=new U,sc=new U,cc=new oo,lc=new oo,uc=new oo,dc=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ts.subVectors(e,t),r.cross(Ts);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ts.subVectors(r,t),Es.subVectors(n,t),ec.subVectors(e,t);let a=Ts.dot(Ts),o=Ts.dot(Es),s=Ts.dot(ec),c=Es.dot(Es),l=Es.dot(ec),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,tc)!==null&&tc.x>=0&&tc.y>=0&&tc.x+tc.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,tc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,tc.x),s.addScaledVector(a,tc.y),s.addScaledVector(o,tc.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return cc.setScalar(0),lc.setScalar(0),uc.setScalar(0),cc.fromBufferAttribute(e,t),lc.fromBufferAttribute(e,n),uc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(cc,i.x),a.addScaledVector(lc,i.y),a.addScaledVector(uc,i.z),a}static isFrontFacing(e,t,n,r){return Ts.subVectors(n,t),Es.subVectors(e,t),Ts.cross(Es).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ts.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),Ts.cross(Es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;nc.subVectors(r,n),rc.subVectors(i,n),ac.subVectors(e,n);let s=nc.dot(ac),c=rc.dot(ac);if(s<=0&&c<=0)return t.copy(n);oc.subVectors(e,r);let l=nc.dot(oc),u=rc.dot(oc);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(nc,a);sc.subVectors(e,i);let f=nc.dot(sc),p=rc.dot(sc);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(rc,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ic.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ic,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(nc,a).addScaledVector(rc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fc=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mc.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mc.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mc.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,mc):mc.fromBufferAttribute(r,t),mc.applyMatrix4(e.matrixWorld),this.expandByPoint(mc);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),hc.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),hc.copy(e.boundingBox)),hc.applyMatrix4(e.matrixWorld),this.union(hc)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,mc),mc.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Sc),Cc.subVectors(this.max,Sc),gc.subVectors(e.a,Sc),_c.subVectors(e.b,Sc),vc.subVectors(e.c,Sc),!el(Ec,gc,_c,vc,Cc)))return!1;yc.subVectors(_c,gc),bc.subVectors(vc,_c),xc.subVectors(gc,vc);let t=[0,-yc.z,yc.y,0,-bc.z,bc.y,0,-xc.z,xc.y,yc.z,0,-yc.x,bc.z,0,-bc.x,xc.z,0,-xc.x,-yc.y,yc.x,0,-bc.y,bc.x,0,-xc.y,xc.x,0];return el(t,gc,_c,vc,Cc)?(wc.crossVectors(yc,bc),t=[wc.x,wc.y,wc.z],el(t,gc,_c,vc,Cc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mc).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mc).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(pc[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pc[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pc[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pc[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pc[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pc[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pc[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pc[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pc)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pc=[new U,new U,new U,new U,new U,new U,new U,new U],mc=new U,hc=new fc,gc=new U,_c=new U,vc=new U,yc=new U,bc=new U,xc=new U,Sc=new U,Cc=new U,wc=new U,Tc=new U,Ec=[1,0,0,0,1,0,0,0,1];function el(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Tc.fromArray(e,a);let o=i.x*Math.abs(Tc.x)+i.y*Math.abs(Tc.y)+i.z*Math.abs(Tc.z),s=t.dot(Tc),c=n.dot(Tc),l=r.dot(Tc);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var tl=new U,nl=new H,rl=0,il=class extends ta{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rl++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gi,this.updateRanges=[],this.gpuType=nn,this.version=0,this._normalizationScale=e===void 0?void 0:da(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nl.fromBufferAttribute(this,t),nl.applyMatrix3(e),this.setXY(t,nl.x,nl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tl.fromBufferAttribute(this,t),tl.applyMatrix3(e),this.setXYZ(t,tl.x,tl.y,tl.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tl.fromBufferAttribute(this,t),tl.applyMatrix4(e),this.setXYZ(t,tl.x,tl.y,tl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tl.fromBufferAttribute(this,t),tl.applyNormalMatrix(e),this.setXYZ(t,tl.x,tl.y,tl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tl.fromBufferAttribute(this,t),tl.transformDirection(e),this.setXYZ(t,tl.x,tl.y,tl.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?fa(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pa(e,this.array):Math.round(e*t)}},al=class extends il{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ol=class extends il{constructor(e,t,n){super(new Uint32Array(e),t,n)}},sl=class extends il{constructor(e,t,n){super(new Float32Array(e),t,n)}},cl=new fc,ll=new U,ul=new U,dl=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?cl.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ll.subVectors(e,this.center);let t=ll.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ll,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ul.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ll.copy(e.center).add(ul)),this.expandByPoint(ll.copy(e.center).sub(ul))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fl=0,pl=new fo,ml=new ms,hl=new U,gl=new fc,_l=new fc,vl=new U,yl=new U,bl=new U,xl=class e extends ta{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fl++}),this.uuid=oa(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(vi(e)?ol:al)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new va().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pl.makeRotationFromQuaternion(e),this.applyMatrix4(pl),this}rotateX(e){return pl.makeRotationX(e),this.applyMatrix4(pl),this}rotateY(e){return pl.makeRotationY(e),this.applyMatrix4(pl),this}rotateZ(e){return pl.makeRotationZ(e),this.applyMatrix4(pl),this}translate(e,t,n){return pl.makeTranslation(e,t,n),this.applyMatrix4(pl),this}scale(e,t,n){return pl.makeScale(e,t,n),this.applyMatrix4(pl),this}lookAt(e){return ml.lookAt(e),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hl).negate(),this.translate(hl.x,hl.y,hl.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new sl(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];gl.setFromBufferAttribute(n),this.morphTargetsRelative?(yl.addVectors(this.boundingBox.min,gl.min),bl.addVectors(this.boundingBox.max,gl.max),this.boundingBox.expandByPoint(yl),this.boundingBox.expandByPoint(bl)):(this.boundingBox.expandByPoint(gl.min),this.boundingBox.expandByPoint(gl.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(gl.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_l.setFromBufferAttribute(n),this.morphTargetsRelative?(yl.addVectors(gl.min,_l.min),bl.addVectors(gl.max,_l.max),gl.expandByPoint(yl),gl.expandByPoint(bl)):(gl.expandByPoint(_l.min),gl.expandByPoint(_l.max))}gl.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)vl.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(vl));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)vl.fromBufferAttribute(a,t),o&&(hl.fromBufferAttribute(e,t),vl.add(hl)),r=Math.max(r,n.distanceToSquared(vl))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new il(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new il(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vl.fromBufferAttribute(e,t),vl.normalize(),e.setXYZ(t,vl.x,vl.y,vl.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new il(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Sl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=gi,this.updateRanges=[],this.version=0,this.uuid=oa()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Cl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Cl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Cl(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=oa()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var wl=new U,Tl=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:da(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wl.fromBufferAttribute(this,t),wl.applyMatrix4(e),this.setXYZ(t,wl.x,wl.y,wl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wl.fromBufferAttribute(this,t),wl.applyNormalMatrix(e),this.setXYZ(t,wl.x,wl.y,wl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wl.fromBufferAttribute(this,t),wl.transformDirection(e),this.setXYZ(t,wl.x,wl.y,wl.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ci(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new il(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ci(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?fa(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pa(e,this.data.array):Math.round(e*t)}},El=new U,eu=new U,tu=new va,nu=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=El.subVectors(n,t).cross(eu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(El),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||tu.getNormalMatrix(e),r=this.coplanarPoint(El).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ru=0,iu=class extends ta{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=oa(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hi,this.stencilZFail=hi,this.stencilZPass=hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new nu().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},au=new U,ou=new U,su=new U,cu=new U,lu=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,au)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=au.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(au.copy(this.origin).addScaledVector(this.direction,t),au.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ou.copy(e).add(t).multiplyScalar(.5),su.copy(t).sub(e).normalize(),cu.copy(this.origin).sub(ou);let i=e.distanceTo(t)*.5,a=-this.direction.dot(su),o=cu.dot(this.direction),s=-cu.dot(su),c=cu.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ou).addScaledVector(su,d),f}intersectSphere(e,t){if(e.radius<0)return null;au.subVectors(e.center,this.origin);let n=au.dot(this.direction),r=au.dot(au)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,au)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,N=C/w,ne=1/w,re=T-te*D,ie=E-N*D,ae=O-te*A,oe=k-N*A,se=j-te*M,P=ee-N*M,F=se*oe-P*ae,ce=re*P-ie*se,le=ae*ie-oe*re;if(r){if(F<0||ce<0||le<0)return null}else if((F<0||ce<0||le<0)&&(F>0||ce>0||le>0))return null;let ue=F+ce+le;if(ue===0)return null;let de=ne*(F*D+ce*A+le*M);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},uu=class extends iu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new So,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},du=new fo,fu=new lu,pu=new dl,mu=new U,hu=new U,gu=new U,_u=new U,vu=new U,yu=new U,bu=new U,xu=new H,Su=new H,Cu=new H,wu=new oo,Tu=new oo,Eu=new U,ed=new U,G=class extends ms{constructor(e=new xl,t=new uu){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Tu.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(wu.fromBufferAttribute(a[e],t),o?Tu.addScaledVector(wu,r):Tu.addScaledVector(wu.sub(n),r))}n.add(Tu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pu.copy(n.boundingSphere),pu.applyMatrix4(i),fu.copy(e.ray).recast(e.near),pu.containsPoint(fu.origin)===!1&&(fu.intersectSphere(pu,mu)===null||fu.origin.distanceToSquared(mu)>(e.far-e.near)**2)||(du.copy(i).invert(),fu.copy(e.ray).applyMatrix4(du),(n.boundingBox===null||fu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,fu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=nd(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=nd(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=nd(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=nd(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function td(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ed.copy(s),ed.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ed);return c<n.near||c>n.far?null:{distance:c,point:ed.clone(),object:e}}function nd(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,hu),e.getVertexAttribute(`position`,c,gu),e.getVertexAttribute(`position`,l,_u);let u=td(e,t,n,r,hu,gu,_u,Eu);if(u){let t=new U;dc.getBarycoord(Eu,hu,gu,_u,t),i&&(e.getVertexAttribute(`uv`,s,xu),e.getVertexAttribute(`uv`,c,Su),e.getVertexAttribute(`uv`,l,Cu),u.uv=new H().addScaledVector(xu,t.x).addScaledVector(Su,t.y).addScaledVector(Cu,t.z)),a&&(e.getVertexAttribute(`uv1`,s,xu),e.getVertexAttribute(`uv1`,c,Su),e.getVertexAttribute(`uv1`,l,Cu),u.uv1=new H().addScaledVector(xu,t.x).addScaledVector(Su,t.y).addScaledVector(Cu,t.z)),o&&(e.getVertexAttribute(`normal`,s,vu),e.getVertexAttribute(`normal`,c,yu),e.getVertexAttribute(`normal`,l,bu),u.normal=new U().addScaledVector(vu,t.x).addScaledVector(yu,t.y).addScaledVector(bu,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};dc.getNormal(hu,gu,_u,n.normal),u.face=n,u.barycoord=t}return u}var rd=new oo,id=new oo,ad=new oo,od=new oo,sd=new oo,cd=new U,ld=new dl,ud=new fo,dd=new lu,fd=class extends G{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=pt,this.bindMatrix=new fo,this.bindMatrixInverse=new fo,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new fc),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,cd),this.boundingBox.expandByPoint(cd)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new dl),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,cd),this.boundingSphere.expandByPoint(cd)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ld.copy(this.boundingSphere),ld.applyMatrix4(r),e.ray.intersectsSphere(ld)!==!1&&(ud.copy(r).invert(),dd.copy(e.ray).applyMatrix4(ud),this.boundingBox===null||dd.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,dd))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(sd.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,sd),n.x=sd.x,n.y=sd.y,n.z=sd.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new oo,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():B(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;id.fromBufferAttribute(r.attributes.skinIndex,e),ad.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(rd.copy(t),t.set(0,0,0,0)):(rd.set(t.x,t.y,t.z,1),t.set(0,0,0)),rd.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=ad.getComponent(e);if(r!==0){let i=id.getComponent(e);od.copy(rd).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(od,r)}}return t.isVector4&&(t.w=rd.w),t.applyMatrix4(this.bindMatrixInverse)}},pd=class extends ms{constructor(){super(),this.isBone=!0,this.type=`Bone`}},md=class extends ao{constructor(e=null,t=1,n=1,r,i,a,o,s,c=_t,l=_t,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hd=new fo,gd=new fo,_d=class e{constructor(e=[],t=[]){this.uuid=oa(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){B(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new fo)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new fo;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:gd;hd.multiplyMatrices(i,t[r]),hd.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new md(t,e,e,fn,nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(B(`Skeleton: No bone found with UUID:`,r),i=new pd),this.bones.push(i),this.boneInverses.push(new fo().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},vd=class extends il{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yd=new fo,bd=new fo,xd=[],Sd=new fc,Cd=new fo,wd=new G,Td=new dl,Ed=class extends G{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Cd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fc),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yd),Sd.copy(e.boundingBox).applyMatrix4(yd),this.boundingBox.union(Sd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yd),Td.copy(e.boundingSphere).applyMatrix4(yd),this.boundingSphere.union(Td)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(wd.geometry=this.geometry,wd.material=this.material,wd.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Td.copy(this.boundingSphere),Td.applyMatrix4(n),e.ray.intersectsSphere(Td)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,yd),bd.multiplyMatrices(n,yd),wd.matrixWorld=bd,wd.raycast(e,xd);for(let e=0,n=xd.length;e<n;e++){let n=xd[e];n.instanceId=i,n.object=this,t.push(n)}xd.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new md(new Float32Array(r*this.count),r,this.count,hn,nn));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ef=new dl,tf=new H(.5,.5),nf=new U,rf=class{constructor(e=new nu,t=new nu,n=new nu,r=new nu,i=new nu,a=new nu){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_i,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ef.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ef.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ef)}intersectsSprite(e){return ef.center.set(0,0,0),ef.radius=.7071067811865476+tf.distanceTo(e.center),ef.applyMatrix4(e.matrixWorld),this.intersectsSphere(ef)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(nf.x=r.normal.x>0?e.max.x:e.min.x,nf.y=r.normal.y>0?e.max.y:e.min.y,nf.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},af=new fo,of=class e{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];af.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new rf),n[e].setFromProjectionMatrix(af,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rf),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},sf=class extends iu{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cf=new U,lf=new U,uf=new fo,df=new lu,ff=new dl,pf=new U,mf=new U,hf=class extends ms{constructor(e=new xl,t=new sf){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)cf.fromBufferAttribute(t,e-1),lf.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=cf.distanceTo(lf);e.setAttribute(`lineDistance`,new sl(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ff.copy(n.boundingSphere),ff.applyMatrix4(r),ff.radius+=i,e.ray.intersectsSphere(ff)===!1)return;uf.copy(r).invert(),df.copy(e.ray).applyMatrix4(uf);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=gf(this,e,df,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=gf(this,e,df,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=gf(this,e,df,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=gf(this,e,df,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function gf(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(cf.fromBufferAttribute(s,i),lf.fromBufferAttribute(s,a),n.distanceSqToSegment(cf,lf,pf,mf)>r)return;pf.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(pf);if(!(c<t.near||c>t.far))return{distance:c,point:mf.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var _f=new U,vf=new U,yf=class extends hf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)_f.fromBufferAttribute(t,e),vf.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+_f.distanceTo(vf);e.setAttribute(`lineDistance`,new sl(n,1))}else B(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},bf=class extends hf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},xf=class extends iu{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sf=new fo,Cf=new lu,wf=new dl,Tf=new U,Ef=class extends ms{constructor(e=new xl,t=new xf){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wf.copy(n.boundingSphere),wf.applyMatrix4(r),wf.radius+=i,e.ray.intersectsSphere(wf)===!1)return;Sf.copy(r).invert(),Cf.copy(e.ray).applyMatrix4(Sf);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Tf.fromBufferAttribute(l,n),ep(Tf,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Tf.fromBufferAttribute(l,a),ep(Tf,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ep(e,t,n,r,i,a,o){let s=Cf.distanceSqToPoint(e);if(s<n){let n=new U;Cf.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var tp=class extends ao{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},np=class extends ao{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},rp=class extends ao{constructor(e,t,n=tn,r,i,a,o=_t,s=_t,c,l=pn,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new to(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ip=class extends rp{constructor(e,t=tn,n=301,r,i,a=_t,o=_t,s,c=pn){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ap=class extends ao{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},op=class e extends xl{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new sl(c,3)),this.setAttribute(`normal`,new sl(l,3)),this.setAttribute(`uv`,new sl(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},sp=class e extends xl{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new U,g=new U;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new sl(o,3)),this.setAttribute(`normal`,new sl(s,3)),this.setAttribute(`uv`,new sl(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},cp=class e extends xl{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new sl(a,3)),this.setAttribute(`normal`,new sl(o,3)),this.setAttribute(`uv`,new sl(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},lp=class e extends xl{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new sl(u,3)),this.setAttribute(`normal`,new sl(d,3)),this.setAttribute(`uv`,new sl(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},up=class e extends lp{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dp=class e extends xl{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new sl(i,3)),this.setAttribute(`normal`,new sl(i.slice(),3)),this.setAttribute(`uv`,new sl(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},fp=class e extends dp{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},pp=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new fo;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(sa(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(sa(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},mp=class extends pp{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hp=class extends mp{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function gp(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var _p=new U,vp=new U,yp=new gp,bp=new gp,xp=new gp,Sp=class extends pp{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(vp.subVectors(r[0],r[1]).add(r[0]),c=vp);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(_p.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=_p),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),yp.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),bp.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),xp.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(yp.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),bp.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),xp.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(yp.calc(s),bp.calc(s),xp.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cp(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function wp(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function Tp(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var Ep=class extends pp{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Tp(e,r.x,i.x,a.x,o.x),Tp(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},em=class extends pp{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Tp(e,r.x,i.x,a.x,o.x),Tp(e,r.y,i.y,a.y,o.y),Tp(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tm=class extends pp{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nm=class extends pp{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rm=class extends pp{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(wp(e,r.x,i.x,a.x),wp(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},im=class extends pp{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(wp(e,r.x,i.x,a.x),wp(e,r.y,i.y,a.y),wp(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},am=class extends pp{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Cp(o,s.x,c.x,l.x,u.x),Cp(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},om=Object.freeze({__proto__:null,ArcCurve:hp,CatmullRomCurve3:Sp,CubicBezierCurve:Ep,CubicBezierCurve3:em,EllipseCurve:mp,LineCurve:tm,LineCurve3:nm,QuadraticBezierCurve:rm,QuadraticBezierCurve3:im,SplineCurve:am}),sm=class extends pp{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new om[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new om[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},cm=class extends sm{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new tm(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new rm(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Ep(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new am([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new mp(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},lm=class extends cm{constructor(e){super(e),this.uuid=oa(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new cm().fromJSON(n))}return this}};function um(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=dm(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=vm(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return pm(a,o,n,s,c,l,0),o}function dm(e,t,n,r,i){let a;if(i===hh(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=fh(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=fh(i/r|0,e[i],e[i+1],a);return a&&ih(a,a.next)&&(ph(a),a=a.next),a}function fm(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(ih(n,n.next)||rh(n.prev,n,n.next)===0)){if(ph(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function pm(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Cm(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?hm(e,r,i,a):mm(e))t.push(c.i,e.i,l.i),ph(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=gm(fm(e),t),pm(e,t,n,r,i,a,2)):o===2&&_m(e,t,n,r,i,a):pm(fm(e),t,n,r,i,a,1);break}}}function mm(e){let t=e.prev,n=e,r=e.next;if(rh(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&th(i,s,a,c,o,l,m.x,m.y)&&rh(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function hm(e,t,n,r){let i=e.prev,a=e,o=e.next;if(rh(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Tm(p,m,t,n,r),v=Tm(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&th(s,u,c,d,l,f,y.x,y.y)&&rh(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&th(s,u,c,d,l,f,b.x,b.y)&&rh(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&th(s,u,c,d,l,f,y.x,y.y)&&rh(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&th(s,u,c,d,l,f,b.x,b.y)&&rh(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function gm(e,t){let n=e;do{let r=n.prev,i=n.next.next;!ih(r,i)&&ah(r,n,n.next,i)&&lh(r,i)&&lh(i,r)&&(t.push(r.i,n.i,i.i),ph(n),ph(n.next),n=e=i),n=n.next}while(n!==e);return fm(n)}function _m(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&nh(o,e)){let s=dh(o,e);o=fm(o,o.next),s=fm(s,s.next),pm(o,t,n,r,i,a,0),pm(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function vm(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=dm(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Em(o))}i.sort(ym);for(let e=0;e<i.length;e++)n=bm(i[e],n);return n}function ym(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function bm(e,t){let n=xm(e,t);if(!n)return t;let r=dh(n,e);return fm(r,r.next),fm(n,n.next)}function xm(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(ih(e,n))return n;do{if(ih(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&eh(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);lh(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Sm(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Sm(e,t){return rh(e.prev,e,t.prev)<0&&rh(t.next,e,e.next)<0}function Cm(e,t,n,r){let i=e;do i.z===0&&(i.z=Tm(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,wm(i)}function wm(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Tm(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Em(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function eh(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function th(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&eh(e,t,n,r,i,a,o,s)}function nh(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!ch(e,t)&&(lh(e,t)&&lh(t,e)&&uh(e,t)&&(rh(e.prev,e,t.prev)||rh(e,t.prev,t))||ih(e,t)&&rh(e.prev,e,e.next)>0&&rh(t.prev,t,t.next)>0)}function rh(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ih(e,t){return e.x===t.x&&e.y===t.y}function ah(e,t,n,r){let i=sh(rh(e,t,n)),a=sh(rh(e,t,r)),o=sh(rh(n,r,e)),s=sh(rh(n,r,t));return!!(i!==a&&o!==s||i===0&&oh(e,n,t)||a===0&&oh(e,r,t)||o===0&&oh(n,e,r)||s===0&&oh(n,t,r))}function oh(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function sh(e){return e>0?1:e<0?-1:0}function ch(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ah(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function lh(e,t){return rh(e.prev,e,e.next)<0?rh(e,t,e.next)>=0&&rh(e,e.prev,t)>=0:rh(e,t,e.prev)<0||rh(e,e.next,t)<0}function uh(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function dh(e,t){let n=mh(e.i,e.x,e.y),r=mh(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function fh(e,t,n,r){let i=mh(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ph(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function mh(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hh(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var gh=class{static triangulate(e,t,n=2){return um(e,t,n)}},_h=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];vh(e),yh(n,e);let a=e.length;t.forEach(vh);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,yh(n,t[e]);let o=gh.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function vh(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function yh(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var bh=class e extends xl{constructor(e=new lm([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new sl(r,3)),this.setAttribute(`uv`,new sl(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?xh:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new U,b=new U,x=new U}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;_h.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];_h.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||V(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new H(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new H(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let N;if(p===0)N=_h.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}N=_h.triangulateShape(e,t)}let ne=N.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ne;e++){let n=N[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ne;e++){let n=N[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ne;e++){let t=N[e];oe(t[2],t[1],t[0])}for(let e=0;e<ne;e++){let t=N[e];oe(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){P(e),P(t),P(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);F(o[0]),F(o[1]),F(o[2])}function se(e,t,i,a){P(e),P(t),P(a),P(t),P(i),P(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);F(s[0]),F(s[1]),F(s[3]),F(s[1]),F(s[2]),F(s[3])}function P(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function F(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Sh(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new om[i.type]().fromJSON(i)),new e(r,t.options)}},xh={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new H(a,o),new H(s,c),new H(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new H(o,1-c),new H(l,1-d),new H(f,1-m),new H(h,1-_)]:[new H(s,1-c),new H(u,1-d),new H(p,1-m),new H(g,1-_)]}};function Sh(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Ch=class e extends dp{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},wh=class e extends xl{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=sa(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new sl(a,3)),this.setAttribute(`uv`,new sl(o,2)),this.setAttribute(`normal`,new sl(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Th=class e extends dp{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Eh=class e extends xl{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new sl(p,3)),this.setAttribute(`normal`,new sl(m,3)),this.setAttribute(`uv`,new sl(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},eg=class e extends xl{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new sl(s,3)),this.setAttribute(`normal`,new sl(c,3)),this.setAttribute(`uv`,new sl(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},tg=class e extends xl{constructor(e=new lm([new H(0,.5),new H(-.5,-.5),new H(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new sl(r,3)),this.setAttribute(`normal`,new sl(i,3)),this.setAttribute(`uv`,new sl(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;_h.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];_h.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=_h.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ng(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function ng(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var rg=class e extends xl{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new sl(p,3)),this.setAttribute(`normal`,new sl(m,3)),this.setAttribute(`uv`,new sl(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ig=class e extends xl{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new sl(c,3)),this.setAttribute(`normal`,new sl(l,3)),this.setAttribute(`uv`,new sl(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ag(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(sg(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(sg(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function og(e){let t={};for(let n=0;n<e.length;n++){let r=ag(e[n]);for(let e in r)t[e]=r[e]}return t}function sg(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function cg(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function lg(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Sa.workingColorSpace}var ug={clone:ag,merge:og},dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pg=class extends iu{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dg,this.fragmentShader=fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ag(e.uniforms),this.uniformsGroups=cg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new oo().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new va().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new fo().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},mg=class extends pg{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},hg=class extends iu{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new So,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gg=class extends hg{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new W(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new W(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new W(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return sa(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ti(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ti(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},_g=class extends iu{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new W(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vg=class extends iu{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new So,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yg=class extends iu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ui,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bg=class extends iu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xg(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Sg(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Cg(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function wg(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function Tg(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var Eg=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},e_=class extends Eg{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oi,endingEnd:oi}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case si:i=e,o=2*t-n;break;case ci:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case si:a=e,s=2*n-t;break;case ci:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},t_=class extends Eg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},n_=class extends Eg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},r_=class extends Eg{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=o_(n,t,g,y,r);i[p]=i_(x,o,_,b,m)}return i}};function i_(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function a_(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function o_(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=i_(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=a_(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var s_=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=xg(t,this.TimeBufferType),this.values=xg(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xg(e.times,Array),values:xg(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Sg(e.settings)&&(n.settings={inTangents:xg(e.settings.inTangents,Array),outTangents:xg(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new n_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new t_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new e_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new r_(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ni:t=this.InterpolantFactoryMethodDiscrete;break;case ri:t=this.InterpolantFactoryMethodLinear;break;case ii:t=this.InterpolantFactoryMethodSmooth;break;case ai:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ni;case this.InterpolantFactoryMethodLinear:return ri;case this.InterpolantFactoryMethodSmooth:return ii;case this.InterpolantFactoryMethodBezier:return ai}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Sg(this.settings)&&(c_(this.settings.inTangents,e),c_(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Sg(this.settings)&&(l_(this.settings.inTangents,e),l_(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&yi(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ii,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Sg(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function c_(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function l_(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}s_.prototype.ValueTypeName=``,s_.prototype.TimeBufferType=Float32Array,s_.prototype.ValueBufferType=Float32Array,s_.prototype.DefaultInterpolation=ri;var u_=class extends s_{constructor(e,t,n){super(e,t,n)}};u_.prototype.ValueTypeName=`bool`,u_.prototype.ValueBufferType=Array,u_.prototype.DefaultInterpolation=ni,u_.prototype.InterpolantFactoryMethodLinear=void 0,u_.prototype.InterpolantFactoryMethodSmooth=void 0;var d_=class extends s_{constructor(e,t,n,r){super(e,t,n,r)}};d_.prototype.ValueTypeName=`color`;var f_=class extends s_{constructor(e,t,n,r){super(e,t,n,r)}};f_.prototype.ValueTypeName=`number`;var p_=class extends Eg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ha.slerpFlat(i,0,a,c-o,a,c,s);return i}},m_=class extends s_{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new p_(this.times,this.values,this.getValueSize(),e)}};m_.prototype.ValueTypeName=`quaternion`,m_.prototype.InterpolantFactoryMethodSmooth=void 0;var h_=class extends s_{constructor(e,t,n){super(e,t,n)}};h_.prototype.ValueTypeName=`string`,h_.prototype.ValueBufferType=Array,h_.prototype.DefaultInterpolation=ni,h_.prototype.InterpolantFactoryMethodLinear=void 0,h_.prototype.InterpolantFactoryMethodSmooth=void 0;var g_=class extends s_{constructor(e,t,n,r){super(e,t,n,r)}};g_.prototype.ValueTypeName=`vector`;var __=class{constructor(e=``,t=-1,n=[],r=li){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=oa(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(y_(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(s_.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Cg(o);o=wg(o,1,c),s=wg(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new f_(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function v_(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return f_;case`vector`:case`vector2`:case`vector3`:case`vector4`:return g_;case`color`:return d_;case`quaternion`:return m_;case`bool`:case`boolean`:return u_;case`string`:return h_}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function y_(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=v_(e.type),n;if(e.times===void 0){let t=[],n=[];Tg(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),Sg(e.settings)&&(n.settings={inTangents:xg(e.settings.inTangents,Float32Array),outTangents:xg(e.settings.outTangents,Float32Array)}),n}var b_={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(x_(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!x_(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function x_(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var S_=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},C_=class{constructor(e){this.manager=e===void 0?S_:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};C_.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var w_={},T_=class extends Error{constructor(e,t){super(e),this.response=t}},E_=class extends C_{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=b_.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(w_[e]!==void 0){w_[e].push({onLoad:t,onProgress:n,onError:r});return}w_[e]=[],w_[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&B(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=w_[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new T_(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{b_.add(`file:${e}`,t);let n=w_[e];delete w_[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=w_[e];if(n===void 0)throw this.manager.itemError(e),t;delete w_[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},e1=new WeakMap,t1=class extends C_{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=b_.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=e1.get(a);e===void 0&&(e=[],e1.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=bi(`img`);function s(){l(),t&&t(this);let n=e1.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}e1.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),b_.remove(`image:${e}`);let n=e1.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}e1.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),b_.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},n1=class extends C_{constructor(e){super(e)}load(e,t,n,r){let i=new ao,a=new t1(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},r1=class extends ms{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},i1=class extends r1{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ms.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},a1=new fo,o1=new U,s1=new U,c1=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=Ct,this.map=null,this.mapPass=null,this.matrix=new fo,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rf,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new oo(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;o1.setFromMatrixPosition(e.matrixWorld),t.position.copy(o1),s1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(s1),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){a1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(a1,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(a1)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},l1=new U,u1=new ha,d1=new U,f1=class extends ms{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new fo,this.projectionMatrix=new fo,this.projectionMatrixInverse=new fo,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(l1,u1,d1),d1.x===1&&d1.y===1&&d1.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(l1,u1,d1.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(l1,u1,d1),d1.x===1&&d1.y===1&&d1.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(l1,u1,d1.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},p1=new U,m1=new H,h1=new H,g1=class extends f1{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=aa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return aa*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){p1.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(p1.x,p1.y).multiplyScalar(-e/p1.z),p1.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(p1.x,p1.y).multiplyScalar(-e/p1.z)}getViewSize(e,t){return this.getViewBounds(e,m1,h1),t.subVectors(h1,m1)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ia*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_1=class extends c1{constructor(){super(new g1(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=aa*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},v1=class extends r1{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(ms.DEFAULT_UP),this.updateMatrix(),this.target=new ms,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new _1}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},y1=class extends c1{constructor(){super(new g1(90,1,.5,500)),this.isPointLightShadow=!0}},b1=class extends r1{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new y1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},x1=class extends f1{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},S1=class extends c1{constructor(){super(new x1(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},C1=class extends r1{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ms.DEFAULT_UP),this.updateMatrix(),this.target=new ms,this.shadow=new S1}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},w1=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},T1=new WeakMap,E1=class extends C_{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&B(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&B(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=b_.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{T1.has(a)===!0?(r&&r(T1.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return b_.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),T1.set(s,t),b_.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});b_.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},e0=-90,t0=1,n0=class extends ms{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new g1(e0,t0,e,t);r.layers=this.layers,this.add(r);let i=new g1(e0,t0,e,t);i.layers=this.layers,this.add(i);let a=new g1(e0,t0,e,t);a.layers=this.layers,this.add(a);let o=new g1(e0,t0,e,t);o.layers=this.layers,this.add(o);let s=new g1(e0,t0,e,t);s.layers=this.layers,this.add(s);let c=new g1(e0,t0,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},r0=class extends g1{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},i0=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=a0.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function a0(){this._document.hidden===!1&&this.reset()}var o0=RegExp(`[\\[\\]\\.:\\/]`,`g`),s0=`[^\\[\\]\\.:\\/]`,c0=`((?:WC+[\\/:])*)`.replace(`WC`,s0),l0=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,s0),u0=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,s0),d0=RegExp(`^`+c0+`([^\\[\\]:\\/]+)?`+l0+u0+`$`),f0=[`material`,`materials`,`bones`,`map`],p0=[`__proto__`,`constructor`,`prototype`],m0=class{constructor(e,t,n){let r=n||h0.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},h0=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(o0,``)}static parseTrackName(e){let t=d0.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);f0.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(p0.includes(r)||p0.includes(n.objectIndex)||p0.includes(i)||p0.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};h0.Composite=m0,h0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},h0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},h0.prototype.GetterByBindingType=[h0.prototype._getValue_direct,h0.prototype._getValue_array,h0.prototype._getValue_arrayElement,h0.prototype._getValue_toArray],h0.prototype.SetterByBindingTypeAndVersioning=[[h0.prototype._setValue_direct,h0.prototype._setValue_direct_setNeedsUpdate,h0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[h0.prototype._setValue_array,h0.prototype._setValue_array_setNeedsUpdate,h0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[h0.prototype._setValue_arrayElement,h0.prototype._setValue_arrayElement_setNeedsUpdate,h0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[h0.prototype._setValue_fromArray,h0.prototype._setValue_fromArray_setNeedsUpdate,h0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function g0(e,t,n,r){let i=_0(r);switch(n){case un:return e*t;case hn:case gn:return e*t/i.components*i.byteLength;case _n:case vn:return e*t*2/i.components*i.byteLength;case dn:return e*t*3/i.components*i.byteLength;case fn:case yn:return e*t*4/i.components*i.byteLength;case bn:case xn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Sn:case Cn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Tn:case er:return Math.max(e,16)*Math.max(t,8)/4;case wn:case En:return Math.max(e,8)*Math.max(t,8)/2;case tr:case nr:case ir:case ar:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case rr:case or:case sr:case cr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case lr:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ur:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case dr:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case fr:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case pr:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case mr:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case hr:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case gr:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _r:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case vr:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case yr:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case br:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case xr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Sr:case Cr:case wr:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Tr:case Er:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ei:case ti:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function _0(e){switch(e){case Ct:case wt:return{byteLength:1,components:1};case Et:case Tt:case rn:return{byteLength:2,components:1};case an:case on:return{byteLength:2,components:4};case tn:case en:case nn:return{byteLength:4,components:1};case cn:case ln:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function v0(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function y0(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var b0={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},x0=class extends co{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new tp(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new op(5,5,5),i=new pg({name:`CubemapFromEquirect`,uniforms:ag(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=bt),new n0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},S0=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new n0(1,10,null),this._boxMesh=new G(new op(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=E0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=T0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=E0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=T0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function C0(e,t,n){return new x0(e,{minFilter:St,generateMipmaps:t,type:rn,colorSpace:fi,depthBuffer:n})}function w0(e,t,n){return new pg({name:e,uniforms:t,vertexShader:b0.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function T0(e){return w0(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function E0(e){return w0(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ev=256,tv=256,nv=512,rv=class{constructor(e){this._cubeMapGenerator=new S0(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ua(6/i),16),ev),o=Math.min(2*a,tv),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=C0(a,!1,!1),n.texture.minFilter=bt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=iv());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ua(n),tv),nv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=C0(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function iv(){return w0(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var K={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new va},alphaMap:{value:null},alphaMapTransform:{value:new va},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new va}},envmap:{envMap:{value:null},envMapRotation:{value:new va},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new va}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new va}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new va},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new va},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new va},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new va}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new va}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new va}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new va},alphaTest:{value:0},uvTransform:{value:new va}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new va},alphaMap:{value:null},alphaMapTransform:{value:new va},alphaTest:{value:0}}},av={basic:{uniforms:og([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:b0.meshbasic_vert,fragmentShader:b0.meshbasic_frag},lambert:{uniforms:og([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:b0.meshlambert_vert,fragmentShader:b0.meshlambert_frag},phong:{uniforms:og([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:b0.meshphong_vert,fragmentShader:b0.meshphong_frag},standard:{uniforms:og([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:b0.meshphysical_vert,fragmentShader:b0.meshphysical_frag},toon:{uniforms:og([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new W(0)}}]),vertexShader:b0.meshtoon_vert,fragmentShader:b0.meshtoon_frag},matcap:{uniforms:og([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:b0.meshmatcap_vert,fragmentShader:b0.meshmatcap_frag},points:{uniforms:og([K.points,K.fog]),vertexShader:b0.points_vert,fragmentShader:b0.points_frag},dashed:{uniforms:og([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:b0.linedashed_vert,fragmentShader:b0.linedashed_frag},depth:{uniforms:og([K.common,K.displacementmap]),vertexShader:b0.depth_vert,fragmentShader:b0.depth_frag},normal:{uniforms:og([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:b0.meshnormal_vert,fragmentShader:b0.meshnormal_frag},sprite:{uniforms:og([K.sprite,K.fog]),vertexShader:b0.sprite_vert,fragmentShader:b0.sprite_frag},background:{uniforms:{uvTransform:{value:new va},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:b0.background_vert,fragmentShader:b0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new va}},vertexShader:b0.backgroundCube_vert,fragmentShader:b0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:b0.cube_vert,fragmentShader:b0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:b0.equirect_vert,fragmentShader:b0.equirect_frag},distance:{uniforms:og([K.common,K.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:b0.distance_vert,fragmentShader:b0.distance_frag},shadow:{uniforms:og([K.lights,K.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:b0.shadow_vert,fragmentShader:b0.shadow_frag}};av.physical={uniforms:og([av.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new va},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new va},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new va},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new va},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new va},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new va},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new va},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new va},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new va},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new va},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new va},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new va},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new va}}]),vertexShader:b0.meshphysical_vert,fragmentShader:b0.meshphysical_frag};var ov={r:0,b:0,g:0},sv=new fo,cv=new va;cv.set(-1,0,0,0,1,0,0,0,1);function lv(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new rv(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(ov,lg(e)),n.buffers.color.setClear(ov.r,ov.g,ov.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new G(new op(1,1,1),new pg({name:`BackgroundCubeMaterial`,uniforms:ag(av.backgroundCube.uniforms),vertexShader:av.backgroundCube.vertexShader,fragmentShader:av.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(cv),l.material.toneMapped=Sa.getTransfer(i.colorSpace)!==mi,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new Eh(2,2),new pg({name:`BackgroundMaterial`,uniforms:ag(av.background.uniforms),vertexShader:av.background.vertexShader,fragmentShader:av.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Sa.getTransfer(i.colorSpace)!==mi,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function uv(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function dv(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function fv(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function pv(e){let t=this,n=null,r=0,i=!1,a=!1,o=new nu,s=new va,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var mv=256,hv=3,gv=20,_v=256,vv=16,yv=3,bv=new U,xv=new W,Sv=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new S0(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=bv}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(xv));let h=new n0(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mv,ua(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?mv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=C0(e,!1,!1),n=Math.log2(e)-hv;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=C0(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cv(),this._integrationMaterial=wv());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/vv);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-yv)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(_v*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Tv());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Cv(){return w0(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_v}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function wv(){return w0(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vv}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Tv(){return w0(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ev(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new x0(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Sv(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new Sv(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ey(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ti(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ty(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ol:al)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ny(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ry(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function iy(e,t,n){let r=new WeakMap,i=new oo;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new lo(h,p,m,u);g.type=nn,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ay(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var oy={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function sy(e,t,n,r,i,a){let o=new co(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new xl;u.setAttribute(`position`,new sl([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new sl([0,2,0,0,2,0],2));let d=new mg({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new G(u,d),p=new x1(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new co(t,n,{type:rn,depthBuffer:!1,stencilBuffer:!1}),c=new co(t,n,{type:rn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new rp(t,n),a===!0&&(l.format=mn,l.type=sn)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Sa.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=oy[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var cy=new ao,ly=new rp(1,1),uy=new ip(1),dy=new lo,fy=new uo,py=new tp,my=[],hy=[],gy=new Float32Array(16),_y=new Float32Array(9),vy=new Float32Array(4);function yy(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=my[i];if(a===void 0&&(a=new Float32Array(i),my[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function by(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function xy(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Sy(e,t){let n=hy[t];n===void 0&&(n=new Int32Array(t),hy[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Cy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function wy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(by(n,t))return;e.uniform2fv(this.addr,t),xy(n,t)}}function Ty(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(by(n,t))return;e.uniform3fv(this.addr,t),xy(n,t)}}function Ey(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(by(n,t))return;e.uniform4fv(this.addr,t),xy(n,t)}}function e2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(by(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),xy(n,t)}else{if(by(n,r))return;vy.set(r),e.uniformMatrix2fv(this.addr,!1,vy),xy(n,r)}}function t2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(by(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),xy(n,t)}else{if(by(n,r))return;_y.set(r),e.uniformMatrix3fv(this.addr,!1,_y),xy(n,r)}}function n2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(by(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),xy(n,t)}else{if(by(n,r))return;gy.set(r),e.uniformMatrix4fv(this.addr,!1,gy),xy(n,r)}}function r2(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function i2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(by(n,t))return;e.uniform2iv(this.addr,t),xy(n,t)}}function a2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(by(n,t))return;e.uniform3iv(this.addr,t),xy(n,t)}}function o2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(by(n,t))return;e.uniform4iv(this.addr,t),xy(n,t)}}function s2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function c2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(by(n,t))return;e.uniform2uiv(this.addr,t),xy(n,t)}}function l2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(by(n,t))return;e.uniform3uiv(this.addr,t),xy(n,t)}}function u2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(by(n,t))return;e.uniform4uiv(this.addr,t),xy(n,t)}}function d2(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function f2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?d2(ly):cy,n.setTexture2D(t||a,i)}function p2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||fy,i)}function m2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?d2(uy):py,n.setTextureCube(t||a,i)}function h2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||dy,i)}function g2(e){switch(e){case 5126:return Cy;case 35664:return wy;case 35665:return Ty;case 35666:return Ey;case 35674:return e2;case 35675:return t2;case 35676:return n2;case 5124:case 35670:return r2;case 35667:case 35671:return i2;case 35668:case 35672:return a2;case 35669:case 35673:return o2;case 5125:return s2;case 36294:return c2;case 36295:return l2;case 36296:return u2;case 35678:case 36198:case 36298:case 36306:case 35682:return f2;case 35679:case 36299:case 36307:return p2;case 35680:case 36300:case 36308:case 36293:return m2;case 36289:case 36303:case 36311:case 36292:return h2}}function _2(e,t){e.uniform1fv(this.addr,t)}function v2(e,t){let n=yy(t,this.size,2);e.uniform2fv(this.addr,n)}function y2(e,t){let n=yy(t,this.size,3);e.uniform3fv(this.addr,n)}function b2(e,t){let n=yy(t,this.size,4);e.uniform4fv(this.addr,n)}function x2(e,t){let n=yy(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function S2(e,t){let n=yy(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function C2(e,t){let n=yy(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function w2(e,t){e.uniform1iv(this.addr,t)}function T2(e,t){e.uniform2iv(this.addr,t)}function E2(e,t){e.uniform3iv(this.addr,t)}function e4(e,t){e.uniform4iv(this.addr,t)}function t4(e,t){e.uniform1uiv(this.addr,t)}function n4(e,t){e.uniform2uiv(this.addr,t)}function r4(e,t){e.uniform3uiv(this.addr,t)}function i4(e,t){e.uniform4uiv(this.addr,t)}function a4(e,t,n){let r=this.cache,i=t.length,a=Sy(n,i),o;by(r,a)||(e.uniform1iv(this.addr,a),xy(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?d2(ly):cy;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function o4(e,t,n){let r=this.cache,i=t.length,a=Sy(n,i);by(r,a)||(e.uniform1iv(this.addr,a),xy(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||fy,a[e])}function s4(e,t,n){let r=this.cache,i=t.length,a=Sy(n,i),o;by(r,a)||(e.uniform1iv(this.addr,a),xy(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?d2(uy):py;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function c4(e,t,n){let r=this.cache,i=t.length,a=Sy(n,i);by(r,a)||(e.uniform1iv(this.addr,a),xy(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||dy,a[e])}function l4(e){switch(e){case 5126:return _2;case 35664:return v2;case 35665:return y2;case 35666:return b2;case 35674:return x2;case 35675:return S2;case 35676:return C2;case 5124:case 35670:return w2;case 35667:case 35671:return T2;case 35668:case 35672:return E2;case 35669:case 35673:return e4;case 5125:return t4;case 36294:return n4;case 36295:return r4;case 36296:return i4;case 35678:case 36198:case 36298:case 36306:case 35682:return a4;case 35679:case 36299:case 36307:return o4;case 35680:case 36300:case 36308:case 36293:return s4;case 36289:case 36303:case 36311:case 36292:return c4}}var u4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g2(t.type)}},d4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=l4(t.type)}},f4=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},p4=/(\w+)(\])?(\[|\.)?/g;function m4(e,t){e.seq.push(t),e.map[t.id]=t}function h4(e,t,n){let r=e.name,i=r.length;for(p4.lastIndex=0;;){let a=p4.exec(r),o=p4.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){m4(n,l===void 0?new u4(s,e,t):new d4(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new f4(s),m4(n,e)),n=e}}}var g4=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);h4(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function _4(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var v4=37297,y4=0;function b4(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var x4=new va;function S4(e){Sa._getMatrix(x4,Sa.workingColorSpace,e);let t=`mat3( ${x4.elements.map(e=>e.toFixed(4))} )`;switch(Sa.getTransfer(e)){case pi:return[t,`LinearTransferOETF`];case mi:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function C4(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+b4(e.getShaderSource(t),r)}return i}var w4={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},T4=new U;function E4(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function e3(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function t3(e){return e!==``}function n3(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function r3(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i3=/^[ \t]*#include +<([\w\d./]+)>/gm;function a3(e){return e.replace(i3,o3)}function o3(e,t){let n=b0[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return a3(n)}var s3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function c3(e){return e.replace(s3,l3)}function l3(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function u3(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var d3={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},f3={302:`ENVMAP_MODE_REFRACTION`},p3={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function m3(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return d3[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:f3[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:p3[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(t3).join(`
`),p=E4(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(t3).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(t3).join(`
`)).length>0&&(g+=`
`)):(h=[u3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(t3).join(`
`),g=[u3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:b0.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=w4[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,b0.colorspace_pars_fragment,function(e,t){let n=S4(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Sa.getLuminanceCoefficients(T4),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${T4.x.toFixed(4)}, ${T4.y.toFixed(4)}, ${T4.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(t3).join(`
`)),o=a3(o),o=n3(o,n),o=r3(o,n),s=a3(s),s=n3(s,n),s=r3(s,n),o=c3(o),s=c3(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=_4(i,i.VERTEX_SHADER,v),x=_4(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=C4(i,b,`vertex`),n=C4(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new g4(i,m),w=e3(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,v4)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=y4++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var h3=0,g3=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _3(e),t.set(e,n)),n}},_3=class{constructor(e){this.id=h3++,this.code=e,this.usedTimes=0}};function v3(e,t,n,r,i,a){let o=new Co,s=new g3,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=av[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,N=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,P=!!i.normalMap,F=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,I=pe&&!!i.diffuseRoughnessMap,Ce=ge&&!!i.iridescenceMap,we=ge&&!!i.iridescenceThicknessMap,Te=_e&&!!i.sheenColorMap,L=_e&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,R=!!i.specularColorMap,et=!!i.specularIntensityMap,tt=ve&&!!i.transmissionMap,nt=ve&&!!i.thicknessMap,rt=!!i.gradientMap,it=!!i.alphaMap,at=i.alphaTest>0,ot=!!i.alphaHash,st=!!i.extensions,z=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(z=e.toneMapping);let ct=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Sa.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ct.length-1:null,envMapSize:ie?ct[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:P,displacementMap:F,emissiveMap:ce,normalMapObjectSpace:P&&i.normalMapType===1,normalMapTangentSpace:P&&i.normalMapType===0,packedNormalMap:P&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:I,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:L,specularMap:Ee,specularColorMap:R,specularIntensityMap:et,transmission:ve,transmissionMap:tt,thicknessMap:nt,gradientMap:rt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:it,alphaTest:at,alphaHash:ot,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:P&&p(i.normalMap.channel),displacementMapUv:F&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:I&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:L&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:R&&p(i.specularColorMap.channel),specularIntensityMapUv:et&&p(i.specularIntensityMap.channel),transmissionMapUv:tt&&p(i.transmissionMap.channel),thicknessMapUv:nt&&p(i.thicknessMap.channel),alphaMapUv:it&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(P||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(N||it),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&P===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:z,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&Sa.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&Sa.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=av[t];n=ug.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new m3(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function y3(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function b3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function x3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function S3(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||b3),r.length>1&&r.sort(t||x3),i.length>1&&i.sort(t||x3)}}}function C3(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new S3,e.set(t,[i])):n>=r.length?(i=new S3,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function w3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new W};break;case`SpotLight`:n={position:new U,direction:new U,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function T3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var E3=0;function e6(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function t6(e){let t=new w3,n=T3(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new fo,o=new fo;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(e6);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=E3++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function n6(e){let t=new t6(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function r6(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new n6(e),t.set(n,[a])):r>=i.length?(a=new n6(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var i6=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a6=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,o6=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],s6=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],c6=new fo,l6=new U,u6=new U;function d6(e,t,n){let r=new rf,i=new H,a=new H,o=new oo,s=new yg,c=new bg,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new pg({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:i6,fragmentShader:a6}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new xl;m.setAttribute(`position`,new il(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new G(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new co(i.x,i.y,{format:_n,type:rn,minFilter:bt,magFilter:bt,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new rp(i.x,i.y,nn),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=pn,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=_t,d.map.depthTexture.magFilter=_t}else l.isPointLight?(d.map=new x0(i.x),d.map.depthTexture=new ip(i.x,tn)):(d.map=new co(i.x,i.y),d.map.depthTexture=new rp(i.x,i.y,tn)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=pn,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=bt,d.map.depthTexture.magFilter=bt):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=_t,d.map.depthTexture.magFilter=_t);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),l6.setFromMatrixPosition(l.matrixWorld),e.position.copy(l6),u6.copy(e.position),u6.add(o6[t]),e.up.copy(s6[t]),e.lookAt(u6),e.updateMatrixWorld(),n.makeTranslation(-l6.x,-l6.y,-l6.z),c6.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(c6,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new co(i.x,i.y,{format:_n,type:rn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function f6(e,t){let n=new function(){let t=!1,n=new oo,r=null,i=new oo(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):P(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ea[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):P(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},N=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new oo().fromArray(N),ie=new oo().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),se(e.CULL_FACE),le(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function P(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let F={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};F[103]=e.MIN,F[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(P(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(F[n],F[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?P(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):P(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:P,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?P(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):P(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?se(e.SCISSOR_TEST):P(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function p6(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):bi(`canvas`)}function v(e,t,n){let r=1,i=ye(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?pi:Sa.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function N(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[mt]:e.REPEAT,[ht]:e.CLAMP_TO_EDGE,[gt]:e.MIRRORED_REPEAT},ae={[_t]:e.NEAREST,[vt]:e.NEAREST_MIPMAP_NEAREST,[yt]:e.NEAREST_MIPMAP_LINEAR,[bt]:e.LINEAR,[xt]:e.LINEAR_MIPMAP_NEAREST,[St]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Ti(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=_t,s=s!==1003&&s!==1006&&a.mipmaps.length>0?vt:_t),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function P(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=N(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function F(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ce(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=F(n.start,r.width,4),c=F(t.start,r.width,4);n.start<=i+1&&a===c&&F(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function le(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=P(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Sa.getPrimaries(Sa.workingColorSpace),r=o.colorSpace===``?null:Sa.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=ve(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);se(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===mn,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&ce(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=g0(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=g0(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=ye(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=ye(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ue(t,o,s){if(o.image.length!==6)return;let c=P(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Sa.getPrimaries(Sa.workingColorSpace),r=o.colorSpace===``?null:Sa.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ve(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(se(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===mn,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ye(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ge(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;_e(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);_e(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):ne(i.depthTexture,0);let u=c.__webglTexture,d=ge(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function me(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)pe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?pe(i.__webglFramebuffer[0],t,0):pe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),fe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),fe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let he=[];function ge(e){return Math.min(i.maxSamples,e.samples)}function _e(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ve(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Sa.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function ye(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&de(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&me(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&_e(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ge(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),fe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)de(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),se(c,a),de(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else de(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&me(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(_e(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(he.length=0,he.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&he.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,he))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=de,this.useMultisampledRTT=_e,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function m6(e,t){return{convert:function(n,r=``){let i,a=Sa.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var h6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g6=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,_6=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ap(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pg({vertexShader:h6,fragmentShader:g6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new Eh(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},v6=class extends ta{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new _6,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new H,C=null,w=null,T=new g1;T.viewport=new oo;let E=new g1;E.viewport=new oo;let D=[T,E],O=new r0,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new _s,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new _s,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new _s,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?mn:pn,a=_.stencil?sn:tn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new co(d.textureWidth,d.textureHeight,{format:fn,type:Ct,depthTexture:new rp(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new co(f.framebufferWidth,f.framebufferHeight,{format:fn,type:Ct,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),N(e,O,i)};function N(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=aa*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,re=new v0;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new g1,o.layers.enable(n),o.viewport=new oo,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ap,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},y6=new fo,b6=new va;b6.set(-1,0,0,0,1,0,0,0,1);function x6(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(y6.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(b6),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,lg(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function S6(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var C6=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),w6=null;function T6(){return w6===null&&(w6=new md(C6,16,16,_n,rn),w6.name=`DFG_LUT`,w6.minFilter=bt,w6.magFilter=bt,w6.wrapS=ht,w6.wrapT=ht,w6.generateMipmaps=!1,w6.needsUpdate=!0),w6}var E6=class{constructor(e={}){let{canvas:t=xi(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ct}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([yn,vn,gn]),g=new Set([Ct,tn,Et,sn,an,on]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=di;let j=0,ee=0,M=null,te=-1,N=null,ne=new oo,re=new oo,ie=null,ae=new W(0),oe=0,se=t.width,P=t.height,F=1,ce=null,le=null,ue=new oo(0,0,se,P),de=new oo(0,0,se,P),fe=!1,pe=new rf,me=new of,he=!1,ge=!1,_e=new fo,ve=new U,ye=new oo,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Se(){return M===null?F:1}let I=n;function Ce(e,n){return t.getContext(e,n)}let we,Te,L,Ee,R,et,tt,nt,rt,it,at,ot,st,z,ct,lt,ut,dt,ft,pt,mt,ht,gt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,yt,!1),t.addEventListener(`webglcontextrestored`,bt,!1),t.addEventListener(`webglcontextcreationerror`,xt,!1),I===null){let t=`webgl2`;if((I=Ce(t,e))===null)throw Ce(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}_t()}catch(e){throw t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),V(`WebGLRenderer: `+e.message),e}function _t(){we=new ey(I),we.init(),mt=new m6(I,we),Te=new fv(I,we,e,mt),L=new f6(I,we),Te.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),Ee=new ry(I),R=new y3,et=new p6(I,we,L,R,Te,mt,Ee),tt=new Ev(T),nt=new y0(I),ht=new uv(I,nt),rt=new ty(I,nt,Ee,ht),it=new ay(I,rt,nt,ht,Ee),dt=new iy(I,Te,et),ct=new pv(R),at=new v3(T,tt,we,Te,ht,ct),ot=new x6(T,R),st=new C3,z=new r6(we),ut=new lv(T,tt,L,it,p,s),lt=new d6(T,it,Te),gt=new S6(I,Ee,Te,L),ft=new dv(I,we,Ee),pt=new ny(I,we,Ee),Ee.programs=at.programs,T.capabilities=Te,T.extensions=we,T.properties=R,T.renderLists=st,T.shadowMap=lt,T.state=L,T.info=Ee}m!==1009&&(w=new sy(m,t.width,t.height,o,r,i));let vt=new v6(T,I);this.xr=vt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=we.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=we.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(e){e!==void 0&&e!==F&&(F=e,this.setSize(se,P,!1))},this.getSize=function(e){return e.set(se,P)},this.setSize=function(e,n,r=!0){vt.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,P=n,t.width=Math.floor(e*F),t.height=Math.floor(n*F),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*F,P*F).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,P=n,F=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(ue)},this.setViewport=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),L.viewport(ne.copy(ue).multiplyScalar(Se()).round())},this.getScissor=function(e){return e.copy(de)},this.setScissor=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),L.scissor(re.copy(de).multiplyScalar(Se()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){L.setScissorTest(fe=e)},this.setOpaqueSort=function(e){ce=e},this.setTransparentSort=function(e){le=e},this.getClearColor=function(e){return e.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=ut.getClearColor(),r=ut.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),w!==null&&w.dispose(),ut.dispose(),st.dispose(),z.dispose(),et.dispose(),R.dispose(),tt.dispose(),it.dispose(),rt.dispose(),ht.dispose(),gt.dispose(),at.dispose(),vt.dispose(),vt.removeEventListener(`sessionstart`,nn),vt.removeEventListener(`sessionend`,cn),ln.stop()};function yt(e){e.preventDefault(),Ci(`WebGLRenderer: Context Lost.`),E=!0}function bt(){Ci(`WebGLRenderer: Context Restored.`),E=!1;let e=Ee.autoReset,t=lt.enabled,n=lt.autoUpdate,r=lt.needsUpdate,i=lt.type;_t(),Ee.autoReset=e,lt.enabled=t,lt.autoUpdate=n,lt.needsUpdate=r,lt.type=i}function xt(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function wt(e){let t=e.target;t.removeEventListener(`dispose`,wt),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){at.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&at.releaseShaderCache(e)})(e),R.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=be);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Cn(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=rt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ht.setup(i,r,s,n,c);let h,g=ft;if(c!==null&&(h=nt.get(c),(g=pt).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Se()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Se()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(we.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?nt.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Tt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),he===!0&&ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,_n(e,t,r),e.side=0,e.needsUpdate=!0,_n(e,t,r),e.side=2):_n(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=z.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ge=this.localClippingEnabled,(he=ct.init(this.clippingPlanes,ge))===!0&&ct.setGlobalState(this.clippingPlanes,t),D!==null&&lt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Tt(o,n,t,e),r.add(o)}else Tt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}we.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let en=null;function nn(){ln.stop()}function cn(){ln.start()}let ln=new v0;ln.setAnimationLoop(function(e){en&&en(e)}),typeof self<`u`&&ln.setContext(self),this.setAnimationLoop=function(e){en=e,vt.setAnimationLoop(e),e===null?ln.stop():ln.start()},vt.addEventListener(`sessionstart`,nn),vt.addEventListener(`sessionend`,cn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=vt.enabled===!0&&vt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(t),t=vt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=z.get(e,C.length),x.init(t),x.state.textureUnits=et.getTextureUnits(),C.push(x),_e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?me.setFromArrayCamera(t):pe.setFromProjectionMatrix(_e,_i,t.reversedDepth),ge=this.localClippingEnabled,he=ct.init(this.clippingPlanes,ge),b=st.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&un(e,t,-1/0,T.sortObjects)}un(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ce,le),(xe=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1)&&ut.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),he===!0&&ct.beginShadows();let i=x.state.shadowsArray;if(lt.render(i,e,t),he===!0&&ct.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)fn(n,r,e,i[t]);xe&&ut.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];dn(b,e,n,n.viewport)}}else r.length>0&&fn(n,r,e,t),xe&&ut.render(e),dn(b,e,t)}M!==null&&ee===0&&(et.updateMultisampleRenderTarget(M),et.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ht.resetDefaultState(),te=-1,N=null,C.pop(),C.length>0?(x=C[C.length-1],et.setTextureUnits(x.state.textureUnits),he===!0&&ct.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function un(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ye.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_e);let i=it.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ye.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=it.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ye.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ye.copy(e.boundingSphere.center)),ye.applyMatrix4(e.matrixWorld).applyMatrix4(_e)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ye.z,s,t)}}else a.visible&&b.push(e,i,a,n,ye.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)un(i[e],t,n,r)}function dn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),he===!0&&ct.setGlobalState(T.clippingPlanes,n),r&&L.viewport(ne.copy(r)),i.length>0&&pn(i,t,n),a.length>0&&pn(a,t,n),o.length>0&&pn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function fn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=we.has(`EXT_color_buffer_half_float`)||we.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new co(1,1,{generateMipmaps:!0,type:e?rn:Ct,minFilter:St,samples:Math.max(4,Te.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Sa.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),(oe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),xe&&ut.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),he===!0&&ct.setGlobalState(T.clippingPlanes,r),pn(e,n,r),et.updateMultisampleRenderTarget(a),et.updateRenderTargetMipmap(a),we.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,mn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(et.updateMultisampleRenderTarget(a),et.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function pn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&mn(o,t,n,s,l,c)}}function mn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function hn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function _n(e,t,n){t.isScene!==!0&&(t=be);let r=R.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=at.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=at.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=tt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,wt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Sn(e,s),d}else s.uniforms=at.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=at.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ct.uniform),Sn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=hn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function bn(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=_n(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function xn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=g4.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Sn(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Cn(e,t,n,r,i){t.isScene!==!0&&(t=be),et.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Sa.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=tt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),b=x.state.lights;if(he===!0&&(ge===!0||e!==N)){let t=e===N&&r.id===te;ct.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ct.numPlanes||v.numIntersection!==ct.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===hn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?bn(r,t,i,s,h):_n(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(L.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||N!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,ve.setFromMatrixPosition(e.matrixWorld)),Te.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),N!==e&&(N=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,et),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,et),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,et),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,et)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,et))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,et),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,et),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,et));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&dt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=T6()),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&wn(j,k),a&&r.fog===!0&&ot.refreshFogUniforms(j,a),ot.refreshMaterialUniforms(j,r,F,P,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}g4.upload(I,xn(v),j,et)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(g4.upload(I,xn(v),j,et),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];gt.update(n,w),gt.bind(n,w)}}return w}function wn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,L.viewport(ne),L.scissor(re),L.setScissorTest(ie),te=-1;return}if(o.__webglFramebuffer===void 0)et.setupRenderTarget(e);else if(o.__hasExternalTextures)et.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);et.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&et.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(ue).multiplyScalar(F).round(),re.copy(de).multiplyScalar(F).round(),ie=fe;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(ne),L.scissor(re),L.setScissorTest(ie),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}te=-1};function Tn(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Te.textureFormatReadable(e.format),t.__typeReadable=Te.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=Tn(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,mt.convert(c),mt.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=Tn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,mt.convert(u),mt.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ei(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;et.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=mt.convert(t.format),_=mt.convert(t.type),v;t.isData3DTexture?(et.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(et.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(et.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&et.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?et.setTextureCube(e,0):e.isData3DTexture?et.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?et.setTexture2DArray(e,0):et.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,L.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Sa._getDrawingBufferColorSpace(e),t.unpackColorSpace=Sa._getUnpackColorSpace()}},eb={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},tb=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},nb=new x1(-1,1,1,-1,0,1),rb=new class extends xl{constructor(){super(),this.setAttribute(`position`,new sl([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new sl([0,2,0,0,2,0],2))}},ib=class{constructor(e){this._mesh=new G(rb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,nb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},ab=class extends tb{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof pg?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ug.clone(e.uniforms),this.material=new pg({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ib(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},ob=class extends tb{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},sb=class extends tb{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},cb=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new H);this._width=n.width,this._height=n.height,t=new co(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:rn}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ab(eb),this.copyPass.material.blending=0,this.timer=new i0}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}ob!==void 0&&(r instanceof ob?n=!0:r instanceof sb&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new H);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},lb={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},ub=class extends tb{constructor(){super(),this.isOutputPass=!0,this.uniforms=ug.clone(lb.uniforms),this.material=new mg({name:lb.name,uniforms:this.uniforms,vertexShader:lb.vertexShader,fragmentShader:lb.fragmentShader}),this._fsQuad=new ib(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Sa.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},db=class extends tb{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new W}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},fb={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new W(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},pb=class e extends tb{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new H(256,256):new H(e.x,e.y),this.clearColor=new W(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new co(i,a,{type:rn,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new co(i,a,{type:rn,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new co(i,a,{type:rn,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=fb;this.highPassUniforms=ug.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pg({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ug.clone(eb.uniforms),this.blendMaterial=new pg({uniforms:this.copyUniforms,vertexShader:eb.vertexShader,fragmentShader:eb.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new W,this._oldClearAlpha=1,this._basic=new uu,this._fsQuad=new ib(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new pg({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new H(.5,.5)},direction:{value:new H(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new pg({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};pb.BlurDirectionX=new H(1,0),pb.BlurDirectionY=new H(0,1);var mb=`#1c1430`,hb=Math.PI*2;function gb(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`);return i.lineJoin=`round`,i.lineCap=`round`,n(i),r}function q(e,t,n=3,r=mb){e.fillStyle=t,e.fill(),n>0&&(e.lineWidth=n,e.strokeStyle=r,e.stroke())}function _b(e,t,n,r,i,a=0){e.beginPath(),e.ellipse(t,n,Math.max(.1,r),Math.max(.1,i),a,0,hb)}function vb(e,t,n,r,i,a){e.beginPath(),e.roundRect(t,n,r,i,a)}function yb(e,t){e.beginPath();for(let n=0;n<t.length;n+=2)n===0?e.moveTo(t[n],t[n+1]):e.lineTo(t[n],t[n+1]);e.closePath()}function bb(e,t,n,r,i){let a=e.createLinearGradient(0,t,0,n);return a.addColorStop(0,r),a.addColorStop(1,i),a}function xb(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function Sb(e,t,n=0){let r=Math.imul(e+n*7919,374761393)^Math.imul(t-n*104729,668265263);return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296}var Cb=[{id:`meadow`,name:`초원`,sky:1323051,hemi:[0xdcefff,4025162,1.25],sun:[0xfff0d0,1.9],ground:{base:`#3b7455`,light:`rgba(98, 164, 106, 0.07)`,dark:`rgba(26, 78, 60, 0.08)`,bladeDark:[24,76,56],bladeLight:[140,200,130],blades:1,speck:`rgba(108, 178, 108, 0.3)`,dot:`rgba(244, 248, 236, 0.5)`,dot2:`rgba(250, 220, 120, 0.5)`,pebble:`rgba(150, 164, 160, 0.42)`},macro:[`rgba(150, 206, 120, 0.2)`,`rgba(16, 60, 52, 0.24)`,`rgba(150, 128, 84, 0.22)`,`rgba(196, 214, 130, 0.14)`],props:[`tuft`,`tuft`,`tuft`,`tuft`,`reeds`,`reeds`,`flowerA`,`flowerB`,`flowerC`,`flowerPatch`,`flowerPatch`,`rock`,`rock`,`boulder`,`bush`,`bush`,`bush`,`mushroom`,`stump`,`log`,`tree`,`tree`,`oak`],leaf:[-1,1,1,0],stone:[-1,1,1,0],danger:`#ff3b3b`},{id:`desert`,name:`사막`,sky:3812380,hemi:[0xfff1d8,0xb08a56,1.3],sun:[0xffe2b0,2.1],ground:{base:`#c9a466`,light:`rgba(240, 214, 150, 0.1)`,dark:`rgba(150, 106, 60, 0.1)`,bladeDark:[150,110,64],bladeLight:[236,208,150],blades:.45,speck:``,dot:`rgba(255, 244, 214, 0.35)`,dot2:`rgba(170, 120, 70, 0.4)`,pebble:`rgba(160, 130, 100, 0.55)`},macro:[`rgba(246, 222, 160, 0.22)`,`rgba(140, 96, 52, 0.22)`,`rgba(190, 120, 70, 0.16)`,`rgba(255, 236, 190, 0.14)`],props:[`tuft`,`tuft`,`reeds`,`rock`,`rock`,`rock`,`boulder`,`boulder`,`cactus`,`cactus`,`cactus`,`deadTree`,`log`,`stump`,`bush`],leaf:[.14,.55,1.05,.06],stone:[.09,2.2,1,.02],monster:[.76,.6,1.15,.72,0],danger:`#b82cff`},{id:`snow`,name:`설원`,sky:2439240,hemi:[0xeaf4ff,9414848,1.2],sun:[0xe8f2ff,1.7],ground:{base:`#c2d4e2`,light:`rgba(255, 255, 255, 0.14)`,dark:`rgba(120, 150, 180, 0.1)`,bladeDark:[130,158,186],bladeLight:[246,250,255],blades:.5,speck:`rgba(255, 255, 255, 0.4)`,dot:`rgba(255, 255, 255, 0.7)`,dot2:`rgba(190, 220, 245, 0.6)`,pebble:`rgba(120, 140, 165, 0.5)`},macro:[`rgba(255, 255, 255, 0.24)`,`rgba(96, 130, 168, 0.2)`,`rgba(150, 190, 220, 0.18)`,`rgba(230, 240, 255, 0.16)`],props:[`tuft`,`tuft`,`rock`,`rock`,`boulder`,`crystal`,`crystal`,`tree`,`tree`,`tree`,`tree`,`deadTree`,`log`,`stump`,`bush`],leaf:[.45,.35,1,.3],stone:[-1,1,1.05,.08],monster:[.7,.5,1.2,.62,0],danger:`#e8103c`},{id:`volcano`,name:`화산`,sky:1708050,hemi:[0xffe6d8,4862e3,1.05],sun:[0xffd8bc,1.7],ground:{base:`#4a4044`,light:`rgba(124, 104, 104, 0.1)`,dark:`rgba(20, 14, 18, 0.14)`,bladeDark:[30,24,28],bladeLight:[136,116,116],blades:.4,speck:`rgba(255, 130, 60, 0.16)`,dot:`rgba(255, 180, 90, 0.6)`,dot2:`rgba(255, 110, 60, 0.45)`,pebble:`rgba(28, 22, 26, 0.6)`},macro:[`rgba(255, 120, 50, 0.1)`,`rgba(10, 6, 10, 0.26)`,`rgba(110, 60, 50, 0.16)`,`rgba(255, 160, 80, 0.07)`],props:[`tuft`,`rock`,`rock`,`rock`,`boulder`,`boulder`,`boulder`,`crystal`,`crystal`,`deadTree`,`deadTree`,`deadTree`,`log`,`stump`],leaf:[.04,.6,.5,0],stone:[.98,.5,.5,0],monster:[.47,.6,1,1.1,.14],danger:`#38e4ff`}],wb=e=>Cb.find(t=>t.id===e)??Cb[0];function Tb(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new xl;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Eb(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Eb(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Eb(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?nn:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new il(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function e8(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var t8=(()=>{let e=new md(new Uint8Array([110,110,110,255,185,185,185,255,255,255,255,255]),3,1);return e.minFilter=e.magFilter=_t,e.needsUpdate=!0,e})(),n8=new Map;function r8(e,t=!1){let n=`t${new W(e).getHexString()}${t}`,r=n8.get(n);return r||(r=new _g({color:e,gradientMap:t8,side:t?2:0}),n8.set(n,r)),r}function i8(e,t=2.2){let n=`g${new W(e).getHexString()}${t}`,r=n8.get(n);return r||(r=new uu({color:new W(e).multiplyScalar(t),toneMapped:!1}),n8.set(n,r)),r}function a8(e,t=2,n={}){return new uu({color:new W(e).multiplyScalar(t),toneMapped:!1,transparent:!0,depthWrite:!1,blending:2,side:2,...n})}var o8=new _g({vertexColors:!0,gradientMap:t8}),s8=new _g({vertexColors:!0,gradientMap:t8,side:2}),c8=new uu({color:new W(`#dfe4ea`)});function l8(e,t){let n=new fo,r=t.scale===void 0?[1,1,1]:typeof t.scale==`number`?[t.scale,t.scale,t.scale]:t.scale;return n.compose(new U(...t.pos??[0,0,0]),new ha().setFromEuler(new So(...t.rot??[0,0,0])),new U(r[0],r[1],r[2])),e.clone().applyMatrix4(n)}function J(e,t,n={}){let r=l8(e,n);r.index&&(r=r.toNonIndexed()),n.flat&&r.computeVertexNormals();let i=new W(t),a=r.attributes.position.count,o=new Float32Array(a*3);for(let e=0;e<a;e++)o.set([i.r,i.g,i.b],e*3);return r.setAttribute(`color`,new il(o,3)),r.deleteAttribute(`uv`),r}function u8(e){return Tb(e,!1)}function Y(e,t,n,r={}){let i=new G(t,n);return r.pos&&i.position.set(...r.pos),r.rot&&i.rotation.set(...r.rot),r.scale!==void 0&&(typeof r.scale==`number`?i.scale.setScalar(r.scale):i.scale.set(...r.scale)),e.add(i),i}function d8(e,t,n,r){let i=new hs;return i.position.set(t,n,r),e.add(i),i}var f8=(()=>{let e=new md(new Uint8Array([96,96,104,255,150,150,156,255,214,214,214,255,255,255,255,255]),4,1);return e.minFilter=e.magFilter=_t,e.needsUpdate=!0,e})();function p8(e){e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`float rim = pow(1.0 - saturate(dot(normalize(vViewPosition), normal)), 2.6);
       outgoingLight += (diffuseColor.rgb * 0.5 + vec3(0.1, 0.13, 0.2)) * rim * 0.6;
       #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`hero-rim`}function m8(e,t=!1){let n=`h${new W(e).getHexString()}${t}`,r=n8.get(n);return r||(r=new _g({color:e,gradientMap:f8,side:t?2:0}),p8(r),n8.set(n,r)),r}var h8=(()=>{let e=new _g({vertexColors:!0,gradientMap:f8});return p8(e),e.customProgramCacheKey=()=>`hero-rim-vertex`,e})(),g8=new rg(1,16,12),_8=new rg(1,7,5),v8=new op(1,1,1),y8=new up(1,1,8),b8=new lp(1,1,1,12),x8=new rg(1,16,10,0,Math.PI*2,0,Math.PI/2),S8={base:{body:`#6fd86a`,shine:`#d8ffc4`,dark:`#1c5a32`},ember:{body:`#ff7a4d`,shine:`#ffd9b0`,dark:`#7a2a14`},royal:{body:`#4fc8e0`,shine:`#d8fbff`,dark:`#14485a`}},C8={base:{body:`#8c63d8`,belly:`#c7adf5`,wing:`#6a44b0`,eye:`#ffe14d`},blood:{body:`#d8475f`,belly:`#ffb0bc`,wing:`#9a2a40`,eye:`#fff1b8`},lord:{body:`#3a3f5c`,belly:`#8d9bb8`,wing:`#23263b`,eye:`#ff4d6d`}},w8={base:{stone:`#8a95b8`,dark:`#6f7a9c`,light:`#9aa5c8`,lava:`#ffa033`,moss:`#62b45c`},obsidian:{stone:`#4a4466`,dark:`#322c4c`,light:`#655e88`,lava:`#c77dff`,moss:`#8a63e0`},titan:{stone:`#b08a5e`,dark:`#7a5a3a`,light:`#c8a67a`,lava:`#ff5d3d`,moss:`#62b45c`}},T8={base:{cap:`#e2475a`,dot:`#fff3dc`,stem:`#fff3dc`},toxic:{cap:`#8a4fd0`,dot:`#b4ff4d`,stem:`#e6dcff`},elder:{cap:`#5a3fa8`,dot:`#ffd34d`,stem:`#d8c8a8`}},E8={base:{body:`#3a3f5c`,leg:`#23263b`,eye:`#ff4d6d`},frost:{body:`#7fc8ec`,leg:`#3d8fd0`,eye:`#ffffff`},queen:{body:`#7a1f4a`,leg:`#3a0f26`,eye:`#ffd34d`}},ex={base:{lid:`#c05a8a`,iris:`#3fd0ff`},blood:{lid:`#7a1a2a`,iris:`#ff4d4d`},overseer:{lid:`#2c2444`,iris:`#ffb04d`}},tx=new Map;function nx(e,t){let n=tx.get(e);return n||tx.set(e,n=t()),n}var rx=e=>nx(`slime:`+e,()=>{let t=S8[e]??S8.base;return u8([J(g8,t.body,{pos:[0,.45,0],scale:[.6,.5,.6]}),J(g8,t.shine,{pos:[-.24,.72,.3],scale:[.09,.13,.07]}),...[-1,1].flatMap(e=>[J(g8,`#ffffff`,{pos:[e*.2,.52,.47],scale:[.13,.16,.1]}),J(g8,`#16241c`,{pos:[e*.2,.5,.56],scale:[.065,.085,.04]}),J(v8,t.dark,{pos:[e*.21,.72,.5],rot:[0,0,e*-.45],scale:[.2,.045,.06]})]),J(v8,t.dark,{pos:[0,.3,.58],scale:[.14,.035,.04]})])}),ix=e=>nx(`bat:`+e,()=>{let t=C8[e]??C8.base;return u8([J(g8,t.body,{scale:[.3,.33,.28]}),J(g8,t.belly,{pos:[0,-.1,.17],scale:[.17,.16,.13]}),...[-1,1].flatMap(e=>[J(y8,t.body,{pos:[e*.17,.36,0],rot:[0,0,e*-.3],scale:[.1,.3,.07]}),J(g8,t.eye,{pos:[e*.12,.06,.25],scale:[.075,.09,.05]}),J(g8,`#1e1233`,{pos:[e*.12,.06,.29],scale:[.025,.07,.025]}),J(y8,`#ffffff`,{pos:[e*.06,-.13,.26],rot:[Math.PI,0,0],scale:[.03,.1,.03]})])])}),ax=e=>nx(`batwing:`+e,()=>{let t=new lm;return t.moveTo(0,.12),t.quadraticCurveTo(.4,.55,.95,.38),t.quadraticCurveTo(.78,.26,.72,.04),t.quadraticCurveTo(.58,.2,.46,-.04),t.quadraticCurveTo(.32,.14,.2,-.1),t.quadraticCurveTo(.1,.04,0,-.12),t.closePath(),u8([J(new tg(t,6),(C8[e]??C8.base).wing)])}),ox=e=>{let t=w8[e]??w8.base;return{body:nx(`golem:`+e,()=>u8([J(_8,t.stone,{flat:!0,pos:[0,1.5,0],scale:[.95,.95,.75]}),J(_8,t.dark,{flat:!0,pos:[0,.85,0],scale:[.7,.4,.6]}),J(v8,t.light,{pos:[0,2.42,.08],scale:[.66,.5,.56]}),...[-1,1].flatMap(e=>[J(v8,t.lava,{pos:[e*.15,2.45,.37],scale:[.14,.11,.04]}),J(v8,`#2a2f48`,{pos:[e*.16,2.56,.37],rot:[0,0,e*-.35],scale:[.22,.06,.05]}),J(g8,t.moss,{pos:[e*.7,2.12,.1],scale:[.28,.16,.26]})]),J(v8,t.lava,{pos:[-.1,1.72,.72],rot:[0,0,.7],scale:[.36,.06,.04]}),J(v8,t.lava,{pos:[.03,1.5,.75],rot:[0,0,-.9],scale:[.34,.06,.04]}),J(v8,t.lava,{pos:[-.02,1.27,.72],rot:[0,0,.6],scale:[.28,.06,.04]})])),arm:nx(`golemarm:`+e,()=>u8([J(v8,t.dark,{pos:[0,-.5,0],scale:[.4,1,.44]}),J(_8,t.stone,{flat:!0,pos:[0,-1.1,0],scale:.34})])),leg:nx(`golemleg:`+e,()=>u8([J(v8,t.dark,{pos:[0,-.38,0],scale:[.46,.76,.5]})]))}},sx={base:{body:`#e6f0ff`,shade:`#bcd0f5`,eye:`#2a2a4a`},lord:{body:`#6a4fc8`,shade:`#3f2c8a`,eye:`#ffd34d`}},cx=(e=`base`)=>nx(`ghost:${e}`,()=>{let t=sx[e]??sx.base;return u8([J(g8,t.body,{pos:[0,.3,0],scale:[.42,.46,.4]}),J(b8,t.body,{pos:[0,0,0],scale:[.42,.56,.4]}),...[-1,0,1].map(e=>J(g8,t.body,{pos:[e*.27,-.3,0],scale:[.15,.2,.36]})),J(g8,t.shade,{pos:[0,-.05,-.12],scale:[.36,.5,.3]}),...[-1,1].flatMap(e=>[J(g8,t.eye,{pos:[e*.15,.32,.36],scale:[.07,.11,.04]}),J(g8,t.body,{pos:[e*.44,.02,.08],rot:[0,0,e*.5],scale:[.1,.2,.1]})]),J(g8,t.eye,{pos:[0,.1,.4],scale:[.08,.1,.04]})])}),lx=e=>nx(`mushroom:`+e,()=>{let t=T8[e]??T8.base;return u8([J(b8,t.stem,{pos:[0,.34,0],scale:[.3,.5,.3]}),J(x8,t.cap,{pos:[0,.52,0],scale:[.62,.5,.62]}),J(b8,t.cap,{pos:[0,.5,0],scale:[.62,.05,.62]}),...[[.3,.8,.3,.11],[-.32,.78,.2,.09],[0,.96,-.1,.1],[.05,.72,.5,.07],[-.3,.72,-.34,.09]].map(([e,n,r,i])=>J(g8,t.dot,{pos:[e,n,r],scale:[i,i*.6,i]})),...[-1,1].flatMap(e=>[J(g8,`#2a1a3a`,{pos:[e*.12,.38,.28],scale:[.05,.08,.03]}),J(g8,`#ff9aa5`,{pos:[e*.21,.28,.25],scale:[.05,.03,.02]}),J(g8,t.stem,{pos:[e*.16,.07,.04],scale:[.14,.09,.18]})])])}),ux=e=>{let t=E8[e]??E8.base,n=(e,n)=>{let r=(n-1.5)*.5;return[J(v8,t.leg,{pos:[e*.45,.42,Math.sin(r)*.5],rot:[0,-e*r,e*-.6],scale:[.5,.06,.06]}),J(v8,t.leg,{pos:[e*.74,.22,Math.sin(r)*.82],rot:[0,-e*r,+e],scale:[.46,.05,.05]})]};return{body:nx(`spider:`+e,()=>u8([J(g8,t.body,{pos:[0,.42,.14],scale:[.3,.26,.3]}),J(g8,t.body,{pos:[0,.5,-.32],scale:[.4,.36,.44]}),J(g8,t.leg,{pos:[0,.66,-.36],scale:[.2,.12,.26]}),...[-1,1].flatMap(e=>[J(g8,t.eye,{pos:[e*.1,.5,.4],scale:.06}),J(g8,t.eye,{pos:[e*.2,.44,.33],scale:.04}),J(y8,`#ffffff`,{pos:[e*.07,.3,.4],rot:[Math.PI,0,0],scale:[.03,.12,.03]})])])),legsA:nx(`spiderA:`+e,()=>u8([...n(-1,0),...n(1,1),...n(-1,2),...n(1,3)])),legsB:nx(`spiderB:`+e,()=>u8([...n(1,0),...n(-1,1),...n(1,2),...n(-1,3)]))}},dx=e=>nx(`eye:`+e,()=>{let t=ex[e]??ex.base;return u8([J(g8,`#fffdf5`,{scale:.46}),J(x8,t.lid,{rot:[-.5,0,0],scale:.49}),J(g8,t.iris,{pos:[0,-.04,.36],scale:[.2,.2,.12]}),J(g8,`#16162a`,{pos:[0,-.04,.43],scale:[.1,.1,.06]}),J(g8,`#ffffff`,{pos:[.06,.02,.47],scale:.03}),...[-.22,0,.22].map(e=>J(y8,t.lid,{pos:[e,-.56,-.05],rot:[Math.PI,0,0],scale:[.07,.34,.07]})),...[-1,1].map(e=>J(y8,t.lid,{pos:[e*.3,.5,-.1],rot:[0,0,e*-.5],scale:[.07,.3,.07]}))])});function fx(e,t,n){let r=d8(e,0,t,0),i=r8(`#ffd34d`);Y(r,b8,i,{scale:[n,n*.35,n]});for(let e=0;e<5;e++){let t=e/5*Math.PI*2;Y(r,y8,i,{pos:[Math.cos(t)*n*.8,n*.42,Math.sin(t)*n*.8],scale:[n*.22,n*.55,n*.22]})}return Y(r,g8,r8(`#ff4d6d`),{pos:[0,n*.05,n*.98],scale:n*.16}),r}var px=Cb[0],mx=new Map,hx={h:0,s:0,l:0},gx=new W;function _x(e){px=e}function vx(e){let t=px.monster;if(!t||!e.attributes.color)return e;let n=`${px.id}:${e.uuid}`,r=mx.get(n);if(r)return r;let[i,a,o,s,c]=t,l=e.attributes.color.array.slice();for(let e=0;e<l.length;e+=3){if(gx.setRGB(l[e],l[e+1],l[e+2]).getHSL(hx),hx.s<.18||hx.l<.1||hx.l>.92)continue;let t=i-hx.h;t>.5?--t:t<-.5&&(t+=1),gx.setHSL((hx.h+t*a+1)%1,Math.min(1,hx.s*o),Math.min(.92,hx.l*s+c)),l[e]=gx.r,l[e+1]=gx.g,l[e+2]=gx.b}r=new xl;for(let t of Object.keys(e.attributes))t!==`color`&&r.setAttribute(t,e.attributes[t]);return e.index&&r.setIndex(e.index),r.setAttribute(`color`,new il(l,3)),mx.set(n,r),r}function yx(e,t,n){let r=[];t.traverse(e=>{e.isMesh&&r.push(e)});for(let e of r)e.geometry=vx(e.geometry);let i=r.map(e=>e.material),a=r8(`#9fe6ff`,!0),o=!1,s=!1,c=()=>r.forEach((e,t)=>{e.material=o?c8:s?a:i[t]});return{kind:e,root:t,animate:n,setFlash(e){o!==e&&(o=e,c())},setFrozen(e){s!==e&&(s=e,c())}}}function bx(e,t=`base`,n=!1){let r=new hs;if(e===`slime`){let i=new G(rx(t),o8);return r.add(i),n&&fx(i,.95,.26),yx(e,r,e=>{let t=Math.sin(e*7);i.scale.set(1-.13*t,1+.2*t,1-.13*t),i.position.y=Math.max(0,t)*.28})}if(e===`bat`){let i=d8(r,0,1.15,0);i.add(new G(ix(t),o8)),n&&fx(i,.36,.15);let a=[-1,1].map(e=>{let n=d8(i,e*.2,.02,0),r=new G(ax(t),s8);return r.scale.x=e,n.add(r),n});return yx(e,r,e=>{let t=Math.sin(e*20);a[0].rotation.z=-t*.75,a[1].rotation.z=t*.75,i.position.y=1.15-t*.06+Math.sin(e*3)*.08})}if(e===`ghost`){let i=d8(r,0,1,0);return i.add(new G(cx(t),o8)),n&&fx(i,.98,.24),yx(e,r,e=>{i.position.y=1+Math.sin(e*3.2)*.14,i.rotation.z=Math.sin(e*2.1)*.12,i.scale.set(1+Math.sin(e*6)*.04,1-Math.sin(e*6)*.05,1)})}if(e===`mushroom`){let n=new G(lx(t),o8);return r.add(n),yx(e,r,e=>{n.rotation.z=Math.sin(e*8)*.16,n.position.y=Math.abs(Math.sin(e*8))*.1,n.scale.y=1+Math.sin(e*16)*.04})}if(e===`spider`){let n=ux(t);r.add(new G(n.body,o8));let i=new G(n.legsA,o8),a=new G(n.legsB,o8);return r.add(i,a),yx(e,r,e=>{let t=Math.sin(e*22);i.rotation.y=t*.16,i.position.y=Math.max(0,t)*.05,a.rotation.y=-t*.16,a.position.y=Math.max(0,-t)*.05})}if(e===`eye`){let i=d8(r,0,1.15,0);return i.add(new G(dx(t),o8)),n&&fx(i,.78,.22),yx(e,r,e=>{i.position.y=1.15+Math.sin(e*2.6)*.16,i.rotation.x=Math.sin(e*1.7)*.1;let t=1+Math.sin(e*5)*.04;i.scale.set(t,2-t,t)})}let i=ox(t),a=d8(r,0,0,0);a.add(new G(i.body,o8)),n&&fx(a,2.78,.3);let o=[-1,1].map(e=>{let t=d8(a,e*1.08,1.95,0);return t.rotation.z=e*.12,t.add(new G(i.arm,o8)),t}),s=[-1,1].map(e=>{let t=d8(r,e*.4,.76,0);return t.add(new G(i.leg,o8)),t});return yx(e,r,e=>{let t=Math.sin(e*4.5);s[0].rotation.x=t*.5,s[1].rotation.x=-t*.5,o[0].rotation.x=-t*.45,o[1].rotation.x=t*.45,a.position.y=Math.abs(Math.cos(e*4.5))*.07,a.rotation.z=t*.04})}var xx=new rg(1,12,8),Sx=new rg(1,7,5),Cx=new Ch(1,1),wx=new lp(1,1,1,10),Tx=new lp(.72,1,1,10),Ex=new up(1,1,5),e5=new up(1,1,10),t5=new rg(1,10,5,0,Math.PI*2,0,Math.PI/2),n5=(e,t=.055)=>e.map(([e,n,r,i,a])=>J(Ex,a,{pos:[e+r*i*.4,i/2,n],rot:[0,0,-r],scale:[t,i,t]})),r5=(e,t,n=[0,0,0],r=.44,i=0)=>{let[a,o,s]=n,c=o+r,l=a+i*r;return[J(wx,`#2f8a4c`,{pos:[a+i*r*.5,o+r/2,s],rot:[0,0,-i],scale:[.022,r,.022]}),J(Sx,`#58b660`,{pos:[a+.09,o+r*.36,s],rot:[0,0,-.6],scale:[.1,.028,.055]}),J(Sx,`#4aa860`,{pos:[a-.08,o+r*.22,s+.02],rot:[0,0,.7],scale:[.09,.026,.05]}),...Array.from({length:6},(t,n)=>{let r=n/6*Math.PI*2;return J(Sx,e,{pos:[l+Math.cos(r)*.095,c+.02,s+Math.sin(r)*.095],rot:[0,-r,.25],scale:[.075,.03,.05]})}),J(Sx,t,{pos:[l,c+.04,s],scale:[.055,.045,.055]})]},i5=(e,t,n,r)=>[J(xx,n,{pos:e,scale:[t,t*.86,t]}),J(xx,r,{pos:[e[0]-t*.22,e[1]+t*.34,e[2]+t*.2],scale:[t*.62,t*.5,t*.62]})],a5=(e,t,n,r)=>J(Cx,r,{flat:!0,pos:e,rot:n,scale:t}),o5=(e,t,n,r=`#e2475a`)=>[J(Tx,`#fff3dc`,{pos:[e,.16*n,t],scale:[.09*n,.32*n,.09*n]}),J(t5,r,{pos:[e,.27*n,t],scale:[.3*n,.24*n,.3*n]}),J(wx,`#f6dcc0`,{pos:[e,.265*n,t],scale:[.27*n,.02*n,.27*n]}),...[[.12,.44,.14,.06],[-.14,.42,.08,.05],[0,.5,-.05,.055],[-.02,.36,.26,.04],[.2,.37,-.12,.04]].map(([r,i,a,o])=>J(Sx,`#fff3dc`,{pos:[e+r*n,i*n,t+a*n],scale:[o*n,o*.55*n,o*n]}))],s5={tuft:u8(n5([[-.2,.02,-.42,.3,`#3a9254`],[-.13,-.05,-.26,.44,`#48a45c`],[-.06,.04,-.12,.56,`#5cb866`],[.01,-.03,.03,.64,`#70c86e`],[.08,.05,.16,.54,`#5cb866`],[.15,-.04,.3,.42,`#48a45c`],[.22,.02,.45,.28,`#3a9254`],[-.03,.12,-.05,.4,`#4aa860`],[.06,-.12,.1,.36,`#3f9a58`],[-.1,-.13,-.2,.3,`#3a9254`],[.12,.13,.22,.32,`#4aa860`]])),reeds:u8([...n5([[-.14,0,-.2,.7,`#4aa860`],[-.04,.05,-.06,.95,`#5cb866`],[.05,-.04,.08,1.05,`#66c06a`],[.14,.03,.22,.8,`#4aa860`],[0,.1,.02,.6,`#3f9a58`],[-.09,-.09,-.14,.5,`#3a9254`],[.1,-.1,.16,.52,`#3a9254`]],.045),...[[-.1,.05,.98],[.13,-.04,1.08],[.32,.03,.82]].map(([e,t,n])=>J(Sx,`#e8d49a`,{pos:[e,n,t],rot:[0,0,-.2],scale:[.035,.1,.035]}))]),flowerA:u8(r5(`#fff0f6`,`#ffc43d`)),flowerB:u8(r5(`#ffd34d`,`#ff8a3d`)),flowerC:u8(r5(`#9fd8ff`,`#ffffff`)),flowerPatch:u8([...r5(`#ff9ab0`,`#fff0c0`,[-.2,0,.05],.4,-.12),...r5(`#fff0f6`,`#ffc43d`,[.05,0,-.12],.52,.04),...r5(`#c8a8ff`,`#fff6d0`,[.26,0,.12],.36,.14),...n5([[-.32,-.08,-.3,.26,`#3f9a58`],[.14,.2,.1,.3,`#4aa860`],[.38,-.06,.34,.24,`#3f9a58`],[-.06,.22,-.1,.22,`#58b660`]])]),rock:u8([a5([0,.3,0],[.78,.5,.62],[.3,.5,.1],`#9aa4ba`),a5([.05,.52,-.02],[.5,.26,.42],[.1,1.2,.2],`#aeb7ca`),a5([.6,.17,.28],[.34,.25,.3],[.8,.2,.4],`#848ea6`),a5([-.55,.11,-.3],[.22,.16,.2],[.4,.9,.2],`#8f99b0`),J(Sx,`#58b660`,{pos:[-.42,.42,.22],scale:[.3,.1,.26]}),J(Sx,`#4aa860`,{pos:[.3,.56,-.12],scale:[.22,.07,.2]}),...n5([[-.72,.2,-.3,.3,`#4aa860`],[-.62,.3,-.1,.38,`#58b660`],[.82,-.1,.25,.28,`#3f9a58`]])]),boulder:u8([a5([0,.62,0],[.95,.9,.8],[.2,.4,.15],`#8f99b0`),a5([-.1,1.08,.02],[.62,.42,.55],[.5,1,.1],`#a9b3c8`),a5([.85,.34,.3],[.55,.5,.5],[.9,.3,.5],`#848ea6`),a5([-.9,.24,.25],[.42,.34,.4],[.3,.7,.6],`#9aa4ba`),a5([.3,.16,.85],[.3,.22,.28],[.6,.1,.9],`#7c869e`),J(Sx,`#58b660`,{pos:[-.35,1.3,.2],scale:[.4,.1,.34]}),J(Sx,`#4aa860`,{pos:[.75,.74,.3],scale:[.3,.09,.26]}),J(Sx,`#3f9a58`,{pos:[-.85,.5,.35],scale:[.24,.08,.2]}),...n5([[1.3,.3,.3,.34,`#4aa860`],[-1.25,.4,-.3,.36,`#58b660`],[.5,1.15,.1,.3,`#3f9a58`],[-.3,.95,-.15,.28,`#4aa860`]])]),bush:u8([...i5([-.55,.4,0],.5,`#2a8048`,`#3a9a56`),...i5([.55,.4,.05],.5,`#2a8048`,`#3a9a56`),...i5([0,.42,-.4],.5,`#256f40`,`#2f8a4c`),...i5([0,.66,.05],.66,`#37975a`,`#4fb46a`),...i5([-.28,.36,.42],.4,`#318c50`,`#46a862`),...i5([.34,.34,.4],.38,`#318c50`,`#46a862`),...[[-.3,.75,.5],[.35,.62,.58],[.05,1.08,.4],[.75,.5,.36],[-.7,.46,.4],[.1,.46,.7],[-.45,1,.1]].map(e=>J(Sx,`#ff5d73`,{pos:e,scale:.07}))]),mushroom:u8([...o5(0,0,1),...o5(.36,.14,.62),...o5(-.3,.22,.48,`#e8853d`)]),tree:u8([J(Tx,`#6e4a30`,{pos:[0,.55,0],scale:[.26,1.1,.26]}),J(Sx,`#5a3c26`,{pos:[.2,.06,.1],scale:[.2,.09,.14]}),J(Sx,`#5a3c26`,{pos:[-.18,.06,-.12],scale:[.18,.08,.14]}),J(e5,`#236a40`,{pos:[0,1.45,0],scale:[1.3,1.3,1.3]}),J(e5,`#2c7a48`,{pos:[.03,2.1,.02],rot:[0,.4,0],scale:[1.08,1.25,1.08]}),J(e5,`#37905a`,{pos:[-.02,2.75,0],rot:[0,.9,0],scale:[.84,1.15,.84]}),J(e5,`#45a468`,{pos:[0,3.35,.01],rot:[0,1.3,0],scale:[.58,1.05,.58]}),J(e5,`#5cb878`,{pos:[0,3.9,0],scale:[.3,.75,.3]})]),oak:u8([J(Tx,`#7a5234`,{pos:[0,.8,0],scale:[.34,1.6,.34]}),J(Tx,`#7a5234`,{pos:[.42,1.75,0],rot:[0,0,-.75],scale:[.14,.8,.14]}),J(Tx,`#6e4a30`,{pos:[-.38,1.7,.1],rot:[.2,0,.7],scale:[.13,.7,.13]}),J(Sx,`#63432b`,{pos:[.3,.08,.14],scale:[.26,.11,.18]}),J(Sx,`#63432b`,{pos:[-.26,.08,-.16],scale:[.24,.1,.18]}),...i5([0,2.75,0],1.12,`#2f8a4c`,`#48aa62`),...i5([.95,2.3,.15],.78,`#2a7f46`,`#3f9a58`),...i5([-.9,2.3,.05],.8,`#2a7f46`,`#3f9a58`),...i5([.1,2.25,-.8],.76,`#24713f`,`#32884c`),...i5([.05,2.3,.85],.74,`#349252`,`#4fb46a`),...i5([-.5,3.3,.2],.66,`#3a9a58`,`#5cc074`),...i5([.55,3.25,-.15],.62,`#3a9a58`,`#5cc074`)]),stump:u8([J(Tx,`#7a5234`,{pos:[0,.26,0],scale:[.48,.52,.48]}),J(wx,`#d9b98a`,{pos:[0,.525,0],scale:[.33,.02,.33]}),J(wx,`#b8935f`,{pos:[0,.53,0],scale:[.22,.02,.22]}),J(wx,`#d9b98a`,{pos:[0,.535,0],scale:[.11,.02,.11]}),...[[.45,.1],[-.4,.25],[.05,-.48],[-.2,-.4]].map(([e,t])=>J(Sx,`#63432b`,{pos:[e,.08,t],rot:[0,Math.atan2(-t,e),0],scale:[.26,.11,.14]})),J(Sx,`#58b660`,{pos:[-.2,.52,.2],scale:[.2,.06,.16]}),...o5(.52,.34,.5,`#e8853d`),...n5([[-.6,.1,-.3,.3,`#4aa860`],[.2,.6,.15,.28,`#3f9a58`]])]),log:u8([J(wx,`#7a5234`,{pos:[0,.26,0],rot:[0,0,Math.PI/2],scale:[.26,1.7,.26]}),J(wx,`#d9b98a`,{pos:[.855,.26,0],rot:[0,0,Math.PI/2],scale:[.21,.02,.21]}),J(wx,`#b8935f`,{pos:[.86,.26,0],rot:[0,0,Math.PI/2],scale:[.11,.02,.11]}),J(wx,`#d9b98a`,{pos:[-.855,.26,0],rot:[0,0,Math.PI/2],scale:[.21,.02,.21]}),J(Tx,`#6e4a30`,{pos:[-.25,.5,.05],rot:[.3,0,.2],scale:[.07,.3,.07]}),J(Sx,`#58b660`,{pos:[.3,.5,.02],scale:[.36,.07,.2]}),J(Sx,`#4aa860`,{pos:[-.45,.48,-.06],scale:[.22,.06,.16]}),...o5(.1,.34,.42),...n5([[-.9,.3,-.25,.32,`#4aa860`],[.7,-.32,.2,.3,`#3f9a58`],[1,.25,.3,.26,`#58b660`]])])};Object.assign(s5,{cactus:u8([J(wx,`#3f9a58`,{pos:[0,.85,0],scale:[.24,1.7,.24]}),J(Sx,`#4aa860`,{pos:[0,1.7,0],scale:[.24,.2,.24]}),J(wx,`#3a9254`,{pos:[.36,.9,0],rot:[0,0,Math.PI/2],scale:[.13,.5,.13]}),J(wx,`#3a9254`,{pos:[.56,1.2,0],scale:[.13,.7,.13]}),J(Sx,`#4aa860`,{pos:[.56,1.55,0],scale:[.13,.12,.13]}),J(wx,`#3a9254`,{pos:[-.33,.6,0],rot:[0,0,Math.PI/2],scale:[.12,.44,.12]}),J(wx,`#3a9254`,{pos:[-.5,.82,0],scale:[.12,.52,.12]}),J(Sx,`#4aa860`,{pos:[-.5,1.08,0],scale:[.12,.11,.12]}),J(Sx,`#ff8fb0`,{pos:[.05,1.86,.05],scale:[.09,.07,.09]}),a5([.4,.08,.35],[.2,.12,.18],[.3,.6,.1],`#9aa4ba`)]),deadTree:u8([J(Tx,`#5a4030`,{pos:[0,.8,0],scale:[.26,1.6,.26]}),J(Tx,`#5a4030`,{pos:[.06,1.95,0],rot:[0,0,-.1],scale:[.16,.9,.16]}),J(Tx,`#4e3628`,{pos:[.48,1.65,.05],rot:[0,0,-.9],scale:[.1,.9,.1]}),J(Tx,`#4e3628`,{pos:[-.42,1.45,-.05],rot:[.2,0,.8],scale:[.1,.8,.1]}),J(Tx,`#4e3628`,{pos:[-.2,2.3,.1],rot:[.3,0,.55],scale:[.07,.6,.07]}),J(Tx,`#4e3628`,{pos:[.34,2.35,-.08],rot:[-.2,0,-.6],scale:[.07,.6,.07]}),J(Sx,`#4a3224`,{pos:[.24,.07,.12],scale:[.22,.1,.15]}),J(Sx,`#4a3224`,{pos:[-.2,.07,-.14],scale:[.2,.09,.15]})]),crystal:u8([a5([0,.7,0],[.3,1,.3],[.1,.4,.08],`#9aa4ba`),a5([.38,.45,.12],[.2,.66,.2],[.2,.9,-.3],`#aeb7ca`),a5([-.34,.38,-.08],[.18,.56,.18],[-.1,.2,.32],`#8f99b0`),a5([.05,.25,.4],[.14,.4,.14],[.4,.5,.1],`#aeb7ca`),a5([0,.1,0],[.6,.14,.55],[0,.3,0],`#848ea6`)])});var c5=Cb[0],l5=new Map,u5={h:0,s:0,l:0},d5=new W;function f5(e,t){let n=e.attributes.color.array.slice();for(let e=0;e<n.length;e+=3){d5.setRGB(n[e],n[e+1],n[e+2]).getHSL(u5);let r=u5.h>.22&&u5.h<.48&&u5.s>.2,i=u5.h>.55&&u5.h<.72&&u5.s<.3;if(!r&&!i)continue;let[a,o,s,c]=r?t.leaf:t.stone;d5.setHSL(a<0?u5.h:a,Math.min(1,u5.s*o),Math.min(.95,u5.l*s+c)),n[e]=d5.r,n[e+1]=d5.g,n[e+2]=d5.b}let r=new xl;return r.setAttribute(`position`,e.attributes.position),r.setAttribute(`normal`,e.attributes.normal),r.setAttribute(`color`,new il(n,3)),r}function p5(e){c5=e}var m5=()=>c5.props;function h5(e){let t=`${c5.id}:${e}`,n=l5.get(t);n||l5.set(t,n=c5.id===`meadow`?s5[e]:f5(s5[e],c5));let r=new G(n,o8);return r.castShadow=!0,r}var g5=160,_5=16,v5=56;function y5(e){return(t,n,r,i)=>{let a=[0],o=[0];t<r?a.push(e):t>e-r&&a.push(-e),n<r?o.push(e):n>e-r&&o.push(-e);for(let e of a)for(let t of o)i(e,t)}}function b5(e){let t=e.ground,n=1024,r=Ee?1024:2048,i=new np(gb(r,r,e=>{e.scale(r/n,r/n);let i=xb(7),a=y5(n);e.fillStyle=t.base,e.fillRect(0,0,n,n);for(let r=0;r<110;r++){let r=i()*n,o=i()*n,s=40+i()*110,c=30+i()*80,l=i()*hb;e.fillStyle=i()<.5?t.light:t.dark,a(r,o,160,(t,n)=>{_b(e,r+t,o+n,s,c,l),e.fill()})}let o=r=>{let o=i()*n,s=i()*n,c=(i()-.5)*9,l=5+i()*11,[u,d,f]=r?t.bladeDark:t.bladeLight,p=(i()-.5)*24;e.strokeStyle=`rgba(${u+p|0}, ${d+p|0}, ${f+p|0}, ${r?.2+i()*.12:.14+i()*.14})`,e.lineWidth=1.2+i()*1.3,a(o,s,20,(t,n)=>{e.beginPath(),e.moveTo(o+t,s+n),e.quadraticCurveTo(o+t+c*.2,s+n-l*.6,o+t+c,s+n-l),e.stroke()})};e.lineCap=`round`;for(let e=0;e<1500*t.blades;e++)o(!0);for(let e=0;e<2200*t.blades;e++)o(!1);for(let r=0;r<(t.speck?120:0);r++){let o=i()*n,s=i()*n,c=2.2+i()*1.6;e.fillStyle=t.speck,a(o,s,12,(t,n)=>{for(let i=0;i<3;i++){let a=i/3*hb+r;e.beginPath(),e.arc(o+t+Math.cos(a)*c,s+n+Math.sin(a)*c,c,0,hb),e.fill()}})}for(let r=0;r<70;r++){let r=i()*n,o=i()*n,s=1.3+i()*1.2;e.fillStyle=i()<.6?t.dot:t.dot2,a(r,o,6,(t,n)=>{e.beginPath(),e.arc(r+t,o+n,s,0,hb),e.fill()})}for(let r=0;r<36;r++){let r=i()*n,o=i()*n,s=3+i()*5,c=s*(.6+i()*.25),l=i()*hb;a(r,o,14,(n,i)=>{e.fillStyle=`rgba(20, 52, 44, 0.3)`,_b(e,r+n+1,o+i+2,s,c,l),e.fill(),e.fillStyle=t.pebble,_b(e,r+n,o+i,s,c,l),e.fill()})}}));return i.wrapS=i.wrapT=mt,i.repeat.set(g5/_5,g5/_5),i.colorSpace=di,i}function x5(e){let t=new np(gb(512,512,t=>{let n=xb(23),r=y5(512),i=(e,i,a,o)=>{for(let s=0;s<i;s++){let i=n()*512,s=n()*512,c=a+n()*(o-a),l=.6+n()*.4,u=n()*hb;r(i,s,c,(n,r)=>{let a=t.createRadialGradient(0,0,c*.15,0,0,c);a.addColorStop(0,e),a.addColorStop(1,e.replace(/[\d.]+\)$/,`0)`)),t.save(),t.translate(i+n,s+r),t.rotate(u),t.scale(1,l),t.fillStyle=a,t.beginPath(),t.arc(0,0,c,0,hb),t.fill(),t.restore()})}};i(e.macro[0],9,50,120),i(e.macro[1],9,50,130),i(e.macro[2],5,26,60),i(e.macro[3],6,20,50)}));return t.wrapS=t.wrapT=mt,t.repeat.set(g5/v5,g5/v5),t.colorSpace=di,t}var S5=class e{constructor(e){this.scene=new ws,this.camera=new g1(40,16/9,.5,220),this.theme=Cb[0],this.focus=new U,this.shake=0,this.offset=new U(0,14,16),this.quality=0,this.perfTime=0,this.perfFrames=0,this.fps=0,this.shakeEnabled=!0,this.renderer=new E6({antialias:!1,powerPreference:`high-performance`}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=.95,e.appendChild(this.renderer.domElement),this.scene.background=new W(this.theme.sky),this.scene.fog=new Cs(this.theme.sky,40,72),this.hemi=new i1(0xdcefff,4025162,1.25),this.scene.add(this.hemi),this.sun=new C1(0xfff0d0,1.9),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(Ee?1024:2048,Ee?1024:2048);let t=this.sun.shadow.camera;t.left=-24,t.right=24,t.top=24,t.bottom=-24,t.near=1,t.far=70,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,this.scene.add(this.sun,this.sun.target),this.groundTex=b5(this.theme),this.groundTex.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),this.ground=new G(new Eh(g5,g5),new vg({map:this.groundTex})),this.ground.rotation.x=-Math.PI/2,this.ground.receiveShadow=!0,this.scene.add(this.ground),this.macroTex=x5(this.theme),this.macro=new G(new Eh(g5,g5),new uu({map:this.macroTex,transparent:!0,depthWrite:!1,fog:!0})),this.macro.rotation.x=-Math.PI/2,this.macro.position.y=.004,this.macro.renderOrder=-1,this.scene.add(this.macro);let n=new co(1,1,{type:rn,samples:Ee?0:4});this.composer=new cb(this.renderer,n),this.composer.addPass(new db(this.scene,this.camera)),this.bloom=new pb(new H(1,1),.16,.45,1.15),this.composer.addPass(this.bloom),this.composer.addPass(new ub),window.addEventListener(`resize`,()=>this.resize()),this.applyQuality(),this.setFocus(0,0,!0)}setTheme(e){if(e===this.theme)return;this.theme=e,p5(e),_x(e),this.scene.background.set(e.sky),this.scene.fog.color.set(e.sky),this.hemi.color.set(e.hemi[0]),this.hemi.groundColor.set(e.hemi[1]),this.hemi.intensity=e.hemi[2],this.sun.color.set(e.sun[0]),this.sun.intensity=e.sun[1];let t=(e,t)=>(t.offset.copy(e.offset),t.anisotropy=e.anisotropy,e.dispose(),t);this.groundTex=t(this.groundTex,b5(e)),this.ground.material.map=this.groundTex,this.macroTex=t(this.macroTex,x5(e)),this.macro.material.map=this.macroTex}static{this.QUALITY=[2,1.5,1.25,1,.8]}applyQuality(){let t=Math.min(window.devicePixelRatio,e.QUALITY[this.quality]);this.renderer.setPixelRatio(t),this.composer.setPixelRatio(t),this.bloom.enabled=this.quality<e.QUALITY.length-1,this.resize()}trackPerformance(t){document.hidden||t>.25?this.perfTime=this.perfFrames=0:(this.perfTime+=t,this.perfFrames++,this.perfTime<1.5||(this.fps=Math.round(this.perfFrames/this.perfTime),this.perfTime=this.perfFrames=0,this.fps<50&&this.quality<e.QUALITY.length-1&&(this.quality++,this.applyQuality())))}get qualityLevel(){return this.quality}resize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setSize(e,t),this.composer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}setView(e){this.offset.set(...e)}setFocus(e,t,n=!1,r=.8){n?this.focus.set(e,r,t):this.focus.lerp(new U(e,r,t),.12);let i=this.focus;this.camera.position.set(i.x+this.offset.x,this.offset.y,i.z+this.offset.z),this.camera.lookAt(i),this.sun.position.set(i.x+9,22,i.z+7),this.sun.target.position.set(i.x,0,i.z),this.ground.position.set(i.x,0,i.z),this.groundTex.offset.set(i.x/_5,-i.z/_5),this.macro.position.set(i.x,.004,i.z),this.macroTex.offset.set(i.x/v5,-i.z/v5)}addShake(e){this.shakeEnabled&&(e*=.6,this.shake=Math.max(this.shake,e))}project(e,t,n){this.camera.updateMatrixWorld();let r=new U(e,t,n).project(this.camera);return{x:(r.x*.5+.5)*window.innerWidth,y:(-r.y*.5+.5)*window.innerHeight}}render(e){this.shake>.001&&(this.camera.position.x+=(Math.random()-.5)*this.shake,this.camera.position.y+=(Math.random()-.5)*this.shake,this.shake*=.002**e),this.composer.render(e)}},C5=2400,w5=class{constructor(){this.pos=new Float32Array(C5*3),this.col=new Float32Array(C5*3),this.size=new Float32Array(C5),this.vel=new Float32Array(C5*3),this.base=new Float32Array(C5*3),this.life=new Float32Array(C5),this.maxLife=new Float32Array(C5),this.baseSize=new Float32Array(C5),this.grav=new Float32Array(C5),this.next=0,this.geo=new xl,this.geo.setAttribute(`position`,new il(this.pos,3)),this.geo.setAttribute(`color`,new il(this.col,3)),this.geo.setAttribute(`size`,new il(this.size,1));let e=new pg({uniforms:{scale:{value:600}},vertexShader:`
        attribute float size;
        attribute vec3 color;
        varying vec3 vColor;
        uniform float scale;
        void main() {
          vColor = color;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * scale / -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying vec3 vColor;
        void main() {
          float d = length(gl_PointCoord - 0.5) * 2.0;
          float a = smoothstep(1.0, 0.15, d);
          gl_FragColor = vec4(vColor * a, 1.0);
        }`,blending:2,depthWrite:!1,transparent:!0});this.points=new Ef(this.geo,e),this.points.frustumCulled=!1}setViewportHeight(e){this.points.material.uniforms.scale.value=e*.9}burst(e,t,n,r,i,a={}){let o=new W(i),s=a.speed??4,c=a.up??2,l=a.life??.45,u=a.size??.28;for(let i=0;i<r;i++){let r=this.next;this.next=(this.next+1)%C5;let i=Math.random()*Math.PI*2,d=s*(.35+Math.random()*.65),f=a.spread??0;this.pos.set([e+(Math.random()-.5)*f,t+(Math.random()-.5)*f*.5,n+(Math.random()-.5)*f],r*3);let p=s*.9;this.vel.set([Math.cos(i)*d+(a.dirX??0)*p,c*(.3+Math.random()*.7),Math.sin(i)*d+(a.dirZ??0)*p],r*3),this.base.set([o.r,o.g,o.b],r*3),this.life[r]=this.maxLife[r]=l*(.6+Math.random()*.4),this.baseSize[r]=u*(.6+Math.random()*.6),this.grav[r]=a.gravity??6}}update(e){for(let t=0;t<C5;t++){if(this.life[t]<=0)continue;this.life[t]-=e;let n=t*3;if(this.life[t]<=0){this.size[t]=0;continue}this.vel[n+1]-=this.grav[t]*e,this.pos[n]+=this.vel[n]*e,this.pos[n+1]=Math.max(.05,this.pos[n+1]+this.vel[n+1]*e),this.pos[n+2]+=this.vel[n+2]*e;let r=this.life[t]/this.maxLife[t];this.col[n]=this.base[n]*r,this.col[n+1]=this.base[n+1]*r,this.col[n+2]=this.base[n+2]*r,this.size[t]=this.baseSize[t]*(.4+r*.6)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0,this.geo.attributes.size.needsUpdate=!0}},T5=[{id:`slime`,name:`슬라임`,model:`slime`,color:`#8be36b`,radius:17,hp:22,speed:70,damage:8,xp:1,from:1,until:13,weight:10,traits:[`hop`]},{id:`bat`,name:`박쥐`,model:`bat`,color:`#a67cf0`,radius:14,hp:15,speed:135,damage:6,xp:1,from:3,until:17,weight:5,traits:[`zigzag`]},{id:`mushroom`,name:`버섯돌이`,model:`mushroom`,color:`#ff7a8a`,radius:17,hp:40,speed:56,damage:9,xp:2,from:4,until:20,weight:5,traits:[`spore`]},{id:`ghost`,name:`유령`,model:`ghost`,color:`#dfeaff`,radius:16,hp:34,speed:96,damage:9,xp:2,from:6,until:24,weight:4,traits:[`phase`]},{id:`golem`,name:`골렘`,model:`golem`,color:`#ffa04d`,radius:32,hp:95,speed:48,damage:16,xp:5,from:8,weight:1,traits:[`sturdy`]},{id:`spider`,name:`거미`,model:`spider`,color:`#8d9bb8`,radius:16,hp:28,speed:150,damage:8,xp:2,from:9,until:27,weight:5,traits:[`burst`]},{id:`ember`,name:`불씨 슬라임`,model:`slime`,variant:`ember`,color:`#ff8a5c`,radius:18,hp:40,speed:104,damage:11,xp:2,from:11,weight:6,traits:[`hop`,`explode`]},{id:`eye`,name:`눈알 감시자`,model:`eye`,color:`#ff8fc4`,radius:18,hp:56,speed:86,damage:13,xp:3,from:13,weight:2,traits:[`shoot`]},{id:`blood`,name:`흡혈 박쥐`,model:`bat`,variant:`blood`,color:`#ff6b82`,radius:15,hp:32,speed:168,damage:10,xp:2,from:15,weight:4,traits:[`swoop`]},{id:`toxic`,name:`독버섯`,model:`mushroom`,variant:`toxic`,color:`#b48cff`,radius:19,hp:90,speed:70,damage:14,xp:4,from:17,weight:4,traits:[`poison`]},{id:`obsidian`,name:`흑요석 골렘`,model:`golem`,variant:`obsidian`,color:`#c77dff`,radius:34,hp:200,speed:58,damage:22,xp:10,from:19,weight:1,traits:[`sturdy`,`slam`]},{id:`frost`,name:`서리 거미`,model:`spider`,variant:`frost`,color:`#9ad8ff`,radius:17,hp:70,speed:176,damage:14,xp:4,from:22,weight:4,traits:[`burst`,`chill`]},{id:`bloodEye`,name:`핏빛 감시자`,model:`eye`,variant:`blood`,color:`#ff5d5d`,radius:20,hp:150,speed:96,damage:18,xp:6,from:25,weight:1.5,traits:[`shoot3`]}],E5=[{id:`slimeKing`,name:`슬라임 킹`,model:`slime`,variant:`royal`,scale:2.8,color:`#6fe0f0`,radius:46,hp:1e3,speed:62,damage:18,xp:0,from:1,weight:0,boss:{abilities:[{type:`leap`,windup:.8,radius:125,damage:24,cooldown:3.4,summon:{id:`slime`,count:4}}]}},{id:`batLord`,name:`박쥐 군주`,model:`bat`,variant:`lord`,scale:2.7,color:`#ff4d6d`,radius:38,hp:1e3,speed:112,damage:16,xp:0,from:1,weight:0,boss:{abilities:[{type:`dash`,windup:.7,radius:55,damage:22,cooldown:3,summon:{id:`bat`,count:4}}]}},{id:`mushroomElder`,name:`버섯 장로`,model:`mushroom`,variant:`elder`,scale:2.5,color:`#b48cff`,radius:46,hp:1e3,speed:58,damage:20,xp:0,from:1,weight:0,boss:{abilities:[{type:`pools`,windup:.9,radius:105,damage:0,cooldown:2.6,count:3,pool:`poison`,summon:{id:`mushroom`,count:3}},{type:`slam`,windup:1.3,radius:180,damage:28,cooldown:3.4}]}},{id:`golemTitan`,name:`골렘 타이탄`,model:`golem`,variant:`titan`,scale:1.9,color:`#ff8a5c`,radius:60,hp:1e3,speed:52,damage:26,xp:0,from:1,weight:0,boss:{abilities:[{type:`slam`,windup:1.5,radius:220,damage:30,cooldown:4.5}]}},{id:`spiderQueen`,name:`거미 여왕`,model:`spider`,variant:`queen`,scale:2.7,color:`#ff5d9a`,radius:44,hp:1e3,speed:124,damage:20,xp:0,from:1,weight:0,boss:{abilities:[{type:`dash`,windup:.6,radius:50,damage:24,cooldown:2.4},{type:`pools`,windup:.7,radius:120,damage:0,cooldown:2.8,count:3,pool:`slow`,summon:{id:`spider`,count:5}}]}},{id:`overseer`,name:`심연의 주시자`,model:`eye`,variant:`overseer`,scale:2.6,color:`#ffb04d`,radius:42,hp:1e3,speed:74,damage:22,xp:0,from:1,weight:0,boss:{abilities:[{type:`volley`,windup:.9,radius:0,damage:16,cooldown:2.6,count:14},{type:`rain`,windup:.6,radius:95,damage:26,cooldown:3.2,count:5}]}},{id:`ghostLord`,name:`망령 군주`,model:`ghost`,variant:`lord`,scale:2.7,color:`#b8a8ff`,radius:42,hp:1e3,speed:92,damage:22,xp:0,from:1,weight:0,boss:{abilities:[{type:`leap`,windup:.6,radius:135,damage:26,cooldown:2.6},{type:`volley`,windup:.8,radius:0,damage:16,cooldown:3,count:10,summon:{id:`ghost`,count:4}}]}}],e7=[1100,5600,26e3,1e5,44e4,175e4,65e5,23e6],t7=52,n7=28,r7=.06,i7=.1,a7={interval:e=>Math.max(.3,.8-(e-1)*.02)/(1+Math.max(0,e-n7)*.03),batch:e=>Math.min(3,1+Math.floor((e-1)/9))+ +(e>=36)+ +(e>=46),maxShooters:4,maxShots:7,maxPools:5,hpScale:e=>1+(e-1)*.05+(e-1)**2*.004+Math.max(0,e-n7)**2.5*r7+Math.max(0,e-t7)**3*.03,speedScale:e=>1+Math.min(.6,Math.max(0,e-n7)*.02),damageScale:e=>1+(e-1)*.03+Math.max(0,e-n7)*i7+Math.max(0,e-t7)*.2,maxAlive:380,overtime:900,distance:780,bossFirst:10,bossEvery:10,bossHp:e=>(e<e7.length?e7[e]:e7[e7.length-1]*3.4**(e-e7.length+1))/1e3,bossGems:14},o7=e=>T5.find(t=>t.id===e)??T5[0];function s7(e,t=()=>!0){let n=T5.filter(n=>e>=n.from&&e<=(n.until??1/0)&&t(n)),r=Math.random()*n.reduce((e,t)=>e+t.weight,0);for(let e of n)if((r-=e.weight)<=0)return e;return n[0]}var c7=Math.PI*2,l7=new eg(.84,.92,48),u7=new eg(.6,.63,40),d7=new cp(1,32),f7=new ig(.34,.035,8,28),p7={ember:new rg(.05,6,5),shard:new Th(.08,0).scale(.6,1.5,.6),star:new Th(.075,0),petal:new rg(.08,7,5).scale(1,.18,.6),spark:new Th(.06,0).scale(.35,2.2,.35),smoke:new rg(.13,7,5),halo:new rg(.04,6,5),leaf:new rg(.09,7,5).scale(.6,.16,1)},m7={ember:`rise`,smoke:`rise`,halo:`rise`,petal:`fall`,leaf:`fall`,shard:`orbit`,star:`orbit`,spark:`orbit`};function h7(e){let t=new hs,n=(e,n,r,i,a)=>{let o=new G(e,a8(n,r,{opacity:i}));return o.rotation.x=-Math.PI/2,o.position.y=a,t.add(o),o};n(d7,e.color,.8,.1,.03);let r=n(l7,e.color,1.2,.5,.04),i=n(u7,e.accent,1.1,.35,.045),a=null;e.shape===`halo`&&(a=new G(f7,a8(e.accent,1.4,{opacity:.85,blending:1})),a.rotation.x=Math.PI/2,a.position.y=2.35,t.add(a));let o=m7[e.shape],s=e.shape===`smoke`?6:9,c=Array.from({length:s},(n,r)=>{let i=new G(p7[e.shape],a8(r%3?e.color:e.accent,e.shape===`smoke`?.8:1.5,{opacity:0}));return t.add(i),{mesh:i,phase:r/s,radius:.7+r%3*.14,speed:.7+r%4*.12,spin:Math.random()*c7}}),l=Math.random()*10;return{group:t,update(t){l+=t,r.rotation.z=l*.5,i.rotation.z=-l*.8,a&&(a.position.y=2.35+Math.sin(l*2)*.04);for(let t of c){let n=(l*.28*t.speed+t.phase)%1,r=t.phase*c7+l*(o===`orbit`?1.3:.6)*t.speed,i=o===`rise`?.15+n*2.1:o===`fall`?2.2-n*2.05:.7+Math.sin(l*1.6+t.phase*c7)*.35+t.phase%.34*1.2,a=t.radius*(o===`rise`?1-n*.25:1);t.mesh.position.set(Math.cos(r)*a,i,Math.sin(r)*a),t.mesh.rotation.set(t.spin+l*1.4,r,t.spin);let s=o===`orbit`?.75+Math.sin(l*3+t.spin)*.2:Math.sin(n*Math.PI);t.mesh.material.opacity=s*(e.shape===`smoke`?.3:.85),e.shape===`smoke`&&t.mesh.scale.setScalar(.7+n*.9)}}}}function g7(e,t){if(!t)return e;let n=h7(t);e.root.add(n.group);let r=e.update.bind(e);return e.update=(e,t)=>{r(e,t),n.update(e)},e}function _7(e){let t=new Map,n=new Map,r=e.clone();return v7(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function v7(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)v7(e.children[r],t.children[r],n)}var y7=class extends C_{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new E7(e)}),this.register(function(e){return new e9(e)}),this.register(function(e){return new t9(e)}),this.register(function(e){return new u9(e)}),this.register(function(e){return new d9(e)}),this.register(function(e){return new f9(e)}),this.register(function(e){return new r9(e)}),this.register(function(e){return new i9(e)}),this.register(function(e){return new a9(e)}),this.register(function(e){return new o9(e)}),this.register(function(e){return new T7(e)}),this.register(function(e){return new s9(e)}),this.register(function(e){return new n9(e)}),this.register(function(e){return new l9(e)}),this.register(function(e){return new c9(e)}),this.register(function(e){return new C7(e)}),this.register(function(e){return new p9(e,S7.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new p9(e,S7.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new m9(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=w1.extractUrlBase(e);a=w1.resolveURL(t,this.path)}else a=w1.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new E_(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===h9){try{a[S7.KHR_BINARY_GLTF]=new v9(e)}catch(e){r&&r(e);return}i=JSON.parse(a[S7.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new _S(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case S7.KHR_MATERIALS_UNLIT:a[t]=new w7;break;case S7.KHR_DRACO_MESH_COMPRESSION:a[t]=new y9(i,this.dracoLoader);break;case S7.KHR_TEXTURE_TRANSFORM:a[t]=new b9;break;case S7.KHR_MESH_QUANTIZATION:a[t]=new x9;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function b7(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function x7(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var S7={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},C7=class{constructor(e){this.parser=e,this.name=S7.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new W(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],fi);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new C1(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new b1(s),o.distance=c;break;case`spot`:o=new v1(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),lS(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},w7=class{constructor(){this.name=S7.KHR_MATERIALS_UNLIT}getMaterialType(){return uu}extendParams(e,t,n){let r=[];e.color=new W(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],fi),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,di))}return Promise.all(r)}},T7=class{constructor(e){this.parser=e,this.name=S7.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=x7(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},E7=class{constructor(e){this.parser=e,this.name=S7.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return x7(this.parser,e,this.name)===null?null:gg}extendMaterialParams(e,t){let n=x7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new H(e,e)}return Promise.all(r)}},e9=class{constructor(e){this.parser=e,this.name=S7.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return x7(this.parser,e,this.name)===null?null:gg}extendMaterialParams(e,t){let n=x7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},t9=class{constructor(e){this.parser=e,this.name=S7.KHR_MATERIALS_DISPERSION}getMaterialType(e){return x7(this.parser,e,this.name)===null?null:gg}extendMaterialParams(e,t){let n=x7(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},n9=class{constructor(e){this.parser=e,this.name=S7.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return x7(this.parser,e,this.name)===null?null:gg}extendMaterialParams(e,t){let n=x7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},r9=class{constructor(e){this.parser=e,this.name=S7.KHR_MATERIALS_SHEEN}getMaterialType(e){return x7(this.parser,e,this.name)===null?null:gg}extendMaterialParams(e,t){let n=x7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new W(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],fi)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,di)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},i9=class{constructor(e){this.parser=e,this.name=S7.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return x7(this.parser,e,this.name)===null?null:gg}extendMaterialParams(e,t){let n=x7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},a9=class{constructor(e){this.parser=e,this.name=S7.KHR_MATERIALS_VOLUME}getMaterialType(e){return x7(this.parser,e,this.name)===null?null:gg}extendMaterialParams(e,t){let n=x7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new W().setRGB(i[0],i[1],i[2],fi),Promise.all(r)}},o9=class{constructor(e){this.parser=e,this.name=S7.KHR_MATERIALS_IOR}getMaterialType(e){return x7(this.parser,e,this.name)===null?null:gg}extendMaterialParams(e,t){let n=x7(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},s9=class{constructor(e){this.parser=e,this.name=S7.KHR_MATERIALS_SPECULAR}getMaterialType(e){return x7(this.parser,e,this.name)===null?null:gg}extendMaterialParams(e,t){let n=x7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new W().setRGB(i[0],i[1],i[2],fi),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,di)),Promise.all(r)}},c9=class{constructor(e){this.parser=e,this.name=S7.EXT_MATERIALS_BUMP}getMaterialType(e){return x7(this.parser,e,this.name)===null?null:gg}extendMaterialParams(e,t){let n=x7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},l9=class{constructor(e){this.parser=e,this.name=S7.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return x7(this.parser,e,this.name)===null?null:gg}extendMaterialParams(e,t){let n=x7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},u9=class{constructor(e){this.parser=e,this.name=S7.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},d9=class{constructor(e){this.parser=e,this.name=S7.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},f9=class{constructor(e){this.parser=e,this.name=S7.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},p9=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},m9=class{constructor(e){this.name=S7.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==T9.TRIANGLES&&e.mode!==T9.TRIANGLE_STRIP&&e.mode!==T9.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new fo,n=new U,a=new ha,s=new U(1,1,1),c=new Ed(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new vd(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new xl,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new vd(t.array,t.itemSize,t.normalized))}ms.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},h9=`glTF`,g9=12,_9={JSON:0x4e4f534a,BIN:5130562},v9=class{constructor(e){this.name=S7.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,g9),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==h9)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-g9,i=new DataView(e,g9),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===_9.JSON){let r=new Uint8Array(e,g9+a,t);this.content=n.decode(r)}else if(r===_9.BIN){let n=g9+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},y9=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=S7.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=rS[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=rS[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=E9[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,fi,n)})})}},b9=class{constructor(){this.name=S7.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},x9=class{constructor(){this.name=S7.KHR_MESH_QUANTIZATION}},S9=class extends Eg{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},C9=new ha,w9=class extends S9{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return C9.fromArray(i).normalize().toArray(i),i}},T9={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},E9={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},eS={9728:_t,9729:bt,9984:vt,9985:xt,9986:yt,9987:St},tS={33071:ht,33648:gt,10497:mt},nS={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},rS={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},iS={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},aS={CUBICSPLINE:void 0,LINEAR:ri,STEP:ni},oS={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function sS(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new hg({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function cS(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function lS(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function uS(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function dS(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function fS(e){let t,n=e.extensions&&e.extensions[S7.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+pS(n.attributes):e.indices+`:`+pS(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+pS(e.targets[n]);return t}function pS(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function mS(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function hS(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var gS=new fo,_S=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new b7,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new n1(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new E1(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new E_(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return cS(i,a,r),lS(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[S7.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(w1.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=nS[r.type],t=E9[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new il(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=nS[r.type],o=E9[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Sl(f,u/s),t.cache.add(n,c)),p=new Tl(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new il(f,a,d);if(r.sparse!==void 0){let t=nS.SCALAR,n=E9[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new il(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=eS[n.magFilter]||1006,t.minFilter=eS[n.minFilter]||1008,t.wrapS=tS[n.wrapS]||1e3,t.wrapT=tS[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new ao(e);t.needsUpdate=!0,n(t)}),t.load(w1.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),lS(e,a),e.userData.mimeType=a.mimeType||hS(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[S7.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[S7.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[S7.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new xf,iu.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new sf,iu.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return hg}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[S7.KHR_MATERIALS_UNLIT]){let e=r[S7.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new W(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],fi),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,di)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||oS.OPAQUE;if(l===oS.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===oS.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==uu&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new H(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==uu&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==uu){let e=i.emissiveFactor;o.emissive=new W().setRGB(e[0],e[1],e[2],fi)}return i.emissiveTexture!==void 0&&a!==uu&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,di)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),lS(n,i),t.associations.set(n,{materials:e}),i.extensions&&cS(r,n,i),n})}createUniqueName(e){let t=h0.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[S7.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return yS(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=fS(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[S7.KHR_DRACO_MESH_COMPRESSION]?i(o):yS(new xl,o,t),o.mode===T9.TRIANGLE_STRIP?e=e.then(e=>e8(e,1)):o.mode===T9.TRIANGLE_FAN&&(e=e.then(e=>e8(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?sS(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===T9.TRIANGLES||u.mode===T9.TRIANGLE_STRIP||u.mode===T9.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new fd(l,f):new G(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===T9.LINES)d=new yf(l,f);else if(u.mode===T9.LINE_STRIP)d=new hf(l,f);else if(u.mode===T9.LINE_LOOP)d=new bf(l,f);else if(u.mode===T9.POINTS)d=new Ef(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&dS(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),lS(d,i),u.extensions&&cS(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&cS(r,c[0],i),c[0];let l=new hs;i.extensions&&cS(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new g1(ma.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new x1(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),lS(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new fo;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new _d(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new __(i,void 0,l);return lS(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,gS)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new U().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new pd:t.length>1?new hs:t.length===1?t[0]:new ms)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),lS(o,i),i.extensions&&cS(n,o,i),i.matrix!==void 0){let e=new fo;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new hs;n.name&&(i.name=r.createUniqueName(n.name)),lS(i,n),n.extensions&&cS(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(_7(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof iu||e instanceof ao)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(iS[i.path]===iS.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),iS[i.path]){case iS.weights:c=f_;break;case iS.rotation:c=m_;break;case iS.translation:case iS.scale:c=g_;break;default:c=n.itemSize===1?f_:g_}let u=r.interpolation===void 0?ri:aS[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+iS[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=mS(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof m_?w9:S9)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function vS(e,t,n){let r=t.attributes,i=new fc;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new U(t[0],t[1],t[2]),new U(a[0],a[1],a[2])),e.normalized){let t=mS(E9[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new U,t=new U;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=mS(E9[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new dl;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function yS(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=rS[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Sa.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Sa.workingColorSpace}" not supported.`),lS(e,t),vS(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:uS(e,t.targets,n)})}var bS=512,xS={phi:.9,yMin:-.34,yMax:.3},SS=118,CS=252,wS=60,TS=74;function ES(e,t){let n=new W(e);return t<0?n.multiplyScalar(1+t):n.lerp(new W(`#ffffff`),t),`#${n.getHexString()}`}function eC(e,t,n,r){let i=CS;e.save(),e.beginPath(),e.ellipse(t,i,wS,TS,0,0,Math.PI*2),e.clip();let a=e.createLinearGradient(0,178,0,326);a.addColorStop(0,`#c9cfe6`),a.addColorStop(.3,`#ffffff`),e.fillStyle=a,e.fillRect(t-wS,178,120,148);let o=t-n*4,s=e.createLinearGradient(0,198,0,318);s.addColorStop(0,ES(r.iris,-.6)),s.addColorStop(.45,r.iris),s.addColorStop(1,ES(r.iris,.5)),e.fillStyle=s,e.beginPath(),e.ellipse(o,258,46,60,0,0,Math.PI*2),e.fill(),e.lineWidth=5,e.strokeStyle=ES(r.iris,-.7),e.stroke(),e.fillStyle=`#1a1226`,e.beginPath(),e.ellipse(o,254,18,27,0,0,Math.PI*2),e.fill(),e.fillStyle=`rgba(255, 255, 255, 0.35)`,e.beginPath(),e.ellipse(o,296,26,12,0,0,Math.PI*2),e.fill(),e.fillStyle=`#ffffff`,e.beginPath(),e.ellipse(o-18,230,15,18,-.4,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(o+22,278,8,9,0,0,Math.PI*2),e.fill(),e.restore(),e.strokeStyle=`#2a1a3a`,e.lineCap=`round`,e.lineWidth=13,e.beginPath(),e.moveTo(t-n*64,i-TS*.42),e.quadraticCurveTo(t-n*6,164,t+n*68,i-TS*.5),e.stroke(),e.lineWidth=8,e.beginPath(),e.moveTo(t+n*66,i-TS*.5),e.lineTo(t+n*78,i-TS*.74),e.stroke(),e.lineWidth=4,e.strokeStyle=`rgba(42, 26, 58, 0.45)`,e.beginPath(),e.ellipse(t,i,wS,TS,0,Math.PI*.2,Math.PI*.8),e.stroke()}function tC(e,t,n){e.strokeStyle=`#2a1a3a`,e.lineCap=`round`,e.lineWidth=12,e.beginPath(),e.moveTo(t-n*62,268),e.quadraticCurveTo(t,296,t+n*66,264),e.stroke()}function nC(e,t){return gb(bS,bS,n=>{let r=bS/2;for(let i of[-1,1]){let a=r+i*SS;if(t?tC(n,a,i):eC(n,a,i,e),n.strokeStyle=ES(e.brow,-.25),n.lineCap=`round`,n.lineWidth=12,n.beginPath(),n.moveTo(a-i*48,142),n.quadraticCurveTo(a+i*4,124,a+i*58,140),n.stroke(),!e.masked){let e=r+i*186,t=n.createRadialGradient(e,340,0,e,340,44);t.addColorStop(0,`rgba(255, 120, 140, 0.55)`),t.addColorStop(1,`rgba(255, 120, 140, 0)`),n.fillStyle=t,n.fillRect(e-46,294,92,92)}}e.masked||(n.strokeStyle=`rgba(150, 80, 60, 0.5)`,n.lineCap=`round`,n.lineWidth=6,n.beginPath(),n.moveTo(251,344),n.quadraticCurveTo(r,350,262,343),n.stroke(),n.strokeStyle=`#8a3b3b`,n.lineWidth=7,n.beginPath(),n.moveTo(232,374),n.quadraticCurveTo(r,396,280,374),n.stroke())})}var rC=new Map;function iC(e){let t=`${e.iris}|${e.brow}|${e.masked}`,n=rC.get(t);if(!n){let r=t=>{let n=new np(nC(e,t));return n.colorSpace=di,n.anisotropy=4,n};n={open:r(!1),closed:r(!0)},rC.set(t,n)}return n}var aC=e=>{let t=new lm;return e?(t.moveTo(0,.1),t.quadraticCurveTo(.4,.75,1,.6),t.quadraticCurveTo(.8,.4,.78,.12),t.quadraticCurveTo(.6,.3,.5,0),t.quadraticCurveTo(.34,.2,.22,-.12),t.quadraticCurveTo(.1,.02,0,-.14)):(t.moveTo(0,.12),t.quadraticCurveTo(.3,.85,.95,.7),t.quadraticCurveTo(.9,.42,.72,.34),t.quadraticCurveTo(.74,.12,.5,.08),t.quadraticCurveTo(.48,-.14,.26,-.12),t.quadraticCurveTo(.16,-.28,0,-.2)),t.closePath(),new tg(t,6)},oC=(e,t=36)=>new wh(e.map(([e,t])=>new H(e,t)),t),sC=new uu({color:`#3d2c44`,side:1});function cC(e,t=.011){e.updateMatrixWorld(!0);let n=[];e.traverse(e=>{let t=e;t.isMesh&&!t.userData.noOutline&&t.material.isMeshToonMaterial&&n.push(t)});let r=new U,i=new U,a=new U;for(let e of n){let n=e.geometry;n.boundingBox||n.computeBoundingBox(),n.boundingBox.getSize(r),n.boundingBox.getCenter(i),e.getWorldScale(a);let o=[r.x*Math.abs(a.x),r.y*Math.abs(a.y),r.z*Math.abs(a.z)].map(e=>e/2);if(Math.min(...o)<.004||Math.max(...o)<.075)continue;let s=o.map(e=>Math.min(1.3,1+t/Math.max(.03,e))),c=new G(n,sC);c.scale.set(s[0],s[1],s[2]),c.position.set(i.x*(1-s[0]),i.y*(1-s[1]),i.z*(1-s[2])),e.add(c)}}var lC=[[.001,-.41],[.13,-.395],[.25,-.34],[.35,-.24],[.405,-.12],[.42,0],[.38,.18],[.29,.305],[.16,.39],[.001,.42]];function uC(e){for(let t=1;t<lC.length;t++){let[n,r]=lC[t-1],[i,a]=lC[t];if(e<=a)return n+(i-n)*(e-r)/(a-r)}return 0}var dC=(()=>{let e=[];for(let t=0;t<=14;t++){let n=xS.yMin+(xS.yMax-xS.yMin)*t/14;e.push(new H(uC(n)+.004,n))}return new wh(e,22,-xS.phi,xS.phi*2)})(),fC=(()=>{let e=new ig(.326,.013,5,30,2.4);return e.rotateZ(Math.PI/2-1.2),e.rotateX(Math.PI/2),e})(),pC=.78,mC=.95,X={sphere:new rg(1,28,20),capsuleLeg:new sp(.11,.26,6,16),capsuleArm:new sp(.085,.28,6,16),head:oC(lC,40),torso:oC([[.4,-.32],[.36,-.2],[.27,-.05],[.29,.1],[.34,.21],[.29,.28],[.12,.32],[.001,.32]],32),skirt:new lp(.39,.52,.5,32,1,!0),belt:new lp(.335,.35,.09,32),hem:new ig(.39,.035,8,32),box:new op(1,1,1),cyl:new lp(1,1,1,24),cone:new up(1,1,28),cone4:new up(1,1,4),crystal:new Th(1,0),hairCap:new rg(.46,36,22,0,Math.PI*2,0,1.72),helmet:new rg(.475,32,16,0,Math.PI*2,0,1.4),hood:new rg(.5,32,18,0,Math.PI*2,0,2.05),mask:new rg(.447,32,10,0,Math.PI*2,1.72,.85),band:new ig(.435,.055,10,36),thinBand:new ig(.455,.03,8,36),halo:new ig(.3,.04,10,40),mouth:new ig(.05,.013,5,10,Math.PI),bow:new ig(.42,.03,6,18,Math.PI),arc:new ig(.2,.035,6,16,Math.PI*1.3),ring:new ig(.2,.025,6,20),halfDisc:new lp(1,1,1,14,1,!1,0,Math.PI),angelWing:aC(!1),dragonWing:aC(!0)};function hC(e){let t=new hs,n=d8(t,0,0,0),r=m8(e.skin),i=m8(e.outfit),a=m8(e.outfitDark),o=m8(e.trim),s=m8(`#2a1a3a`),c=m8(e.headColor),l=m8(e.headDark),u=e.extras??[],d=Math.PI/2,f=[-1,1].map(n=>{let r=d8(t,n*.17,.56,0);return Y(r,X.capsuleLeg,m8(e.pants),{pos:[0,-.22,0]}),Y(r,X.sphere,m8(e.boots),{pos:[0,-.47,.05],scale:[.16,.115,.22]}),Y(r,X.cyl,o,{pos:[0,-.36,0],scale:[.135,.05,.135]}),Y(r,X.sphere,s,{pos:[0,-.545,.05],scale:[.165,.035,.225]}),r}),p=null,m=null,h=null;if(e.cape){p=d8(n,0,1.14,-.25),m=new Eh(pC,mC,6,9),h=m.attributes.position.array.slice();let t=Y(p,m,m8(e.cape,!0),{pos:[0,-.475,0]});t.userData.noOutline=!0,Y(p,X.hem,m8(e.cape),{pos:[0,0,.24],rot:[d+.12,0,0],scale:[.98,.78,3.4]})}let g=[],_=u.includes(`angelWings`)?`angel`:u.includes(`dragonWings`)?`dragon`:null;if(_)for(let t of[-1,1]){let r=d8(n,t*.1,1.05,-.28),i=m8(_===`angel`?`#ffffff`:e.headDark,!0),a=Y(r,_===`angel`?X.angelWing:X.dragonWing,i,{scale:[t*1.05,1.05,1]});a.castShadow=!0,g.push(r)}if(u.includes(`quiver`)){let e=d8(n,.12,.98,-.3);e.rotation.z=-.45,Y(e,X.cyl,m8(`#8a5230`),{scale:[.1,.5,.1]});for(let t of[-.04,.03,0])Y(e,X.cone,m8(`#e0314f`),{pos:[t,.33,t],scale:[.035,.14,.035]})}let v=null;u.includes(`scarf`)&&(Y(n,X.hem,o,{pos:[0,1.2,0],rot:[d,0,0],scale:[.7,.7,2.2]}),v=d8(n,.16,1.2,-.22),Y(v,X.box,o,{pos:[0,-.02,-.26],scale:[.16,.035,.52]}));let y=e.body??`tunic`;if(Y(n,X.torso,i,{pos:[0,.84,0]}),y===`robe`?(Y(n,X.skirt,m8(e.outfit,!0),{pos:[0,.3,0]}),Y(n,X.hem,o,{pos:[0,.06,0],rot:[d,0,0],scale:1.33})):Y(n,X.hem,o,{pos:[0,.54,0],rot:[d,0,0]}),Y(n,X.belt,o,{pos:[0,.79,0],scale:[.84,1,.84]}),Y(n,X.box,m8(`#fff6d6`),{pos:[0,.79,.29],scale:[.1,.12,.03]}),Y(n,X.cyl,r,{pos:[0,1.19,0],scale:[.1,.16,.1]}),Y(n,X.hem,o,{pos:[0,1.15,0],rot:[d,0,0],scale:[.36,.36,1.1]}),y!==`armor`&&(Y(n,X.sphere,o,{pos:[0,1.04,.325],scale:.03}),Y(n,X.sphere,o,{pos:[0,.93,.292],scale:.03}),Y(n,X.box,a,{pos:[.24,.72,.24],rot:[0,.7,0],scale:[.13,.14,.07]}),Y(n,X.box,o,{pos:[.245,.77,.245],rot:[0,.7,0],scale:[.14,.04,.08]})),y===`armor`&&(Y(n,X.cyl,c,{pos:[0,.98,0],scale:[.33,.3,.3]}),Y(n,X.sphere,o,{pos:[0,1,.29],scale:[.09,.11,.04]})),u.includes(`shoulders`))for(let e of[-1,1])Y(n,X.sphere,c,{pos:[e*.37,1.13,0],scale:[.19,.13,.19]}),Y(n,X.sphere,o,{pos:[e*.37,1.19,0],scale:.07});let b=[-1,1].map(e=>{let t=d8(n,e*.33,1.06,0);return t.rotation.z=e*.22,Y(t,X.capsuleArm,a,{pos:[0,-.2,0]}),Y(t,X.sphere,i,{pos:[0,-.03,0],scale:[.125,.115,.125]}),Y(t,X.hem,o,{pos:[0,-.33,0],rot:[Math.PI/2,0,0],scale:.27}),Y(t,X.sphere,r,{pos:[0,-.43,0],scale:[.095,.115,.085]}),Y(t,X.sphere,r,{pos:[0,-.41,.085],scale:.042}),t}),x=d8(n,0,1.52,0);Y(x,X.head,r);let S=e.head===`bandana`,C=m8(e.hair),w=iC({iris:e.eyes??`#7a4a2d`,brow:e.hair,masked:S}),T=function(e){return new _g({map:e,gradientMap:f8,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}(w.open),E=Y(x,dC,T);E.userData.noOutline=!0,E.renderOrder=2;for(let t of[-1,1])e.head===`elf`?Y(x,X.cone,r,{pos:[t*.5,.04,-.02],rot:[0,0,t*-1.15],scale:[.07,.3,.05]}):Y(x,X.sphere,r,{pos:[t*.41,-.02,-.02],scale:[.07,.1,.08]});if(u.includes(`beard`)){Y(x,X.cone,m8(`#f4f4f4`),{pos:[0,-.4,.26],rot:[Math.PI-.25,0,0],scale:[.2,.5,.14]});for(let e of[-1,1])Y(x,X.sphere,m8(`#f4f4f4`),{pos:[e*.13,-.16,.4],scale:[.11,.05,.04]})}let D=e.head===`helmet`||e.head===`hornHelm`||e.head===`kabuto`;if(Y(x,X.hairCap,C,{rot:[-.55,0,0]}),!D){for(let e=-2;e<=2;e++){let t=e*.36;Y(x,X.sphere,C,{pos:[Math.sin(t)*.385,.25-(e%2==0?.03:0),Math.cos(t)*.37],rot:[.25,t,e*.12],scale:[.105,.14,.05]})}if(e.hairStyle!==`long`)for(let e of[-1,1])Y(x,X.sphere,C,{pos:[e*.395,.02,.13],rot:[.1,0,e*.1],scale:[.06,.2,.1]});if([`elf`,`halo`,`crown`,`fox`,`bandana`].includes(e.head)){let t=new W(e.hair).lerp(new W(`#ffffff`),.55),n=d8(x,0,0,0);n.rotation.x=-.3,Y(n,fC,m8(t),{pos:[0,.326,0]}).userData.noOutline=!0}if(e.hairStyle===`short`)for(let[e,t,n,r,i]of[[.1,.46,.02,-.5,-.5],[-.16,.42,-.14,-.9,.5],[.24,.3,-.34,-1.5,-.4],[-.26,.26,-.34,-1.5,.4]])Y(x,X.cone,C,{pos:[e,t,n],rot:[r,0,i],scale:[.09,.24,.09]})}if(e.hairStyle===`long`){Y(x,X.sphere,C,{pos:[0,-.2,-.13],scale:[.46,.58,.4]});for(let e of[-1,1])Y(x,X.sphere,C,{pos:[e*.4,-.2,.08],rot:[0,0,e*.12],scale:[.085,.36,.12]})}let O=null;e.hairStyle===`pony`&&(O=d8(x,0,.08,-.44),Y(O,X.sphere,C,{scale:.13}),Y(O,X.sphere,C,{pos:[0,-.26,-.06],scale:[.1,.28,.1]}));let k=null,A=null,j=(e,t,n,r)=>{for(let i of[-1,1])Y(x,X.cone4,e,{pos:[i*.27,n,r],rot:[0,0,i*-.25],scale:[.14,.3,.09]}),Y(x,X.cone4,t,{pos:[i*.27,n-.02,r+.04],rot:[0,0,i*-.25],scale:[.07,.18,.05]})};switch(e.head){case`wizard`:Y(x,X.cyl,l,{pos:[0,.27,0],scale:[.64,.04,.64]}),Y(x,X.cone,c,{pos:[0,.64,0],scale:[.4,.72,.4]}),Y(x,X.hem,o,{pos:[0,.33,0],rot:[d,0,0],scale:.93}),k=d8(x,0,.94,0),k.rotation.x=-.9,Y(k,X.cone,c,{pos:[0,.13,0],scale:[.1,.34,.1]}),Y(k,X.sphere,i8(`#fff1b8`,1.6),{pos:[0,.31,0],scale:.05});break;case`archHood`:Y(x,X.hood,c,{rot:[-.5,0,0],scale:[1.06,1.1,1.06]}),Y(x,X.thinBand,o,{pos:[0,.24,.02],rot:[d-.25,0,0]}),Y(x,X.crystal,i8(`#7fe9ff`,1.8),{pos:[0,.3,.44],scale:[.06,.09,.04]}),k=d8(x,0,.5,-.3),k.rotation.x=-1,Y(k,X.cone,c,{pos:[0,.16,0],scale:[.2,.42,.2]});break;case`catHood`:Y(x,X.hood,c,{rot:[-.55,0,0]}),j(c,m8(`#ffb0c4`),.48,0);break;case`helmet`:{let e=d8(x,0,0,0);e.rotation.x=-.2,Y(e,X.helmet,c),Y(e,X.band,l,{pos:[0,.085,0],rot:[d,0,0],scale:[1.085,1.085,.55]}),Y(x,X.cone4,c,{pos:[0,.07,.468],rot:[Math.PI+.1,Math.PI/4,0],scale:[.075,.3,.04]});for(let e of[-1,1]){Y(x,X.sphere,c,{pos:[e*.415,-.1,.1],rot:[0,e*.25,0],scale:[.05,.2,.13]});for(let t of[.24,.62])Y(x,X.sphere,C,{pos:[Math.sin(t)*e*.405,.165,Math.cos(t)*.395],rot:[.2,t*e,e*.25],scale:[.1,.085,.045]});Y(x,X.cone,C,{pos:[e*.44,-.26,-.02],rot:[0,0,e*2.25],scale:[.07,.2,.06]}),Y(x,X.cone,C,{pos:[e*.36,-.33,-.12],rot:[.3,0,e*2.5],scale:[.065,.18,.06]})}Y(e,X.sphere,c,{pos:[0,.48,0],scale:[.05,.035,.05]}),k=d8(e,0,.5,0),Y(k,X.sphere,o,{pos:[0,.16,-.01],rot:[-.15,0,0],scale:[.055,.19,.1]}),Y(k,X.sphere,o,{pos:[0,.12,-.08],rot:[-.6,0,0],scale:[.045,.15,.08]}),Y(k,X.sphere,o,{pos:[0,.11,.05],rot:[.4,0,0],scale:[.04,.12,.07]});break}case`hornHelm`:Y(x,X.helmet,c,{rot:[-.32,0,0]});for(let e of[-1,1])Y(x,X.box,c,{pos:[e*.36,-.12,.22],scale:[.08,.3,.22]}),Y(x,X.cone,m8(`#fff6d6`),{pos:[e*.44,.36,0],rot:[0,0,e*-.75],scale:[.09,.42,.09]});Y(x,X.box,o,{pos:[0,.2,.42],scale:[.5,.06,.05]});break;case`crown`:Y(x,X.cyl,m8(`#ffd34d`),{pos:[0,.4,-.02],scale:[.3,.12,.3]});for(let e=0;e<6;e++){let t=e/6*Math.PI*2;Y(x,X.cone,m8(`#ffd34d`),{pos:[Math.cos(t)*.26,.52,Math.sin(t)*.26-.02],scale:[.06,.18,.06]})}Y(x,X.sphere,m8(`#e0314f`),{pos:[0,.41,.28],scale:.05});break;case`hood`:Y(x,X.hood,c,{rot:[-.55,0,0]}),k=d8(x,0,.42,-.24),k.rotation.x=-.7,Y(k,X.cone,c,{pos:[0,.12,0],scale:[.14,.3,.14]});break;case`featherHat`:Y(x,X.cyl,c,{pos:[0,.3,0],rot:[.08,0,.1],scale:[.66,.045,.66]}),Y(x,X.cyl,c,{pos:[0,.44,0],scale:[.36,.26,.36]}),Y(x,X.hem,o,{pos:[0,.35,0],rot:[d,0,0],scale:.94}),(k=d8(x,.3,.42,-.1)).rotation.set(-.5,0,-.5),Y(k,X.sphere,m8(`#ffffff`),{pos:[0,.24,0],scale:[.06,.3,.1]});break;case`elf`:Y(x,X.thinBand,m8(`#ffd34d`),{pos:[0,.2,.03],rot:[d-.25,0,0]}),Y(x,X.crystal,i8(`#8fffd0`,1.6),{pos:[0,.3,.43],scale:[.05,.08,.04]});for(let e of[-1,1])Y(x,X.sphere,m8(`#58b660`),{pos:[e*.3,.3,.3],rot:[0,0,e*.6],scale:[.11,.05,.03]});break;case`bandana`:Y(x,X.mask,l),Y(x,X.band,c,{pos:[0,.2,0],rot:[d,0,0]}),k=d8(x,.12,.18,-.44);for(let e of[-.07,.07])Y(k,X.box,c,{pos:[e,-.15,-.05],rot:[.35,0,e*3],scale:[.07,.3,.02]});break;case`kabuto`:Y(x,X.helmet,c,{rot:[-.32,0,0]}),Y(x,X.cyl,l,{pos:[0,.08,-.06],rot:[.22,0,0],scale:[.6,.05,.6]}),Y(x,X.arc,m8(`#ffd34d`),{pos:[0,.48,.3],rot:[0,0,Math.PI*.85+d],scale:[1.5,1.5,1]}),Y(x,X.sphere,o,{pos:[0,.3,.42],scale:.06});break;case`fox`:{j(m8(`#ffffff`),m8(`#e0314f`),.5,.02),Y(x,X.band,c,{pos:[0,.2,0],rot:[d,0,0]});let e=d8(x,.33,.24,.2);e.rotation.set(-.2,.7,-.3),Y(e,X.sphere,m8(`#ffffff`),{scale:[.17,.2,.06]}),Y(e,X.cone4,m8(`#ffffff`),{pos:[0,-.1,.05],rot:[d,0,0],scale:[.06,.12,.05]});for(let t of[-1,1])Y(e,X.box,m8(`#e0314f`),{pos:[t*.07,.05,.06],rot:[0,0,t*.5],scale:[.08,.02,.01]});break}case`veil`:Y(x,X.hood,c,{rot:[-.55,0,0]}),Y(x,X.thinBand,o,{pos:[0,.2,.03],rot:[d-.25,0,0]}),Y(x,X.sphere,i8(`#7fe9ff`,1.8),{pos:[0,.31,.43],scale:.045});break;case`halo`:A=Y(x,X.halo,i8(`#fff1b8`,1.7),{pos:[0,.68,0],rot:[d,0,0]});break;case`mitre`:Y(x,X.cone4,c,{pos:[0,.66,-.02],rot:[0,Math.PI/4,0],scale:[.4,.72,.4]}),Y(x,X.hem,o,{pos:[0,.34,-.02],rot:[d,0,0],scale:.98}),Y(x,X.box,o,{pos:[0,.62,.2],scale:[.05,.28,.03]}),Y(x,X.box,o,{pos:[0,.66,.2],scale:[.16,.05,.03]})}let ee=b[1],M=e.itemStyle??0,te=e.item===`bow`?-1.25:-.75;ee.rotation.x=te;let N=d8(ee,0,-.42,0);N.rotation.set(-te,0,-ee.rotation.z);let ne=m8(e.itemWood??`#9a6a3c`),re=m8(e.itemMetal??`#e6eefb`),ie=e.itemGlow?i8(e.itemGlow,1.05):re,ae=(t,n=2)=>i8(e.itemGlow??t,n),oe=()=>{let e=d8(b[0],-.06,-.3,.12);Y(e,X.cyl,c,{rot:[d,0,0],scale:[.3,.06,.34]}),Y(e,X.sphere,o,{pos:[0,0,.04],scale:[.11,.13,.05]})};if(e.item===`staff`)Y(N,X.cyl,ne,{pos:[0,.3,0],scale:[.035,1.5,.035]}),M===0?(Y(N,X.sphere,ae(`#5cf0ff`),{pos:[0,1.13,0],scale:.13}),Y(N,X.hem,o,{pos:[0,1,0],rot:[d,0,0],scale:.2})):M===1?(Y(N,X.arc,o,{pos:[0,1.18,0],rot:[0,0,-Math.PI*.15+Math.PI],scale:1.1}),A=Y(N,X.sphere,ae(`#5cf0ff`),{pos:[0,1.18,0],scale:.1})):(A=Y(N,X.crystal,ae(`#5cf0ff`),{pos:[0,1.25,0],scale:[.12,.2,.12]}),Y(N,X.ring,o,{pos:[0,1.03,0],rot:[d,0,0]}),Y(N,X.ring,o,{pos:[0,1.25,0],rot:[d,0,0],scale:1.25}));else if(e.item===`mace`)Y(N,X.cyl,ne,{pos:[0,.25,0],scale:[.035,1.25,.035]}),M===0?(Y(N,X.sphere,ae(`#ffd76a`),{pos:[0,.95,0],scale:.12}),Y(N,X.band,o,{pos:[0,.95,0],scale:.42})):M===1?(Y(N,X.box,ae(`#ffd76a`,1.4),{pos:[0,1,0],scale:[.07,.42,.07]}),Y(N,X.box,ae(`#ffd76a`,1.4),{pos:[0,1.04,0],scale:[.3,.07,.07]})):(Y(N,X.box,ne,{pos:[.12,.86,0],scale:[.28,.035,.035]}),A=d8(N,.24,.84,0),Y(A,X.cyl,o,{pos:[0,-.06,0],scale:[.008,.12,.008]}),Y(A,X.box,ae(`#ffd76a`),{pos:[0,-.22,0],scale:[.14,.18,.14]}),Y(A,X.cone4,o,{pos:[0,-.09,0],rot:[0,Math.PI/4,0],scale:[.13,.08,.13]}));else if(e.item===`sword`){if(M===0)Y(N,X.box,ie,{pos:[0,.46,0],scale:[.1,.72,.035]}),Y(N,X.cone4,ie,{pos:[0,.89,0],rot:[0,Math.PI/4,0],scale:[.071,.16,.025]}),Y(N,X.box,o,{pos:[0,.08,0],scale:[.32,.06,.08]}),Y(N,X.cyl,ne,{pos:[0,-.04,0],scale:[.035,.18,.035]}),oe();else if(M===1)Y(N,X.box,ie,{pos:[0,.62,0],scale:[.2,1.02,.045]}),Y(N,X.cone4,ie,{pos:[0,1.25,0],rot:[0,Math.PI/4,0],scale:[.142,.24,.032]}),Y(N,X.box,re,{pos:[0,.62,.025],scale:[.04,.9,.02]}),Y(N,X.box,o,{pos:[0,.09,0],scale:[.42,.08,.1]}),Y(N,X.cyl,ne,{pos:[0,-.08,0],scale:[.04,.26,.04]});else{Y(N,X.cyl,ne,{pos:[0,.36,0],scale:[.04,1.15,.04]});for(let e of[-1,1])Y(N,X.box,ie,{pos:[e*.17,.8,0],scale:[.26,.3,.04]}),Y(N,X.box,ie,{pos:[e*.3,.8,0],scale:[.08,.46,.035]});Y(N,X.cone,o,{pos:[0,1,0],scale:[.06,.16,.06]}),oe()}}else if(e.item===`bow`){if(M===2)Y(N,X.box,ne,{pos:[0,0,.18],scale:[.09,.09,.7]}),Y(N,X.bow,ie,{pos:[0,.02,.44],rot:[d,0,0],scale:.8}),Y(N,X.cyl,m8(`#f4fbff`),{pos:[0,.02,.44],rot:[0,0,d],scale:[.008,.66,.008]}),Y(N,X.cone,ae(`#ffd76a`,1.4),{pos:[0,.07,.62],rot:[d,0,0],scale:[.04,.2,.04]});else if(Y(N,X.bow,ne,{rot:[0,d,-d],scale:M===1?1.15:1}),Y(N,X.cyl,e.itemGlow?ae(`#ffffff`,1.3):m8(`#f4fbff`),{scale:[.008,M===1?.96:.84,.008]}),M===1)for(let e of[-1,1])Y(N,X.sphere,ae(`#8fffd0`,1.4),{pos:[0,e*.5,.02],rot:[e*.6,0,0],scale:[.03,.16,.09]}),Y(N,X.sphere,o,{pos:[0,e*.3,.3],scale:.05})}else if(M===0)Y(N,X.cone4,ie,{pos:[0,.2,0],scale:[.07,.36,.025]}),Y(N,X.hem,s,{pos:[0,-.05,0],scale:.12});else if(M===1)Y(N,X.box,ie,{pos:[0,.56,0],rot:[.04,0,0],scale:[.05,.98,.022]}),Y(N,X.cyl,o,{pos:[0,.06,0],scale:[.09,.03,.09]}),Y(N,X.cyl,s,{pos:[0,-.08,0],scale:[.032,.26,.032]});else for(let e of[N,d8(b[0],0,-.42,0)])for(let t of[-.06,0,.06])Y(e,X.cone4,ie,{pos:[t,e===N?.16:-.16,.04],rot:[e===N?0:Math.PI,0,0],scale:[.03,.3,.02]});t.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),cC(t);let se=Math.random()*10,P=0,F=0,ce=A?A.position.y:0,le=1.5+Math.random()*2.5,ue=Math.random()*10;return{root:t,attack(){F=1},update(e,t){P+=(+!!t-P)*Math.min(1,e*12),se+=e*(2.6+P*9);let r=Math.sin(se),i=Math.cos(se);f[0].rotation.x=r*.95*P,f[1].rotation.x=-r*.95*P,b[0].rotation.x=-r*.85*P+r*.05*(1-P),ee.rotation.x=te+r*.22*P,F=Math.max(0,F-e/.26);let a=1-F,o=F>0?Math.sin(Math.min(1,a*1.5)*Math.PI):0;ee.rotation.x-=o*1.5,n.rotation.y=F>0?Math.sin(a*Math.PI)*-.4:0,N.scale.setScalar(1+o*.18),n.position.y=Math.abs(i)*.08*P+r*.014*(1-P),n.rotation.x=.13*P,n.rotation.z=r*.04*P,x.rotation.z=r*.03*(1-P),x.rotation.x=-.1*P,ue+=e,x.rotation.y=Math.sin(ue*.9)*.14*(1-P),(le-=e)<-.11&&(le=2+Math.random()*3.5);let s=le<0?w.closed:w.open;if(T.map!==s&&(T.map=s),p&&(p.rotation.x=-(.08+P*.5+i*.1*P+r*.02)),m&&h){let e=m.attributes.position.array;for(let t=0;t<e.length;t+=3){let n=h[t]/(pC/2),r=.5-h[t+1]/mC;e[t]=h[t]*(1+.32*r),e[t+2]=n*n*.17*(1-.35*r)+Math.sin(ue*2.2+r*3.6+n*1.4)*.04*r*(1+P*1.4)}m.attributes.position.needsUpdate=!0,m.computeVertexNormals()}v&&(v.rotation.x=.5-P*.5+i*.12),O&&(O.rotation.x=-(P*.6+i*.2*P)),k&&(k.rotation.z=r*.12),A&&(A.position.y=ce+Math.sin(se*.8)*.03,A.parent!==x&&(A.rotation.y+=e*1.5)),g.forEach((e,t)=>{e.rotation.y=(t===0?-1:1)*(.5+Math.sin(se*.9)*.18+P*.25)})}}}var gC={mage:[``,`archmage`,`summoner`],knight:[``,`dragon`,`prince`,`barbarian`],ranger:[``,`hunter`,`elf`],ninja:[``,`samurai`,`fox`],cleric:[``,`angel`,`sage`]},_C={knight:[{main:`longsword`,off:`shield`},{main:`greatsword`},{main:`spear`,off:`shield`}],ranger:[{main:``,off:`bow`},{main:`bowgun`,off:`bowgun`},{main:`crossbow`}],ninja:[{main:`kunai`,off:`kunai`},{main:`shuriken`,off:`shuriken`},{main:`claw`,off:`claw`}],cleric:[{main:`scepter`},{main:`cross`},{main:`lantern`}],mage:[{main:`woodstaff`},{main:`archstaff`},{main:`gemstaff`}]},vC={shuriken:[0,.13,0]},yC=.75,bC=new U(0,1,0),xC=2,SC=1.75,CC={none:0,primary:1,secondary:2,cape:3,blade:4},wC={"knight:0":{eaf3ff:CC.primary,"93a7c9":CC.secondary,"204cc4":CC.cape},"knight:1":{"29395a":CC.primary,"63799a":CC.secondary,154190:CC.cape},"knight:2":{db2340:CC.primary,fff3db:CC.secondary,"315ad0":CC.cape},"knight:3":{924320:CC.primary,667584:CC.secondary,"23588a":CC.cape}},TC=[`skin`,`ffcea9`],EC=[`cadcf3`,`748cac`,`bccde1`],ew=(e,t,n)=>{let r=e.toLowerCase();return n===`weapon`?r===`blade`||r===`glow`||/blade|tip/.test(t)&&EC.includes(r)?CC.blade:CC.none:r===`primary`?CC.primary:r===`secondary`?CC.secondary:r===`cape`?CC.cape:n[r]??CC.none},tw={head:`head`,torso:`torso`,cape:`cape`,arml:`armL`,armr:`armR`,legl:`legL`,legr:`legR`,wingl:`cape`,wingr:`cape`,tail:`cape`},nw=[`hair`,`face`,`locks`,`helmet`,`smile`,`plume`];function rw(e,t){return e===`boots`?t?`legL`:`legR`:e===`arms`?t?`armL`:`armR`:e===`shield`?`armL`:e===`sword`?`armR`:e===`tunic`?`torso`:nw.includes(e)?`head`:null}var iw=new Map,aw=new Map;function ow(e,t){let n=e.geometry.clone().applyMatrix4(e.matrixWorld);n.index&&(n=n.toNonIndexed()),n.attributes.normal||n.computeVertexNormals();for(let e of Object.keys(n.attributes))e!==`position`&&e!==`normal`&&n.deleteAttribute(e);let r=Array.isArray(e.material)?e.material[0]:e.material,i=r.color??new W(`#ffffff`),a=ew(r.name??``,`${e.parent?.name??``} ${e.name}`.toLowerCase(),t),o=n.attributes.position.count,s=new Float32Array(o*3),c=new Float32Array(o).fill(a);for(let e=0;e<o;e++)s.set([i.r,i.g,i.b],e*3);return n.setAttribute(`color`,new il(s,3)),n.setAttribute(`slot`,new il(c,1)),{g:n,skin:TC.includes((r.name??``).toLowerCase())}}var sw=e=>{e.updateMatrixWorld(!0);let t=[];return e.traverse(e=>{e.isMesh&&t.push(e)}),t};function cw(e,t){let n={},r={L:[],R:[]},i=new fc,a=new U,o=!1;for(let s of sw(e)){let e=e=>(e??``).toLowerCase().replace(/[^a-z]/g,``),c=e(s.name),l=tw[c]||rw(c,!0)?c:e(s.parent?.name),{g:u,skin:d}=ow(s,t),f=i.setFromBufferAttribute(u.attributes.position).getCenter(a).x<0,p=tw[l]??rw(l,f);p&&((l===`sword`||l===`shield`)&&(o=!0),(n[p]??=[]).push(u),d&&(p===`armL`||p===`armR`)&&r[p===`armL`?`L`:`R`].push(u.attributes.position))}if(!n.torso||!n.armL||!n.armR)return null;let s={},c={},l=new fc;for(let e of Object.keys(n)){let t=Tb(n[e],!1);t&&(s[e]=t,l.union(c[e]=new fc().setFromBufferAttribute(t.attributes.position)))}let u=l.getSize(new U),d=l.getCenter(new U),f=e=>e&&!e.isEmpty()?e.getCenter(new U):new U(d.x,u.y*.5,0),p=c.torso.max.y,m={torso:new U(d.x,l.min.y,d.z),head:new U(d.x,c.head?.min.y??p,d.z),cape:new U(d.x,c.cape?.max.y??p,c.cape?.max.z??0),legL:new U(f(c.legL).x,c.legL?.max.y??l.min.y,0),legR:new U(f(c.legR).x,c.legR?.max.y??l.min.y,0),armL:new U(c.armL.max.x-u.x*.06,c.armL.max.y-u.y*.03,0),armR:new U(c.armR.min.x+u.x*.06,c.armR.max.y-u.y*.03,0)},h=.17*(u.y/SC>3?u.y/SC:1),g=(e,t)=>{let n=new fc,i=new U;for(let a of r[e])for(let e=0;e<a.count;e++)i.fromBufferAttribute(a,e).z>t.max.z-h&&n.expandByPoint(i);return f(n.isEmpty()?t:n)},_={L:g(`L`,c.armL),R:g(`R`,c.armR)};for(let e of Object.keys(s))s[e].translate(-m[e].x,-m[e].y,-m[e].z);return{geo:s,pivot:m,grip:_,height:u.y||1,offset:new U(-d.x,-l.min.y,-d.z),ownGear:o}}function lw(t,n){let r=e.find(e=>e.id===t)?.look,i=(e,t)=>e&&e!==t?new W(e):null,a=[];return a[CC.primary]=i(n.outfit,r?.outfit),a[CC.secondary]=i(n.headColor,r?.headColor),a[CC.cape]=i(n.cape,r?.cape)??a[CC.secondary]?.clone().multiplyScalar(.8)??null,a[CC.blade]=n.itemGlow?new W(n.itemGlow):null,a}var uw=new Map;function dw(e,t,n){let r=t.attributes.slot.array,i=n.map((e,t)=>e&&r.includes(t)?`${t}${e.getHexString()}`:``).join(``);if(!i)return t;let a=`${e}|${i}`,o=uw.get(a);if(!o){let e=t.attributes.color.array.slice();for(let t=0;t<r.length;t++){let i=n[r[t]];i&&(e[t*3]=i.r,e[t*3+1]=i.g,e[t*3+2]=i.b)}(o=new xl).setAttribute(`position`,t.attributes.position),o.setAttribute(`normal`,t.attributes.normal),o.setAttribute(`color`,new il(e,3)),uw.set(a,o)}return o}function fw(e,t,n,r){let i=lw(e,r),a=xC/SC,o=new hs,s=new hs;s.scale.setScalar(a),s.position.copy(n.offset).multiplyScalar(a),o.add(s);let c=new hs;s.add(c);let l=e=>{let t=new G(e,h8);return t.castShadow=!0,t},u={};for(let r of Object.keys(n.pivot)){let a=u[r]=new hs;a.position.copy(n.pivot[r]),(r===`legL`||r===`legR`?s:c).add(a);let o=n.geo[r];o&&a.add(l(dw(`${e}:${t}:${r}`,o,i)))}let d=_C[e]?.[r.itemStyle??0]??_C[e]?.[0],f=(e,t)=>{let r=e&&!n.ownGear?aw.get(e):void 0;if(!r)return null;let a=t===`L`?`armL`:`armR`,o=new hs;return o.position.copy(n.grip[t]).sub(n.pivot[a]),o.add(l(dw(`weapon:${e}`,r,i))),u[a].add(o),o},p=f(d?.main,`R`);f(d?.off,`L`);let m=!!(p&&d?.twoHand);if(p&&m){u.armR.rotation.y=-.75,u.armL.rotation.y=yC;let e=n.grip.R.clone().sub(n.pivot.armR).applyAxisAngle(bC,-.75),t=n.grip.L.clone().sub(n.pivot.armL).applyAxisAngle(bC,yC).add(n.pivot.armL).sub(n.pivot.armR);p.position.copy(e.add(t).multiplyScalar(.5).applyAxisAngle(bC,yC)),p.rotation.y=yC,p.children[0].rotation.z=d?.tilt??0}let h=1/a,g=Math.random()*10,_=Math.random()*10,v=0,y=0;return{root:o,attack(){y=1},update(e,t){v+=(+!!t-v)*Math.min(1,e*12),g+=e*(2.6+v*9),_+=e;let n=Math.sin(g),r=Math.cos(g);u.legL.rotation.x=n*.8*v,u.legR.rotation.x=-n*.8*v,u.armL.rotation.x=-n*.45*v+n*.03*(1-v),y=Math.max(0,y-e/.26);let i=1-y,a=y>0?Math.sin(Math.min(1,i*1.5)*Math.PI):0;u.armR.rotation.x=n*.3*v-a*1.1,p&&p.scale.setScalar(1+a*.12),m&&(u.armL.rotation.x=u.armR.rotation.x),c.rotation.y=y>0?Math.sin(i*Math.PI)*-.4:0,c.position.y=(Math.abs(r)*.07*v+n*.012*(1-v))*h,c.rotation.x=.12*v,c.rotation.z=n*.04*v,u.head.rotation.z=n*.03*(1-v),u.head.rotation.y=Math.sin(_*.9)*.12*(1-v),u.head.rotation.x=-.08*v,u.cape.rotation.x=-(.04+v*.45+r*.1*v+Math.sin(_*2)*.03)}}}function pw(e,t,n=0){let r=iw.get(`${e}:${n}`);return r?fw(e,n,r,t):hC(t)}var mw=[{id:`magnet`,name:`자석`,message:`자석 — 맵의 경험치를 모두 흡수!`,color:`#ff5d73`,weight:4},{id:`potion`,name:`회복 물약`,message:`회복 물약 — 체력 40% 회복!`,color:`#6dff8f`,weight:3},{id:`bomb`,name:`폭탄`,message:`폭탄 — 화면의 적을 쓸어버린다!`,color:`#ffb04d`,weight:3},{id:`freeze`,name:`얼음 결정`,message:`얼음 결정 — 5초간 적이 얼어붙는다!`,color:`#8fe3ff`,weight:2},{id:`chest`,name:`보물 상자`,message:`보물 상자 — 즉시 레벨 업!`,color:`#ffd34d`,weight:1}],hw={chance:.012,bigChance:.1,pity:50,minGap:8,maxOnGround:4,pickupRadius:40,freezeSeconds:5,healRatio:.4,bombRadius:800};function gw(){let e=Math.random()*mw.reduce((e,t)=>e+t.weight,0);for(let t of mw)if((e-=t.weight)<=0)return t;return mw[0]}var _w={sphere:new rg(1,16,12),box:new op(1,1,1),cyl:new lp(1,1,1,12),halfTorus:new ig(.3,.11,8,16,Math.PI),crystal:new Th(1,0)};function vw(e){let t=new hs;if(e===`magnet`){Y(t,_w.halfTorus,r8(`#e0314f`),{pos:[0,.1,0]});for(let e of[-1,1])Y(t,_w.box,r8(`#e0314f`),{pos:[e*.3,-.03,0],scale:[.22,.26,.22]}),Y(t,_w.box,r8(`#f4fbff`),{pos:[e*.3,-.25,0],scale:[.22,.2,.22]})}else if(e===`bomb`)Y(t,_w.sphere,r8(`#2b2f48`),{scale:.36}),Y(t,_w.sphere,r8(`#5d6680`),{pos:[-.12,.14,.26],scale:.07}),Y(t,_w.cyl,r8(`#8a5230`),{pos:[0,.4,0],scale:[.07,.14,.07]}),Y(t,_w.sphere,i8(`#ffb04d`,1.3),{pos:[0,.52,0],scale:.08});else if(e===`potion`)Y(t,_w.sphere,r8(`#ff5d73`),{pos:[0,-.08,0],scale:.32}),Y(t,_w.sphere,r8(`#ffc2cc`),{pos:[-.11,.04,.24],scale:.07}),Y(t,_w.cyl,r8(`#dff6ff`),{pos:[0,.26,0],scale:[.12,.2,.12]}),Y(t,_w.cyl,r8(`#b9743f`),{pos:[0,.4,0],scale:[.14,.1,.14]});else if(e===`freeze`){for(let e of[[0,0,0],[0,0,Math.PI/2],[Math.PI/2,0,0]])Y(t,_w.crystal,r8(`#8fe3ff`),{rot:e,scale:[.14,.46,.14]});Y(t,_w.crystal,r8(`#f4fbff`),{scale:.2})}else Y(t,_w.box,r8(`#b9743f`),{pos:[0,-.1,0],scale:[.66,.36,.46]}),Y(t,_w.box,r8(`#8a5230`),{pos:[0,.14,0],scale:[.7,.16,.5]}),Y(t,_w.box,r8(`#ffd34d`),{pos:[0,-.02,0],scale:[.72,.07,.52]}),Y(t,_w.box,r8(`#ffd34d`),{pos:[0,0,.24],scale:[.14,.2,.06]});return t.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),t}var Z=1/32,yw=16,bw=.5,xw=200,Sw=700,Cw=340,ww=.14,Tw=.2,Ew=.42,eT=.72,tT=980,nT=new W(`#3fd0ff`).multiplyScalar(1.05),rT=new W(`#ffcf3d`).multiplyScalar(1.05),Q={sphere:new rg(1,16,12),cone:new up(1,1,12),cyl:new lp(1,1,1,10),ring:new eg(.94,1,64),disc:new cp(1,40),gem:new Th(1,0),cone4:new up(1,1,4),rock:new fp(1,0),plane:new Eh(1,1),slashFull:new eg(.5,1,48),slashEdge:new eg(.93,1,28,1,-S/2,S),star:(()=>{let e=new lm;for(let t=0;t<8;t++){let n=t/8*hb,r=t%2==0?.7:.16;t===0?e.moveTo(Math.cos(n)*r,Math.sin(n)*r):e.lineTo(Math.cos(n)*r,Math.sin(n)*r)}return e.closePath(),new tg(e)})(),tube:new lp(1,1,1,20,1,!0),slash:new eg(.55,1,28,1,-S/2,S),shuriken:(()=>{let e=new lm;for(let t=0;t<8;t++){let n=t/8*hb,r=t%2==0?.55:.18;t===0?e.moveTo(Math.cos(n)*r,Math.sin(n)*r):e.lineTo(Math.cos(n)*r,Math.sin(n)*r)}return e.closePath(),new bh(e,{depth:.07,bevelEnabled:!1}).translate(0,0,-.035).rotateX(-Math.PI/2)})(),shield:new lp(.48,.42,.09,6).rotateX(Math.PI/2).scale(1,1.2,1),boomerang:(()=>{let e=new lm;return e.moveTo(-.62,-.3),e.quadraticCurveTo(0,.5,.62,-.3),e.lineTo(.42,-.42),e.quadraticCurveTo(0,.12,-.42,-.42),e.closePath(),new bh(e,{depth:.09,bevelEnabled:!1}).translate(0,0,-.045).rotateX(-Math.PI/2)})()},iT=null;function aT(){return iT||=new np(gb(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(.35,`rgba(255,255,255,0.5)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,128,128)}))}function oT(){let e=new hs;return Y(e,Q.cyl,r8(`#b9743f`),{rot:[Math.PI/2,0,0],scale:[.03,.9,.03]}),Y(e,Q.cone,r8(`#f4fbff`),{pos:[0,0,.55],rot:[Math.PI/2,0,0],scale:[.09,.26,.09]}),Y(e,Q.cone,r8(`#e0314f`),{pos:[0,0,-.42],rot:[Math.PI/2,0,0],scale:[.1,.22,.03]}),e}function sT(){let e=new G(Q.cyl,r8(`#e6eefb`));return e.geometry=Q.shield,Y(e,Q.sphere,r8(`#e0314f`),{pos:[0,0,.06],scale:[.16,.2,.07]}),e}var cT=null;function lT(){return cT||=new np(gb(512,512,e=>{e.strokeStyle=`#ffffff`,e.shadowColor=`#ffffff`,e.shadowBlur=14;for(let[t,n]of[[244,7],[214,3],[120,3]])e.lineWidth=n,e.beginPath(),e.arc(256,256,t,0,hb),e.stroke();e.lineWidth=3;for(let t=0;t<2;t++){e.beginPath();for(let n=0;n<3;n++){let r=n/3*hb+hb/6*t-Math.PI/2,i=256+Math.cos(r)*214,a=256+Math.sin(r)*214;n===0?e.moveTo(i,a):e.lineTo(i,a)}e.closePath(),e.stroke()}e.fillStyle=`#ffffff`;for(let t=0;t<12;t++){let n=t/12*hb;e.beginPath(),e.arc(256+Math.cos(n)*229,256+Math.sin(n)*229,t%2?4:7,0,hb),e.fill()}let t=e.createRadialGradient(256,256,0,256,256,244);t.addColorStop(0,`rgba(255,255,255,0.22)`),t.addColorStop(1,`rgba(255,255,255,0.05)`),e.shadowBlur=0,e.fillStyle=t,e.beginPath(),e.arc(256,256,244,0,hb),e.fill()}))}var uT=class{constructor(e,t,n,r={look:n.look},i=[],a={}){this.stage=e,this.ui=t,this.group=new hs,this.particles=new w5,this.heroId=``,this.px=0,this.py=0,this.facing=0,this.aim={x:0,y:1},this.enemies=[],this.pools=new Map,this.boss=null,this.bossCount=0,this.nextBossLevel=a7.bossFirst,this.revives=0,this.rerolls=0,this.goldRaw=0,this.pending=[],this.hazards=[],this.enemyShots=[],this.slowUntil=0,this.zones=[],this.fields=[],this.barrier=0,this.barrierMesh=null,this.counterReady=0,this.skill=c.mage[0],this.projectiles=[],this.gems=[],this.effects=[],this.props=new Map,this.propCell=``,this.orbits=new Map,this.auras=new Map,this.dying=[],this.items=[],this.lastDrop=0,this.freezeUntil=0,this.clock=0,this.lastStop=-1,this.stopLeft=0,this.dummy=new ms,this.level=1,this.xp=0,this.kills=0,this.elapsed=0,this.paused=!1,this.dead=!1,this.timers={},this.spawnTimer=0,this.dustTimer=0,this.invulnUntil=0,this.skill=r.skill??c[n.id][0],this.fx=this.skill.color,this.heroId=n.id,this.stats={...x},n.apply(this.stats),this.perm=de(i,this.stats,a,n.id),this.revives=this.perm.revives,this.rerolls=this.perm.rerolls,this.levels={[n.weapon]:1},this.weapons=k(n.id,this.perm.ultimate).map(e=>this.boosted(e)),this.perm.startLv2&&(this.levels[n.weapon]=2),this.perm.headStart&&(this.xp=ee(1)),this.hero=g7(pw(n.id,r.look,r.design??0),r.aura??null),this.group.add(this.hero.root,this.particles.points),this.gemMesh=new Ed(Q.gem,new uu({toneMapped:!1}),Sw),this.gemMesh.frustumCulled=!1,this.haloMesh=new Ed(Q.disc.clone().rotateX(-Math.PI/2),new uu({map:aT(),toneMapped:!1,transparent:!0,opacity:.28,depthWrite:!1,blending:2}),Sw),this.haloMesh.frustumCulled=!1,this.group.add(this.haloMesh),this.shadowMesh=new Ed(Q.disc.clone().rotateX(-Math.PI/2),new uu({color:398351,transparent:!0,opacity:.32,depthWrite:!1}),Cw),this.shadowMesh.frustumCulled=!1,this.group.add(this.gemMesh,this.shadowMesh),e.scene.add(this.group),e.setView([0,16,18]),e.setFocus(0,0,!0),this.particles.setViewportHeight(window.innerHeight),this.updateProps(),this.ui.loadout(this.levels),this.syncVisuals(0,!1)}dispose(){this.stage.scene.remove(this.group);for(let e of this.effects)this.group.remove(e.obj)}update(e,t){if(this.dead||this.paused){this.particles.update(e),this.updateEffects(e);return}if(e=Math.min(e,.05),this.clock+=e,this.stopLeft>0){this.stopLeft-=e,this.particles.update(e*.25),this.updateEffects(e*.25);return}this.elapsed+=e;let n=Math.hypot(t.x,t.y),r=n>0;if(r){this.aim={x:t.x/n,y:t.y/n};let r=this.stats.speed*(this.elapsed<this.slowUntil?.6:1);this.px+=this.aim.x*r*e,this.py+=this.aim.y*r*e;let i=Math.atan2(this.aim.x,this.aim.y)-this.facing;i=Math.atan2(Math.sin(i),Math.cos(i)),this.facing+=i*Math.min(1,e*14),this.dustTimer-=e,this.dustTimer<=0&&(this.dustTimer=.11,this.particles.burst(this.px*Z,.1,this.py*Z,1,`#9fc7a0`,{speed:.6,up:.8,life:.4,size:.3,gravity:0}))}if(this.stats.regen>0&&(this.stats.hp=Math.min(this.stats.maxHp,this.stats.hp+this.stats.regen*e)),this.updateSpawns(e),this.updateEnemies(e),this.updateWeapons(e),this.updateFields(e),this.updateProjectiles(e),this.pending.length){let e=this.pending.filter(e=>e.at<=this.elapsed);this.pending=this.pending.filter(e=>e.at>this.elapsed);for(let t of e)t.fn()}this.updateHazards(e),this.updateDying(e),this.updateGems(e),this.updateItems(e),this.updateProps(),this.particles.update(e),this.updateEffects(e),this.syncVisuals(e,r),this.tryLevelUp()}syncVisuals(e,t){let n=this.hero.root;n.position.set(this.px*Z,0,this.py*Z),n.rotation.y=this.facing,this.hero.update(e,t),n.visible=!this.dead&&!(this.elapsed<this.invulnUntil&&Math.floor(this.elapsed*18)%2==0),this.stage.setFocus(this.px*Z,this.py*Z);let r=this.dummy,i=Math.min(this.gems.length,Sw);for(let e=0;e<i;e++){let t=this.gems[e],n=t.xp>=5,i=Math.min(1,t.age/.12),a=(n?.38:.27)*i,o=t.age<.45?+Math.sin(t.age/.45*Math.PI):0,s=Math.sin(this.elapsed*5+t.phase);r.position.set(t.x*Z,.5+o+s*.07,t.y*Z),r.rotation.set(0,this.elapsed*3+t.phase,0),r.scale.set(a,a*1.45,a),r.updateMatrix(),this.gemMesh.setMatrixAt(e,r.matrix),this.gemMesh.setColorAt(e,n?rT:nT);let c=a*3.2;r.position.set(t.x*Z,.05,t.y*Z),r.rotation.set(0,0,0),r.scale.set(c,1,c),r.updateMatrix(),this.haloMesh.setMatrixAt(e,r.matrix),this.haloMesh.setColorAt(e,n?rT:nT)}for(let e of[this.gemMesh,this.haloMesh])e.count=i,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0);let a=0;r.rotation.set(0,0,0);for(let e of this.enemies){if(a>=Cw)break;let t=e.def.radius*Z*1.05;r.position.set(e.x*Z,.03,e.y*Z),r.scale.set(t,1,t),r.updateMatrix(),this.shadowMesh.setMatrixAt(a++,r.matrix)}this.shadowMesh.count=a,this.shadowMesh.instanceMatrix.needsUpdate=!0,this.ui.hud({xpRatio:Math.min(1,this.xp/ee(this.level)),level:this.level,time:this.elapsed,kills:this.kills}),this.ui.boss(this.boss?{name:this.boss.def.name,ratio:Math.max(0,this.boss.hp/this.boss.maxHp)}:null);let o=this.stage.project(this.px*Z,-.25,this.py*Z);this.ui.hpBar(o.x,o.y,Math.max(0,this.stats.hp/this.stats.maxHp))}updateProps(){let e=Math.floor(this.px/xw),t=Math.floor(this.py/xw),n=`${e},${t}`;if(n===this.propCell)return;this.propCell=n;let r=new Set;for(let n=e-5;n<=e+5;n++)for(let e=t-5;e<=t+5;e++){if(Sb(n,e)>.55||Math.abs(n)<1&&Math.abs(e)<1)continue;let t=`${n},${e}`;if(r.add(t),this.props.has(t))continue;let i=m5(),a=h5(i[Math.floor(Sb(n,e,1)*i.length)]);a.position.set((n+.15+Sb(n,e,2)*.7)*xw*Z,0,(e+.15+Sb(n,e,3)*.7)*xw*Z),a.rotation.y=Sb(n,e,4)*hb,a.scale.setScalar(.85+Sb(n,e,5)*.4),this.group.add(a),this.props.set(t,a)}for(let[e,t]of this.props)r.has(e)||(this.group.remove(t),this.props.delete(e))}get threat(){return Math.max(this.level,this.elapsed>a7.overtime?30+(this.elapsed-a7.overtime)/10:0)}updateSpawns(e){if(this.level>=this.nextBossLevel&&(this.nextBossLevel+=a7.bossEvery,this.spawnBoss()),this.spawnTimer-=e,this.spawnTimer>0)return;this.spawnTimer=a7.interval(this.threat);let t=a7.batch(this.threat),n=e=>!!e.traits?.some(e=>e===`shoot`||e===`shoot3`),r=this.enemies.filter(e=>n(e.def)).length,i=this.enemies.some(e=>e.boss&&e.def.id===`overseer`);for(let e=0;e<t;e++){let e=s7(this.level,e=>!i&&r<a7.maxShooters||!n(e));n(e)&&r++,this.spawnEnemy(e)}}spawnBoss(){let e=E5[this.bossCount%E5.length],t=this.spawnEnemy(e,this.ringPoint(620),a7.bossHp(this.bossCount));this.bossCount++,t&&(this.boss=t,this.ui.toast(`보스 등장 — ${e.name}!`,`#ff5d73`),L.sfx(`boss`),L.music(`boss`),this.stage.addShake(.25))}ringPoint(e){let t=Math.random()*hb;return{x:this.px+Math.cos(t)*e,y:this.py+Math.sin(t)*e}}spawnEnemy(e,t,n=a7.hpScale(this.threat)){if(!e.boss&&this.enemies.length>=a7.maxAlive)return null;let{x:r,y:i}=t??this.ringPoint(a7.distance),a=`${e.model}:${e.variant??`base`}:${e.boss?`boss`:``}`,o=this.pools.get(a);o||this.pools.set(a,o=[]);let s=o.pop()??bx(e.model,e.variant,!!e.boss),c=e.scale??1;s.root.visible=!0,s.root.scale.setScalar(c),s.setFlash(!1),s.setFrozen(!1),this.group.add(s.root);let l=e.hp*n,u={def:e,model:s,x:r,y:i,hp:l,maxHp:l,t:Math.random()*10,scale:c,poolKey:a,jumpY:0,tt:Math.random()*3,seed:Math.random()<.5?-1:1,orbitHitAt:-1,flashUntil:0,alive:!0,kx:0,ky:0,hitT:0,frozen:!1,boss:e.boss?{ability:0,cooldown:2.5,phase:`chase`,t:0,tx:0,ty:0,sx:0,sy:0,dx:0,dy:1}:void 0};return this.enemies.push(u),u}boosted(e){let t=e.spec;if(!t)return e;let n=1+(this.perm.weaponDmg[e.id]??0),r=1-(this.perm.weaponCd[e.id]??0),i=this.perm.area;if(n===1&&r===1&&i===1)return e;let a=e=>Math.round(e*10)/10,o=e=>a(t.damage(e)*n),s;return s=t.type===`shot`?{...t,damage:o,cooldown:t.cooldown*r,explode:t.explode&&(e=>Math.round(t.explode(e)*i))}:t.type===`slash`?{...t,damage:o,cooldown:t.cooldown*r,range:e=>Math.round(t.range(e)*i)}:t.type===`nova`||t.type===`strike`?{...t,damage:o,cooldown:t.cooldown*r,radius:e=>Math.round(t.radius(e)*i)}:t.type===`aura`?{...t,damage:o,radius:e=>Math.round(t.radius(e)*i)}:t.type===`special`?{...t,damage:o,cooldown:t.cooldown*r,radius:e=>Math.round(t.radius(e)*i)}:{...t,damage:o},{...e,spec:s}}moveEnemy(e,t,n,r,i){let a=t=>e.def.traits?.includes(t)??!1,o=n/i,s=r/i,c=e.def.speed*a7.speedScale(this.threat);e.tt+=t;let l=e=>{let t=Math.cos(e),n=Math.sin(e);[o,s]=[o*t-s*n,o*n+s*t]};if(a(`hop`)&&(c*=.3+Math.max(0,Math.sin(e.t*7))*2),(a(`zigzag`)||a(`swoop`))&&(l(Math.sin(e.tt*4.5)*.75*e.seed),a(`swoop`)&&i<240&&(c*=1.5)),a(`burst`)&&(c*=e.tt%1.2<.8?1.45:.05,i>170&&l(.55*e.seed)),a(`phase`)&&e.tt>4.5&&i>150&&i<520&&(e.tt=0,this.particles.burst(e.x*Z,1,e.y*Z,6,`#dfeaff`,{speed:1.5,up:1.5,life:.4,size:.26,gravity:0}),e.x+=o*100,e.y+=s*100,this.particles.burst(e.x*Z,1,e.y*Z,6,`#dfeaff`,{speed:1.5,up:1.5,life:.4,size:.26,gravity:0})),(a(`shoot`)||a(`shoot3`))&&(i<250?c*=-.5:i<340&&(c=0),e.tt>3.4&&i<480)){e.tt=0;let t=Math.atan2(r,n);for(let n of a(`shoot3`)?[-.3,0,.3]:[0])this.enemyShot(e,t+n)}a(`slam`)&&(e.tt>5&&i<190&&(e.tt=0,this.dangerZone(e.x,e.y,140,1,e.def.damage)),e.tt<.9&&(c=0)),e.rootUntil&&this.elapsed<e.rootUntil&&(c=0),e.x+=o*c*t,e.y+=s*c*t,e.t+=t,i<e.def.radius+yw&&this.hurtPlayer(e)}deathTrait(e){let t=e.def.traits;t&&(t.includes(`spore`)&&this.spawnPool(e.x,e.y,90,2.5,`slow`,`#f0e6a0`),t.includes(`poison`)&&this.spawnPool(e.x,e.y,100,4,`poison`,`#9adf5a`),t.includes(`explode`)&&this.dangerZone(e.x,e.y,64,.9,e.def.damage*.7))}dangerZone(e,t,n,r,i){let a=n*Z,o=e=>new uu({color:this.stage.theme.danger,transparent:!0,opacity:e,depthWrite:!1}),s=new hs;s.position.set(e*Z,.07,t*Z),Y(s,Q.disc,o(.14),{rot:[-Math.PI/2,0,0],scale:a}),Y(s,Q.ring,o(.7),{rot:[-Math.PI/2,0,0],scale:a});let c=Y(s,Q.disc,o(.3),{rot:[-Math.PI/2,0,0],pos:[0,.01,0]});this.addEffect(s,r,e=>{c.scale.setScalar(Math.max(.01,a*e))});let l=i*a7.damageScale(this.threat);this.zones.push({x:e,y:t,radius:n,until:this.elapsed+r}),this.later(r,()=>{this.zones=this.zones.filter(e=>e.until>this.elapsed),this.rockBurst(e,t,a,6),this.particles.burst(e*Z,.4,t*Z,10,this.stage.theme.danger,{speed:a*2.4,up:4,life:.45,size:.26}),(e-this.px)**2+(t-this.py)**2<(n+yw)**2&&this.hitPlayer(l,e,t)})}spawnPool(e,t,n,r,i,a,o=!1){if(!o&&this.hazards.length>=a7.maxPools)return;let s=new G(Q.disc,new uu({color:a,transparent:!0,opacity:.3,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.set(e*Z,.05,t*Z);let c=Y(s,Q.ring,new uu({color:this.stage.theme.danger,transparent:!0,opacity:.75,depthWrite:!1}),{pos:[0,0,.01]});this.addEffect(s,r,e=>{s.scale.setScalar(n*Z*Math.min(1,e*8));let t=Math.min(1,(1-e)*4);s.material.opacity=.3*t,c.material.opacity=.75*t}),this.hazards.push({x:e,y:t,radius:n,until:this.elapsed+r,kind:i,next:0})}enemyShot(e,t,n=e.def.damage*.6,r=!1){if(!r&&this.enemyShots.length>=a7.maxShots)return;let i=new G(Q.sphere,i8(`#fff4f0`,2.4));i.scale.setScalar(.2);let a=this.stage.theme.id===`meadow`?e.def.color:this.stage.theme.danger,o=new G(Q.sphere,a8(a,2.2,{opacity:.75,blending:1,side:1}));o.scale.setScalar(1.5);let s=new G(Q.sphere,a8(a,1.6,{opacity:.3}));s.scale.setScalar(2.4);let c=new G(Q.ring,a8(this.stage.theme.danger,2,{opacity:.8}));c.rotation.x=-Math.PI/2,c.position.y=-4.3,c.scale.setScalar(1.9),i.add(o,s,c),this.group.add(i),this.enemyShots.push({mesh:i,x:e.x,y:e.y,vx:Math.cos(t)*200,vy:Math.sin(t)*200,until:this.elapsed+3,damage:n*a7.damageScale(this.threat)})}updateHazards(e){for(let e of this.hazards)(e.x-this.px)**2+(e.y-this.py)**2>(e.radius+yw*.5)**2||(e.kind===`slow`?this.slowUntil=this.elapsed+.25:this.elapsed>=e.next&&(e.next=this.elapsed+.6,this.hitPlayer(5*a7.damageScale(this.threat),e.x,e.y,!0)));this.hazards.some(e=>e.until<this.elapsed)&&(this.hazards=this.hazards.filter(e=>e.until>=this.elapsed));for(let t of this.enemyShots)t.x+=t.vx*e,t.y+=t.vy*e,t.mesh.position.set(t.x*Z,.9,t.y*Z),t.mesh.scale.setScalar(.2*(1+Math.sin(this.elapsed*16+t.x)*.14)),(t.x-this.px)**2+(t.y-this.py)**2<900&&(this.hitPlayer(t.damage,t.x-t.vx,t.y-t.vy),t.until=0);this.enemyShots.some(e=>e.until<this.elapsed)&&(this.enemyShots=this.enemyShots.filter(e=>(e.until<this.elapsed&&this.group.remove(e.mesh),e.until>=this.elapsed)))}updateBoss(e,t,n,r,i){let a=e.boss,o=e.def.boss.abilities,s=o[a.ability%o.length],c=()=>{i<e.def.radius+yw&&this.hurtPlayer(e)};if(a.phase===`chase`)e.x+=n/i*e.def.speed*t,e.y+=r/i*e.def.speed*t,e.t+=t,c(),a.cooldown-=t,a.cooldown<=0&&i<520&&(a.phase=`windup`,a.t=0,a.sx=e.x,a.sy=e.y,a.tx=s.type===`leap`?this.px:e.x,a.ty=s.type===`leap`?this.py:e.y,a.dx=n/i,a.dy=r/i,s.type===`leap`||s.type===`dash`||s.type===`slam`?this.telegraph(e,s):this.particles.burst(e.x*Z,1.5,e.y*Z,14,this.stage.theme.danger,{speed:2,up:3,life:s.windup,size:.3,gravity:-1}));else if(a.phase===`windup`){if(a.t+=t,e.t+=t*2.5,c(),a.t>=s.windup){if(a.phase=`act`,a.t=0,s.type===`slam`)this.bossImpact(s,e.x,e.y),this.endAbility(e,s);else if(s.type===`volley`){let t=s.count??12,i=Math.atan2(r,n);for(let n=0;n<t;n++)this.enemyShot(e,i+n/t*hb,s.damage,!0);L.sfx(`slam`),this.endAbility(e,s)}else if(s.type===`rain`){let t=s.count??4;this.dangerZone(this.px,this.py,s.radius,.95,s.damage);for(let e=1;e<t;e++){let n=e/(t-1)*hb+Math.random(),r=s.radius*(1.5+Math.random()*.9);this.dangerZone(this.px+Math.cos(n)*r,this.py+Math.sin(n)*r,s.radius,.95+e*.12,s.damage)}this.endAbility(e,s)}else if(s.type===`pools`){let t=s.count??3,n=Math.random()*hb;for(let e=0;e<t;e++){let r=n+e/t*hb;this.spawnPool(this.px+Math.cos(r)*s.radius*1.25,this.py+Math.sin(r)*s.radius*1.25,s.radius,s.pool===`slow`?5:6,s.pool??`poison`,s.pool===`slow`?`#e8e8f0`:`#9adf5a`,!0)}this.endAbility(e,s)}}}else if(a.t+=t,s.type===`leap`){let t=Math.min(1,a.t/Ew);e.x=a.sx+(a.tx-a.sx)*t,e.y=a.sy+(a.ty-a.sy)*t,e.jumpY=Math.sin(t*Math.PI)*4.5,t>=1&&(e.jumpY=0,this.bossImpact(s,e.x,e.y),this.endAbility(e,s))}else e.x+=a.dx*tT*t,e.y+=a.dy*tT*t,e.t+=t*2,this.particles.burst(e.x*Z,1.2,e.y*Z,2,e.def.color,{speed:1.5,up:1,life:.35,size:.4,gravity:0}),(e.x-this.px)**2+(e.y-this.py)**2<(s.radius+yw)**2&&this.hitPlayer(s.damage*a7.damageScale(this.threat),e.x,e.y),a.t>=eT&&this.endAbility(e,s)}endAbility(e,t){let n=e.boss;if(n.phase=`chase`,n.cooldown=t.cooldown,n.ability++,t.summon)for(let n=0;n<t.summon.count;n++){let r=n/t.summon.count*hb+Math.random();this.spawnEnemy(o7(t.summon.id),{x:e.x+Math.cos(r)*90,y:e.y+Math.sin(r)*90})}}telegraph(e,t){let n=e.boss,r=e=>new uu({color:this.stage.theme.danger,transparent:!0,opacity:e,depthWrite:!1}),i=new hs,a,o=t.windup+(t.type===`leap`?Ew:t.type===`dash`?eT*.5:0);if(t.type===`dash`){let e=tT*eT*Z,s=t.radius*2*Z;i.position.set(n.sx*Z,.07,n.sy*Z),i.rotation.y=Math.atan2(n.dx,n.dy),Y(i,Q.plane,r(.16),{pos:[0,0,e/2],rot:[-Math.PI/2,0,0],scale:[s,e,1]}),a=Y(i,Q.plane,r(.34),{rot:[-Math.PI/2,0,0]}),this.addEffect(i,o,n=>{let r=Math.min(1,n*o/t.windup);a.scale.set(s,Math.max(.01,e*r),1),a.position.set(0,.01,e*r/2)})}else{let e=t.radius*Z;i.position.set(n.tx*Z,.07,n.ty*Z),Y(i,Q.disc,r(.16),{rot:[-Math.PI/2,0,0],scale:e}),Y(i,Q.ring,r(.8),{rot:[-Math.PI/2,0,0],scale:e}),a=Y(i,Q.disc,r(.34),{rot:[-Math.PI/2,0,0],pos:[0,.01,0]}),this.addEffect(i,o,n=>{let r=Math.min(1,n*o/t.windup);a.scale.setScalar(Math.max(.01,e*r))})}}bossImpact(e,t,n){L.sfx(`slam`);let r=e.radius*Z,i=new G(Q.ring,a8(this.stage.theme.danger,1));i.rotation.x=-Math.PI/2,i.position.set(t*Z,.12,n*Z),this.addEffect(i,.45,e=>{i.scale.setScalar(Math.max(.01,r*(.3+.9*(1-(1-e)**3)))),i.material.opacity=(1-e)*.9}),this.rockBurst(t,n,r,12),this.particles.burst(t*Z,.4,n*Z,24,this.stage.theme.danger,{speed:r*2.4,up:5,life:.6,size:.34}),this.stage.addShake(.3),this.hitStop(.05),(t-this.px)**2+(n-this.py)**2<(e.radius+yw)**2&&this.hitPlayer(e.damage*a7.damageScale(this.threat),t,n)}rockBurst(e,t,n,r){for(let i=0;i<r;i++){let a=i/r*hb+Math.random()*.4,o=new G(Q.rock,r8(i%2?`#8a7a66`:`#a89a84`)),s=n*(.5+Math.random()*.45),c=.1+Math.random()*.12,l=.8+Math.random()*.9;o.castShadow=!0,this.addEffect(o,.5,n=>{o.position.set(e*Z+Math.cos(a)*s*(.6+.4*n),.1+Math.sin(n*Math.PI)*l,t*Z+Math.sin(a)*s*(.6+.4*n)),o.rotation.set(n*5,n*3,0),o.scale.setScalar(c*(1-n*.5))},!1,!1)}}updateEnemies(e){let t=this.px,n=this.py,r=this.elapsed<this.freezeUntil,i=Math.exp(-12*e);for(let a of this.enemies){let o=t-a.x,s=n-a.y,c=Math.hypot(o,s)||1;if(c>a7.distance*1.8&&!a.boss){let e=this.ringPoint(a7.distance);a.x=e.x,a.y=e.y,o=t-a.x,s=n-a.y,c=Math.hypot(o,s)||1}a.boss?r||this.updateBoss(a,e,o,s,c):r||this.moveEnemy(a,e,o,s,c),a.x+=a.kx*e,a.y+=a.ky*e,a.kx*=i,a.ky*=i,a.hitT=Math.max(0,a.hitT-e),a.frozen!==r&&(a.frozen=r,a.model.setFrozen(r))}let a=new Map;for(let e of this.enemies){let t=Math.floor(e.x/72)*73856093^Math.floor(e.y/72)*19349663,n=a.get(t);n?n.push(e):a.set(t,[e])}for(let e of this.enemies){let t=Math.floor(e.x/72),n=Math.floor(e.y/72);for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++){let o=a.get((t+r)*73856093^(n+i)*19349663);if(o)for(let t of o){if(t===e||t.def.traits?.includes(`phase`)||e.def.traits?.includes(`phase`))continue;let n=e.x-t.x,r=e.y-t.y,i=e.def.radius+t.def.radius,a=n*n+r*r;if(a>=i*i||a===0)continue;let o=Math.sqrt(a),s=(i-o)*.25;e.x+=n/o*s,e.y+=r/o*s,t.x-=n/o*s,t.y-=r/o*s}}}for(let e of this.enemies){let r=e.model.root;r.position.set(e.x*Z,e.jumpY,e.y*Z),r.rotation.y=Math.atan2(t-e.x,n-e.y);let i=e.hitT/ww;r.scale.set(e.scale*(1+i*.25),e.scale*(1-i*.22),e.scale*(1+i*.25)),e.model.animate(e.t),e.flashUntil&&this.elapsed>e.flashUntil&&(e.model.setFlash(!1),e.flashUntil=0)}this.enemies.some(e=>!e.alive)&&(this.enemies=this.enemies.filter(e=>e.alive))}damageEnemy(e,t,n,r=!1){if(!e.alive)return;let i=!r&&Math.random()<this.stats.crit,a=this.stats.hp/this.stats.maxHp,o=this.perm,s=1+(a<=.5?o.lowHpDmg:0)+(a>=.9?o.fullHpDmg:0)+(this.elapsed<120?o.earlyDmg:0)+(this.elapsed>=600?o.lateDmg:0),c=Math.round(t*this.stats.damageMul*s*(i?this.stats.critMul:1)*(e.boss?o.bossDmg:1));if(e.hp-=c,r||L.sfx(`hit`),e.model.setFlash(!0),e.flashUntil=this.elapsed+.07,!r){let t=e.x-(n?.x??this.px),r=e.y-(n?.y??this.py),a=Math.hypot(t,r)||1,o=t/a,s=r/a,l=3400/e.def.radius;!e.boss&&!e.def.traits?.includes(`sturdy`)&&(e.kx+=o*l,e.ky+=s*l),e.hitT=ww;let u=(e.def.model===`golem`?1.6:e.def.model===`slime`?.55:1.15)*e.scale;this.impact(e.x,e.y,u,o,s);let d=(e.def.model===`golem`?3.1:e.def.model===`slime`?1.2:1.8)*e.scale,f=this.stage.project(e.x*Z,d,e.y*Z);this.ui.damage(f.x,f.y,c,i||c>=100)}e.hp<=0&&this.killEnemy(e)}impact(e,t,n,r,i){let a=new G(Q.star,a8(`#fff6d6`,.7));a.position.set(e*Z-r*.25,n,t*Z-i*.25),a.quaternion.copy(this.stage.camera.quaternion),a.rotateZ(Math.random()*hb),this.addEffect(a,.13,e=>{a.scale.setScalar(.25+.5*Math.sin(e*Math.PI*.5)),a.material.opacity=1-e*e}),this.particles.burst(e*Z,n,t*Z,3,this.skill.accent,{speed:3,up:2.5,size:.2,life:.28,dirX:r,dirZ:i}),this.motes(e,t,1,10,n)}hitStop(e){this.clock-this.lastStop<.22||(this.lastStop=this.clock,this.stopLeft=e)}killEnemy(e){e.alive=!1,this.kills++,this.goldRaw+=e.def.boss?fe.perBoss*this.perm.bossGoldMul:fe.perKill*this.perm.killGoldMul*(this.kills>fe.killHard?.25:this.kills>fe.killSoft?.5:1),e.def.boss||L.sfx(`kill`);let t=e.def.radius*Z;if(this.particles.burst(e.x*Z,t,e.y*Z,7+Math.floor(e.def.radius/4),e.def.color,{speed:4.5,up:5,size:.26+t*.15,life:.55}),e.def.boss){this.boss===e&&(this.boss=null);for(let t=0;t<a7.bossGems;t++)this.dropGem(e.x,e.y,5,150);this.spawnItem(mw.find(e=>e.id===`chest`),e.x,e.y),this.ui.toast(`${e.def.name} 처치!`,`#ffd34d`),L.sfx(`bossdie`),L.music(`battle`),this.perm.bossHeal&&(this.stats.hp=Math.min(this.stats.maxHp,this.stats.hp+this.stats.maxHp*this.perm.bossHeal)),this.particles.burst(e.x*Z,1.5,e.y*Z,60,e.def.color,{speed:9,up:9,life:1,size:.45}),this.stage.addShake(.4),this.hitStop(.1)}else this.dropGem(e.x,e.y,e.def.xp),this.tryDropItem(e),this.perm.killHeal&&Math.random()<this.perm.killHeal&&(this.stats.hp=Math.min(this.stats.maxHp,this.stats.hp+1)),this.deathTrait(e),e.def.radius>=30&&(this.hitStop(.05),this.stage.addShake(.14));e.model.setFlash(!0),this.dying.push({e,age:0})}updateDying(e){for(let t of this.dying){t.age+=e;let n=t.e,r=Math.min(1,t.age/Tw);n.x+=n.kx*e,n.y+=n.ky*e;let i=(r<.3?1+r/.3*.4:1.4*(1-(r-.3)/.7))*n.scale,a=n.model.root;a.position.set(n.x*Z,0,n.y*Z),a.scale.set(i*1.1,Math.max(.01,i*(1-r*.5)),i*1.1),r>=1&&(a.visible=!1,n.model.setFlash(!1),n.model.setFrozen(!1),this.group.remove(a),this.pools.get(n.poolKey)?.push(n.model))}this.dying.some(e=>e.age>=Tw)&&(this.dying=this.dying.filter(e=>e.age<Tw))}dropGem(e,t,n,r=16){this.gems.length>=Sw?this.gems[this.gems.length-1].xp+=n:this.gems.push({x:e+(Math.random()-.5)*r,y:t+(Math.random()-.5)*r,xp:n,phase:Math.random()*hb,age:0,pull:!1})}hurtPlayer(e){this.hitPlayer(e.def.damage*a7.damageScale(this.threat),e.x,e.y),e.def.traits?.includes(`chill`)&&(this.slowUntil=this.elapsed+1.5)}hitPlayer(e,t,n,r=!1){if(this.dead||this.elapsed<this.invulnUntil||this.blockWithBarrier())return;if(!r&&this.perm.dodge&&Math.random()<this.perm.dodge){this.invulnUntil=this.elapsed+.4,this.particles.burst(this.px*Z,1,this.py*Z,8,`#dff6ff`,{speed:2.5,up:1.5,size:.24,life:.3,gravity:0});return}r||this.counterStrike(),!r&&this.perm.thorns&&this.blast(this.px,this.py,130,this.perm.thorns,`#c8d0e0`),this.stats.hp-=e*(1-this.stats.armor),this.invulnUntil=this.elapsed+bw+this.perm.invuln,r||(L.sfx(`hurt`),this.stage.addShake(.22),this.hitStop(.06));let i=this.px-t,a=this.py-n,o=Math.hypot(i,a)||1;if(this.particles.burst(this.px*Z,1,this.py*Z,12,`#ff4d6d`,{speed:3.5,up:3,size:.3,dirX:i/o,dirZ:a/o}),!(this.stats.hp>0)){if(this.revives>0){this.revives--,this.stats.hp=this.stats.maxHp*.5,this.invulnUntil=this.elapsed+2.5,this.ui.toast(`불사조의 깃털 — 부활!`,`#ffb04d`),L.sfx(`revive`),this.particles.burst(this.px*Z,1,this.py*Z,50,`#ffb04d`,{speed:7,up:8,life:.9,size:.4});for(let e of this.enemies){let t=e.x-this.px,n=e.y-this.py,r=Math.hypot(t,n)||1;r<320&&!e.boss&&(e.kx+=t/r*1400,e.ky+=n/r*1400)}}else this.gameOver()}}nearest(e,t){let n=e*e;return this.enemies.map(e=>({e,d:(e.x-this.px)**2+(e.y-this.py)**2})).filter(e=>e.d<n).sort((e,t)=>e.d-t.d).slice(0,t).map(e=>e.e)}updateWeapons(e){for(let t of this.weapons){let n=this.levels[t.id]??0,r=t.spec;if(!n||!r)continue;if(r.type===`orbit`){this.updateOrbit(t.id,r,n,e);continue}if(r.type===`aura`&&this.updateAuraVisual(t.id,r,n,e),this.timers[t.id]=(this.timers[t.id]??.4)-e,this.timers[t.id]>0)continue;let i=r.type===`shot`?this.fireShot(r,n):r.type===`slash`?this.fireSlash(r,n):r.type===`nova`?this.fireNova(r,n):r.type===`strike`?this.fireStrike(r,n):r.type===`special`?this.fireSpecial(r,n):this.tickAura(r,n);i&&r.type!==`aura`&&(r.type!==`special`&&this.hero.attack(),L.sfx(r.type===`special`?`nova`:r.type)),i&&(this.timers[t.id]=r.type===`aura`?r.tick:r.cooldown*this.stats.cooldownMul*(n>=6?C:1))}}fireShot(e,t){let n=this.px,r=this.py,i=e.count(t),a=[];if(e.target===`nearest`)for(let t of this.nearest(e.range,i))a.push(Math.atan2(t.y-r,t.x-n));else if(e.target===`fan`){let[t]=this.nearest(e.range,1);if(t){let o=Math.atan2(t.y-r,t.x-n);for(let t=0;t<i;t++)a.push(o+(t-(i-1)/2)*(e.spread??.16))}}else if(e.target===`ring`){if(this.nearest(e.range,1).length){let e=Math.random()*hb;for(let t=0;t<i;t++)a.push(e+t/i*hb)}}else{let t=this.nearest(e.range,6);for(let e=0;e<i&&t.length;e++){let e=t[Math.floor(Math.random()*t.length)];a.push(Math.atan2(e.y-r,e.x-n))}}if(!a.length)return!1;let o=a[Math.floor(a.length/2)];this.particles.burst((n+Math.cos(o)*20)*Z,.95,(r+Math.sin(o)*20)*Z,2,`#dff6ff`,{speed:2,up:1,size:.2,life:.22,dirX:Math.cos(o),dirZ:Math.sin(o)});for(let i of a){let a=new hs,o=`#6fe6ff`;if(e.model===`bolt`)Y(a,Q.sphere,i8(this.fx??`#9af6ff`,1.5),{scale:.2}),Y(a,Q.cone,i8(this.fx??`#3aa8ff`,1.1),{pos:[0,0,-.45],rot:[-Math.PI/2,0,0],scale:[.17,.8,.17]}),Y(a,Q.ring,i8(`#9af6ff`,1.2),{scale:[.34,.12,1]});else if(e.model===`arrow`)o=`#ffe9a0`,a.add(oT()),Y(a,Q.cone,i8(`#fff6d6`,.9),{pos:[0,0,-.9],rot:[-Math.PI/2,0,0],scale:[.035,1.3,.035]});else if(e.model===`fireball`)o=`#ff8a3d`,Y(a,Q.sphere,i8(this.fx??`#ff9a3d`,1.4),{scale:.36}),Y(a,Q.sphere,i8(`#ffe2a8`,1.4),{scale:.2});else if(e.model===`kunai`)o=`#cfd9ea`,Y(a,Q.cone4,r8(`#e6eefb`),{rot:[Math.PI/2,0,0],scale:[.09,.55,.035]}),Y(a,Q.cyl,r8(`#2b2f48`),{pos:[0,0,-.35],rot:[Math.PI/2,0,0],scale:[.03,.2,.03]});else if(e.model===`wave`){o=`#bff3ff`;let e=d8(a,0,0,0);e.rotation.y=-Math.PI/2,Y(e,Q.slash,i8(this.fx??`#bff3ff`,1),{rot:[-Math.PI/2,0,0],scale:1.7}),Y(e,Q.slashEdge,i8(`#ffffff`,1),{rot:[-Math.PI/2,0,0],pos:[0,.01,0],scale:1.7})}else e.model===`bigShuriken`?(o=`#9adfff`,Y(a,Q.shuriken,this.fx?i8(this.fx,1.05):r8(`#e6f4ff`),{scale:2.3}).castShadow=!0):(o=`#8fe0b0`,Y(a,Q.boomerang,r8(`#7fd6a8`),{scale:.9}).castShadow=!0);this.fx&&(o=this.fx),this.shapePiece(a,e.model),a.rotation.y=Math.atan2(Math.cos(i),Math.sin(i)),this.group.add(a),this.projectiles.push({spec:e,mesh:a,x:n,y:r,vx:Math.cos(i)*e.speed,vy:Math.sin(i)*e.speed,damage:e.damage(t),born:this.elapsed,life:e.life,pierce:e.pierce?.(t)??0,hit:new Set,returning:!1,level:t,trail:o})}return!0}updateProjectiles(e){for(let t of this.projectiles){let n=t.spec,r=this.elapsed-t.born;if(n.returns){if(t.mesh.rotation.y+=e*20,t.returning){let e=this.px-t.x,n=this.py-t.y,i=Math.hypot(e,n)||1,a=Math.min(760,220+(r-.5)*1e3);t.vx=e/i*a,t.vy=n/i*a,i<28&&(t.life=0)}else{let n=.08**e;t.vx*=n,t.vy*=n,r>.5&&(t.returning=!0,t.hit.clear())}}if(t.x+=t.vx*e,t.y+=t.vy*e,t.mesh.position.set(t.x*Z,.9,t.y*Z),(n.model===`kunai`||n.model===`bolt`)&&t.mesh.rotateZ(e*18),n.model===`fireball`&&t.mesh.scale.setScalar(1+Math.sin(r*22)*.12),t.trailTimer=(t.trailTimer??0)-e,t.trailTimer<=0&&(t.trailTimer=.06,this.particles.burst(t.x*Z,.9,t.y*Z,1,t.trail,{speed:.3,up:.1,life:.22,size:n.model===`fireball`?.4:.2,gravity:0}),n.model===`fireball`&&this.particles.burst(t.x*Z,.9,t.y*Z,1,this.fx?this.skill.accent:`#ffd34d`,{speed:.8,up:1.5,life:.4,size:.16,gravity:-2}),Math.random()<.45&&this.motes(t.x,t.y,1,6)),r>t.life)t.life=0;else for(let e of this.enemies)if(e.alive&&!t.hit.has(e)&&!((e.x-t.x)**2+(e.y-t.y)**2>(e.def.radius+n.radius)**2)){if(t.hit.add(e),n.explode){this.explode(t.x,t.y,n.explode(t.level),t.damage,this.tint(`#ff9a4d`),.12),t.life=0;break}if(this.particles.burst(t.x*Z,.9,t.y*Z,3,t.trail,{speed:2.5,up:1.5,size:.2,life:.3}),this.damageEnemy(e,t.damage,{x:t.x-t.vx*.05,y:t.y-t.vy*.05}),t.pierce--<=0){t.life=0;break}}}this.projectiles.some(e=>e.life===0)&&(this.projectiles=this.projectiles.filter(e=>(e.life===0&&this.group.remove(e.mesh),e.life!==0)))}fireSlash(e,t){let n=this.px,r=this.py,i=e.range(t),a=e.full?.(t)??!1,[o]=this.nearest(i*(a?1.5:2.4),1);if(!o)return!1;let s=this.tint(e.color),c=Math.atan2(o.y-r,o.x-n),l=i*Z,u=0;if(a){let a=new hs;a.position.set(n*Z,.75,r*Z);let o=Y(a,Q.slashFull,a8(s,.8),{rot:[-Math.PI/2,0,0]}),c=Y(a,Q.ring,a8(`#ffffff`,1),{rot:[-Math.PI/2,0,0]});this.addEffect(a,.3,e=>{let t=1-(1-e)**3;a.rotation.y=-t*4;let n=l*(.6+.4*t);a.scale.set(n,1,n),o.material.opacity=(1-e)*.6,c.material.opacity=Math.max(0,1-e*1.4)}),this.particles.burst(n*Z,.75,r*Z,16,s,{speed:l*3,up:1,size:.22,life:.3,gravity:0}),this.motes(n,r,8,i*.8);for(let a of this.enemies)(a.x-n)**2+(a.y-r)**2<(i+a.def.radius)**2&&(this.damageEnemy(a,e.damage(t)),u++)}else for(let a of e.both(t)?[c,c+Math.PI]:[c]){let o=new hs;o.position.set(n*Z,.75,r*Z);let c=Y(o,Q.slash,a8(s,.8),{rot:[-Math.PI/2,0,0]}),d=Y(o,Q.slashEdge,a8(`#ffffff`,1),{rot:[-Math.PI/2,0,0]});this.addEffect(o,.24,e=>{let t=1-(1-e)**3;o.rotation.y=-a+.9-t*1.1;let n=l*(.7+.3*t);o.scale.set(n,1,n),c.material.opacity=(1-e)*.7,d.material.opacity=Math.max(0,1-e*1.6)});for(let e=0;e<6;e++){let t=a+(e/5-.5)*S;this.particles.burst((n+Math.cos(t)*i*.9)*Z,.75,(r+Math.sin(t)*i*.9)*Z,1,s,{speed:1.5,up:1,size:.22,life:.3,dirX:Math.cos(t),dirZ:Math.sin(t)})}for(let o of this.enemies){let s=o.x-n,c=o.y-r;if(s*s+c*c>(i+o.def.radius)**2)continue;let l=Math.atan2(c,s)-a;l=Math.atan2(Math.sin(l),Math.cos(l)),Math.abs(l)<.95+.15&&(this.damageEnemy(o,e.damage(t)),u++)}}return u&&this.stage.addShake(.04),!0}fireNova(e,t){return this.novaPulse(e,t),e.twice?.(t)&&this.later(.32,()=>this.novaPulse(e,t)),!0}novaPulse(e,t){let n=this.px,r=this.py,i=e.radius(t),a=i*Z,o=this.tint(e.color);for(let e of[0,.09]){let t=new G(Q.ring,a8(o,e?.6:1));t.rotation.x=-Math.PI/2,t.position.set(n*Z,.12,r*Z);let i=.42+e;this.addEffect(t,i,n=>{let r=Math.max(0,(n*i-e)/.42);t.scale.setScalar(Math.max(.01,(1-(1-r)**3)*a)),t.material.opacity=(1-r)*.9})}this.rockBurst(n,r,a,9),this.particles.burst(n*Z,.3,r*Z,14,o,{speed:a*2.2,up:1.6,life:.42,size:.24,gravity:2}),this.motes(n,r,10,i*.8),this.stage.addShake(.05);let s=0;for(let a of this.enemies)(a.x-n)**2+(a.y-r)**2<(i+a.def.radius)**2&&(this.damageEnemy(a,e.damage(t)),s++)}motes(e,t,n,r,i=.9){let a=this.skill;a.mote&&this.particles.burst(e*Z,i,t*Z,n,a.mote,{speed:.9,up:a.drift<0?1.6:.9,life:.75,size:a.shape===`smoke`?.34:.2,gravity:a.drift,spread:r*Z})}shapePiece(e,t){let n=this.skill;if(n.shape==="default"||!n.color)return;t===`bolt`&&e.clear();let r=i8(n.color,1),i=i8(n.accent,1.15),a=d8(e,0,0,t===`bolt`?0:t===`arrow`?.5:0);switch(a.scale.setScalar(1.35),n.shape){case`shard`:Y(a,Q.cone4,r,{pos:[0,0,.2],rot:[Math.PI/2,0,0],scale:[.13,.6,.13]}),Y(a,Q.cone4,i,{pos:[0,0,-.18],rot:[-Math.PI/2,0,0],scale:[.1,.3,.1]});break;case`star`:Y(a,Q.star,r,{rot:[-Math.PI/2,0,0],scale:.42}),Y(a,Q.sphere,i,{scale:.11});break;case`flame`:Y(a,Q.sphere,r,{scale:.2}),Y(a,Q.cone,i,{pos:[0,0,-.4],rot:[-Math.PI/2,0,0],scale:[.14,.7,.14]});break;case`ray`:Y(a,Q.cone4,i,{rot:[Math.PI/2,0,0],scale:[.05,1,.05]}),Y(a,Q.cone4,r,{rot:[0,0,Math.PI/2],scale:[.05,.6,.05]}),Y(a,Q.sphere,r,{scale:.14});break;case`leaf`:Y(a,Q.sphere,r,{rot:[0,.5,0],scale:[.17,.03,.34]}),Y(a,Q.sphere,i,{pos:[.1,.04,-.2],rot:[0,-.6,.3],scale:[.1,.02,.22]});break;case`spark`:Y(a,Q.cone4,i,{pos:[.05,0,.1],rot:[Math.PI/2,0,.5],scale:[.045,.6,.045]}),Y(a,Q.cone4,r,{pos:[-.06,0,-.2],rot:[-Math.PI/2,0,-.5],scale:[.045,.5,.045]}),Y(a,Q.sphere,r,{scale:.12});break;case`smoke`:Y(a,Q.sphere,a8(n.color,.9,{opacity:.4}),{scale:.34}),Y(a,Q.sphere,i,{scale:.1});break;case`petal`:for(let e=0;e<3;e++){let t=e/3*hb;Y(a,Q.sphere,e?r:i,{pos:[Math.cos(t)*.14,0,Math.sin(t)*.14],rot:[0,-t,.4],scale:[.14,.025,.09]})}break;case`moon`:Y(a,Q.slashEdge,r,{rot:[-Math.PI/2,0,0],scale:.42}),Y(a,Q.sphere,i,{scale:.09})}}special(e){for(let t of this.weapons){let n=this.levels[t.id]??0;if(n&&t.spec?.type===`special`&&t.spec.kind===e)return{s:t.spec,lv:n}}return null}blast(e,t,n,r,i,a){let o=n*Z,s=new G(Q.ring,a8(i,1));s.rotation.x=-Math.PI/2,s.position.set(e*Z,.12,t*Z),this.addEffect(s,.4,e=>{s.scale.setScalar(Math.max(.01,(1-(1-e)**3)*o)),s.material.opacity=(1-e)*.9}),this.particles.burst(e*Z,.4,t*Z,14,i,{speed:o*2.2,up:2,life:.42,size:.24,gravity:2}),this.motes(e,t,8,n*.7);for(let i of this.enemies)(i.x-e)**2+(i.y-t)**2<(n+i.def.radius)**2&&(this.damageEnemy(i,r,{x:e,y:t}),a?.(i))}fireSpecial(e,t){let n=this.tint(e.color),r=this.fields.filter(t=>t.kind===e.kind).length;if(e.kind===`counter`)return!1;if(e.kind===`barrier`)return this.barrier>=e.count(t)?!1:(this.barrier++,this.particles.burst(this.px*Z,1,this.py*Z,12,n,{speed:1.5,up:2,life:.5,size:.24,gravity:-1}),!0);if(e.kind===`vortex`){let[r]=this.nearest(460,1);if(!r)return!1;let i=e.radius(t)*Z,a=new hs;a.position.set(r.x*Z,.08,r.y*Z),Y(a,Q.disc,new uu({color:`#150c26`,transparent:!0,opacity:.5,depthWrite:!1}),{rot:[-Math.PI/2,0,0],scale:i*.55});let o=Y(a,Q.slashFull,a8(n,.9,{opacity:.5}),{rot:[-Math.PI/2,0,0],scale:i}),s=Y(a,Q.ring,a8(n,1.2),{rot:[-Math.PI/2,0,0],scale:i}),c=e.duration(t);return this.addEffect(a,c,e=>{o.rotation.z-=.2;let t=1-e*c*1.6%1*.35;s.scale.setScalar(i*t);let n=Math.min(1,e*8,(1-e)*5);o.material.opacity=.5*n,s.material.opacity=.9*n}),this.fields.push({kind:`vortex`,x:r.x,y:r.y,radius:e.radius(t),until:this.elapsed+c,next:0,damage:e.damage(t),color:n,evolved:t>=6,armed:0}),!0}if(r>=e.count(t))return e.kind,!1;if(e.kind===`trap`){let r=new hs;r.position.set(this.px*Z,.06,this.py*Z),Y(r,Q.disc,new uu({color:`#3a2c20`,transparent:!0,opacity:.85,depthWrite:!1}),{rot:[-Math.PI/2,0,0],scale:.42}),Y(r,Q.ring,a8(n,1.2,{opacity:.9}),{rot:[-Math.PI/2,0,0],scale:.5});for(let e=0;e<6;e++){let t=e/6*hb;Y(r,Q.cone4,i8(n,1),{pos:[Math.cos(t)*.36,.12,Math.sin(t)*.36],scale:[.07,.26,.07]})}return this.group.add(r),this.fields.push({kind:`trap`,x:this.px,y:this.py,radius:e.radius(t),until:this.elapsed+e.duration(t),next:0,damage:e.damage(t),color:n,evolved:t>=6,armed:this.elapsed+.4,obj:r}),!0}let i=new hs,a=t>=6?(r?-1:1)*60:0;i.position.set((this.px+a)*Z,0,this.py*Z);let o=a8(n,.7,{opacity:.55,blending:1});return Y(i,Q.sphere,o,{pos:[0,1.25,0],scale:.42}),Y(i,Q.cone,o,{pos:[0,.55,0],scale:[.4,1.1,.4]}),Y(i,Q.ring,a8(n,1.1,{opacity:.7}),{rot:[-Math.PI/2,0,0],pos:[0,.05,0],scale:.6}),this.group.add(i),this.particles.burst((this.px+a)*Z,1,this.py*Z,10,n,{speed:2,up:2,life:.4,size:.3,gravity:0}),this.fields.push({kind:`clone`,x:this.px+a,y:this.py,radius:e.radius(t),until:this.elapsed+e.duration(t),next:this.elapsed+.3,damage:e.damage(t),color:n,evolved:t>=6,armed:0,obj:i}),!0}updateFields(e){if(this.barrierMesh)this.barrierMesh.visible=this.barrier>0,this.barrierMesh.position.set(this.px*Z,1,this.py*Z),this.barrierMesh.rotation.y+=e*.8;else if(this.special(`barrier`)){let e=this.tint(this.special(`barrier`).s.color);this.barrierMesh=new G(Q.sphere,a8(e,.9,{opacity:.22,blending:1})),this.barrierMesh.scale.setScalar(1.35),Y(this.barrierMesh,Q.ring,a8(e,1.3,{opacity:.8}),{rot:[-Math.PI/2,0,0],pos:[0,-.7,0],scale:.75}),this.group.add(this.barrierMesh)}if(this.fields.length){for(let t of this.fields)if(t.kind===`vortex`){let n=t.radius*1.6;for(let r of this.enemies){if(r.boss)continue;let i=t.x-r.x,a=t.y-r.y,o=Math.hypot(i,a)||1;o<n&&o>14&&(r.x+=i/o*150*e,r.y+=a/o*150*e)}if(this.elapsed>=t.next){t.next=this.elapsed+.4;for(let e of this.enemies)(e.x-t.x)**2+(e.y-t.y)**2<(t.radius+e.def.radius)**2&&this.damageEnemy(e,t.damage,void 0,!0);this.particles.burst(t.x*Z,.5,t.y*Z,4,t.color,{speed:1.2,up:1.5,life:.4,size:.22,gravity:-1,spread:t.radius*Z*.6})}t.evolved&&t.until-this.elapsed<e*1.5&&this.blast(t.x,t.y,t.radius*1.2,t.damage*4,t.color)}else if(t.kind===`trap`){if(this.elapsed<t.armed)continue;for(let e of this.enemies)if(!((e.x-t.x)**2+(e.y-t.y)**2>(36+e.def.radius)**2)){this.blast(t.x,t.y,t.radius,t.damage,t.color,t.evolved?e=>{e.boss||(e.rootUntil=this.elapsed+1.2)}:void 0),this.stage.addShake(.04),L.sfx(`nova`),t.until=0;break}}else if(t.kind===`clone`&&(t.obj&&(t.obj.rotation.y+=e*9),this.elapsed>=t.next)){t.next=this.elapsed+.45;let e=t.radius*Z,n=new G(Q.slashFull,a8(t.color,.8));n.rotation.x=-Math.PI/2,n.position.set(t.x*Z,.7,t.y*Z),this.addEffect(n,.22,t=>{n.scale.setScalar(e*(.6+.4*t)),n.rotation.z=-t*3,n.material.opacity=(1-t)*.55});for(let e of this.enemies)(e.x-t.x)**2+(e.y-t.y)**2<(t.radius+e.def.radius)**2&&this.damageEnemy(e,t.damage,{x:t.x,y:t.y})}this.fields.some(e=>e.until<this.elapsed)&&(this.fields=this.fields.filter(e=>e.until>=this.elapsed||(e.obj&&(this.group.remove(e.obj),e.kind===`clone`&&this.particles.burst(e.x*Z,1,e.y*Z,10,e.color,{speed:2,up:2,life:.4,size:.3,gravity:0})),!1)))}}blockWithBarrier(){let e=this.special(`barrier`);return!e||this.barrier<=0?!1:(this.barrier--,this.invulnUntil=this.elapsed+.6,this.stats.hp=Math.min(this.stats.maxHp,this.stats.hp+this.stats.maxHp*.06),this.blast(this.px,this.py,e.s.radius(e.lv),e.s.damage(e.lv),this.tint(e.s.color)),this.stage.addShake(.08),L.sfx(`nova`),!0)}counterStrike(){let e=this.special(`counter`);if(!e||this.elapsed<this.counterReady)return;this.counterReady=this.elapsed+e.s.cooldown;let t=e.s.duration(e.lv);this.blast(this.px,this.py,e.s.radius(e.lv),e.s.damage(e.lv),this.tint(e.s.color),e=>{if(e.boss)return;let n=e.x-this.px,r=e.y-this.py,i=Math.hypot(n,r)||1;e.def.traits?.includes(`sturdy`)||(e.kx+=n/i*900,e.ky+=r/i*900),t&&(e.rootUntil=this.elapsed+t)}),this.rockBurst(this.px,this.py,e.s.radius(e.lv)*Z,8),this.stage.addShake(.1),L.sfx(`slam`)}tint(e){return this.fx??e}later(e,t){this.pending.push({at:this.elapsed+e,fn:t})}fireStrike(e,t){let n=this.nearest(e.range,14);if(!n.length)return!1;let r=e.radius(t),i=this.tint(e.color);for(let a=0;a<e.count(t)&&n.length;a++){let a=n.splice(Math.floor(Math.random()*n.length),1)[0],o=a.x,s=a.y;if(e.visual===`lightning`)this.lightningBolt(o,s),this.explode(o,s,r,e.damage(t),i,.08);else if(e.visual===`meteor`){let n=new G(Q.sphere,i8(this.fx??`#ff9a3d`,1.4)),a=r*Z,c=.45,l=e.damage(t),u=new G(Q.ring,a8(i,.9));u.rotation.x=-Math.PI/2,u.position.set(o*Z,.1,s*Z),this.addEffect(u,c,e=>{u.scale.setScalar(a*(1.1-.3*e)),u.material.opacity=.3+.6*e}),this.addEffect(n,c,e=>{n.position.set(o*Z+(1-e)*5,.6+(1-e)*11,s*Z-(1-e)*3),n.scale.setScalar(.55),this.particles.burst(n.position.x,n.position.y,n.position.z,1,`#ffb04d`,{speed:.6,up:.5,life:.35,size:.4,gravity:0})},!1,!1),this.later(c,()=>{this.rockBurst(o,s,a,8),this.explode(o,s,r,l,i,.16)})}else if(e.visual===`arrows`){for(let e=0;e<3;e++){let t=oT(),n=(Math.random()-.5)*1.1,r=(Math.random()-.5)*1.1,i=e*.18;t.rotation.x=Math.PI/2,this.addEffect(t,.4,e=>{t.position.set(o*Z+n,.45+9*Math.max(0,1-Math.max(0,e-i)*3),s*Z+r)},!1,!1)}this.particles.burst(o*Z,.3,s*Z,5,i,{speed:2.5,up:2,size:.22,life:.3}),this.areaDamage(o,s,r,e.damage(t))}else{let n=r*Z,a=new G(Q.tube,a8(i,.9));a.position.set(o*Z,5,s*Z);let c=new G(Q.ring,a8(i,1.1));c.rotation.x=-Math.PI/2,c.position.set(o*Z,.1,s*Z),this.addEffect(a,.4,e=>{let t=n*.55*(1-e*.6);a.scale.set(t,10,t),a.material.opacity=(1-e)*.5}),this.addEffect(c,.4,e=>{c.scale.setScalar(Math.max(.01,n*(.4+.6*e))),c.material.opacity=(1-e)*.9}),this.particles.burst(o*Z,.4,s*Z,10,i,{speed:n*2.5,up:4,size:.26,life:.5}),this.particles.burst(o*Z,.5,s*Z,10,`#fffbe6`,{speed:.6,up:7,size:.2,life:.7,gravity:-1,spread:n}),this.areaDamage(o,s,r,e.damage(t))}}return!0}tickAura(e,t){let n=e.radius(t);for(let r of this.enemies)(r.x-this.px)**2+(r.y-this.py)**2<(n+r.def.radius)**2&&this.damageEnemy(r,e.damage(t),void 0,!0);return!0}updateAuraVisual(e,t,n,r){let i=this.auras.get(e);i||(i=new G(Q.disc,a8(this.tint(t.color),1,{map:lT()})),i.rotation.x=-Math.PI/2,this.group.add(i),this.auras.set(e,i)),i.position.set(this.px*Z,.06,this.py*Z),i.rotation.z+=r*.7,i.scale.setScalar(t.radius(n)*Z*(1+Math.sin(this.elapsed*3)*.03)),i.material.opacity=.5+Math.sin(this.elapsed*3)*.1}updateOrbit(e,t,n,r){let i=this.orbits.get(e);i||this.orbits.set(e,i={blades:[],angle:0});let a=t.count(n);for(;i.blades.length<a;){let e=t.model===`shield`?sT():t.model===`orb`?new G(Q.sphere,i8(this.fx??`#fff1b8`,1.3)):new G(Q.shuriken,this.fx?i8(this.fx,1.05):r8(`#e6f4ff`));t.model===`orb`&&e.scale.setScalar(.34),e.castShadow=!0,this.group.add(e),i.blades.push(e)}i.angle+=t.spin*r;let o=[];i.blades.forEach((e,n)=>{let s=i.angle+n/a*hb,c=this.px+Math.cos(s)*t.radius,l=this.py+Math.sin(s)*t.radius;o.push({x:c,y:l}),e.position.set(c*Z,.8,l*Z),t.model===`shield`?e.rotation.y=Math.atan2(Math.cos(s),Math.sin(s)):t.model===`shuriken`&&(e.rotation.y+=r*16)});for(let e of this.enemies){if(this.elapsed-e.orbitHitAt<t.hitCooldown)continue;let r=(e.def.radius+t.hitRadius)**2;o.some(t=>(t.x-e.x)**2+(t.y-e.y)**2<r)&&(e.orbitHitAt=this.elapsed,this.particles.burst(e.x*Z,.8,e.y*Z,3,`#dff6ff`,{speed:2.5,up:1.5,size:.2,life:.3}),this.damageEnemy(e,t.damage(n)))}}lightningBolt(e,t){for(let[n,r,i]of[[.08,1.6,1],[.04,2.6,.7]]){let a=[],o=[],s=0;for(let e=0;e<=9;e++)o.push([s,13*(1-e/9)]),s=e===8?0:s+(Math.random()-.5)*r;for(let e=0;e<9;e++){let[t,r]=o[e],[i,s]=o[e+1];a.push(t-n,r,0,t+n,r,0,i+n,s,0,t-n,r,0,i+n,s,0,i-n,s,0)}let c=new xl;c.setAttribute(`position`,new sl(a,3));let l=new G(c,a8(this.tint(`#bfe4ff`),i));l.position.set(e*Z,0,t*Z),this.addEffect(l,.18,e=>{l.material.opacity=1-e},!0)}}areaDamage(e,t,n,r){for(let i of this.enemies)(i.x-e)**2+(i.y-t)**2<(n+i.def.radius)**2&&this.damageEnemy(i,r,{x:e,y:t})}explode(e,t,n,r,i,a){let o=n*Z,s=new G(Q.sphere,a8(i,.9));s.position.set(e*Z,.4,t*Z),this.addEffect(s,.28,e=>{s.scale.setScalar(o*(.3+.6*(1-(1-e)**3))),s.material.opacity=(1-e)*.25});let c=new G(Q.ring,a8(i,1));c.rotation.x=-Math.PI/2,c.position.set(e*Z,.1,t*Z),this.addEffect(c,.36,e=>{c.scale.setScalar(Math.max(.01,o*(.3+.8*(1-(1-e)**3)))),c.material.opacity=(1-e)*.85}),this.particles.burst(e*Z,.5,t*Z,12,i,{speed:o*3,up:4.5,life:.5,size:.26}),this.stage.addShake(a*.5);for(let i of this.enemies)(i.x-e)**2+(i.y-t)**2<(n+i.def.radius)**2&&this.damageEnemy(i,r,{x:e,y:t})}addEffect(e,t,n,r=!1,i=!0){e.userData.ownGeometry=r,e.userData.ownMaterial=i,this.group.add(e),n(0),this.effects.push({obj:e,age:0,life:t,tick:n})}updateEffects(e){for(let t of this.effects)t.age+=e,t.age<t.life?t.tick(t.age/t.life):(this.group.remove(t.obj),t.obj.traverse(e=>{let n=e;n.isMesh&&(t.obj.userData.ownMaterial&&n.material.dispose(),t.obj.userData.ownGeometry&&n.geometry.dispose())}));this.effects.some(e=>e.age>=e.life)&&(this.effects=this.effects.filter(e=>e.age<e.life))}updateGems(e){let t=this.px,n=this.py,r=0;for(let i of this.gems){i.age+=e;let a=t-i.x,o=n-i.y,s=Math.hypot(a,o)||1;if(s<26&&i.age>.2)this.xp+=i.xp*this.perm.xpMul,L.sfx(`gem`),this.particles.burst(i.x*Z,.7,i.y*Z,4,i.xp>=5?`#ffd34d`:`#6fdcff`,{speed:1.6,up:3,life:.32,size:.24});else{if(i.pull||s<this.stats.pickup){let t=Math.min(s,(i.pull?1100:600)*e);i.x+=a/s*t,i.y+=o/s*t}this.gems[r++]=i}}this.gems.length=r}tryDropItem(e){this.items.length>=hw.maxOnGround||this.elapsed-this.lastDrop<hw.minGap||!(this.elapsed-this.lastDrop>hw.pity)&&Math.random()>(e.def.radius>=30?hw.bigChance:hw.chance)*this.perm.itemLuck||this.spawnItem(gw(),e.x,e.y)}spawnItem(e,t,n){this.lastDrop=this.elapsed;let r=new hs,i=vw(e.id);r.add(i);let a=Y(r,Q.ring,a8(e.color,1),{rot:[-Math.PI/2,0,0],pos:[0,.06,0]}),o=Y(r,Q.tube,a8(e.color,.4,{opacity:.16}),{pos:[0,2.2,0],scale:[.22,4.4,.22]});r.position.set(t*Z,0,n*Z),this.group.add(r),this.items.push({def:e,x:t,y:n,root:r,model:i,ring:a,beam:o,age:0}),this.particles.burst(t*Z,.6,n*Z,10,e.color,{speed:2.5,up:4,life:.5,size:.26})}updateItems(e){let t=!1;for(let n of this.items){n.age+=e;let r=n.age<.5?Math.sin(n.age/.5*Math.PI)*1.2:0;n.model.position.y=.75+r+Math.sin(n.age*3)*.1,n.model.rotation.y+=e*1.8,n.model.scale.setScalar(1.25*Math.min(1,n.age/.15));let i=.5+.5*Math.sin(n.age*4);n.ring.scale.setScalar(.7+i*.18),n.ring.material.opacity=.5+i*.4,n.age>.3&&(n.x-this.px)**2+(n.y-this.py)**2<hw.pickupRadius**2&&(n.age=-1,t=!0,this.useItem(n.def),this.group.remove(n.root),n.ring.material.dispose(),n.beam.material.dispose())}t&&(this.items=this.items.filter(e=>e.age>=0))}useItem(e){let t=this.px,n=this.py;this.ui.toast(e.message,e.color),L.sfx(`item`),this.goldRaw+=this.perm.itemGold,this.particles.burst(t*Z,1,n*Z,24,e.color,{speed:4.5,up:6,life:.7,size:.32});let r=(r,i)=>{let a=new G(Q.ring,a8(e.color,1));a.rotation.x=-Math.PI/2,a.position.set(t*Z,.15,n*Z),this.addEffect(a,i,e=>{a.scale.setScalar(Math.max(.01,r*Z*(1-(1-e)**2))),a.material.opacity=(1-e)*.9})};if(e.id===`magnet`){for(let e of this.gems)e.pull=!0;r(700,.6)}else if(e.id===`potion`)this.stats.hp=Math.min(this.stats.maxHp,this.stats.hp+this.stats.maxHp*hw.healRatio),this.particles.burst(t*Z,.3,n*Z,18,`#6dff8f`,{speed:1.2,up:5,life:.9,size:.3,gravity:-1,spread:1.2});else if(e.id===`bomb`){r(hw.bombRadius,.55),r(hw.bombRadius*.6,.7),this.stage.addShake(.4),this.hitStop(.08);for(let e of this.enemies.slice())(e.x-t)**2+(e.y-n)**2<hw.bombRadius**2&&this.damageEnemy(e,e.boss?e.maxHp*.25/this.stats.damageMul:99999,void 0,!0)}else e.id===`freeze`?(this.freezeUntil=this.elapsed+hw.freezeSeconds,r(700,.6)):this.xp+=Math.max(0,ee(this.level)-this.xp)}tryLevelUp(){this.dead||this.xp<ee(this.level)||(this.xp-=ee(this.level),this.level++,L.sfx(`levelup`),this.offerChoices())}offerChoices(){let e=3+this.perm.extraChoice,t=[...this.weapons,...D.filter(e=>e.kind===`passive`&&!e.endless)].filter(e=>(this.levels[e.id]??0)<e.maxLevel);if(t.length<e){let n=D.filter(e=>e.endless);for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}t.push(...n.slice(0,e-t.length))}if(!t.length){this.stats.hp=Math.min(this.stats.maxHp,this.stats.hp+20),this.paused=!1;return}for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}this.paused=!0;let n=t.slice(0,e).map(e=>({def:e,cur:this.levels[e.id]??0}));this.ui.levelUp(this.level,n,e=>{this.applyUpgrade(e),this.paused=!1},this.rerolls,()=>{this.rerolls<=0||(this.rerolls--,this.offerChoices())})}applyUpgrade(e){let t=O(e);this.levels[e]=(this.levels[e]??0)+1,t.apply?.(this.stats),L.sfx(t.kind===`weapon`&&this.levels[e]===6?`evolve`:`pick`),this.particles.burst(this.px*Z,1,this.py*Z,30,t.color,{speed:5,up:6,life:.7,size:.34}),this.perm.levelHeal&&(this.stats.hp=Math.min(this.stats.maxHp,this.stats.hp+this.perm.levelHeal)),this.ui.loadout(this.levels)}gameOver(){this.dead=!0,this.stats.hp=0,this.hero.root.visible=!1;for(let e of this.orbits.values())e.blades.forEach(e=>{e.visible=!1});for(let e of this.auras.values())e.visible=!1;this.particles.burst(this.px*Z,1,this.py*Z,60,`#8fb8ff`,{speed:7,up:7,life:.9,size:.4}),this.stage.addShake(.6),this.ui.hpBar(-999,-999,0),L.sfx(`gameover`),L.music(null),this.ui.gameOver(this.summary())}summary(){let e=this.goldRaw+Math.floor(this.elapsed/10)*fe.per10Seconds*this.perm.timeGoldMul;return{time:this.elapsed,kills:this.kills,level:this.level,gold:Math.round(e*fe.boost*this.perm.goldMul)}}botMove(){let e=0,t=0,n=this.stats.hp/this.stats.maxHp<.4,r=this.heroId===`knight`||this.heroId===`cleric`||this.heroId===`ninja`,i=r?95:230,a=n?190:r?55:110,o=null,s=1e9;for(let r of this.enemies){let i=this.px-r.x,c=this.py-r.y,l=Math.hypot(i,c)||1;if(l<s&&!r.boss&&(s=l,o=r),l<a){let r=n?190:110;e+=i/(l*l)*r,t+=c/(l*l)*r}if(r.boss){let n=r.def.radius+230;if(l<n&&(e+=i/l*3*(1-l/n+.3),t+=c/l*3*(1-l/n+.3)),r.boss.phase!==`chase`){let n=r.def.boss.abilities[r.boss.ability%r.def.boss.abilities.length],i=this.px-r.boss.tx,a=this.py-r.boss.ty,o=Math.hypot(i,a)||1;n.type!==`dash`&&o<n.radius+70&&(e+=i/o*6,t+=a/o*6),n.type===`dash`&&(e+=-r.boss.dy*5,t+=r.boss.dx*5)}}}for(let n of this.enemyShots){let r=this.px-n.x,i=this.py-n.y,a=Math.hypot(r,i)||1;a<170&&(e+=-n.vy/200*2.5+r/a*1.5,t+=n.vx/200*2.5+i/a*1.5)}for(let n of this.hazards){let r=this.px-n.x,i=this.py-n.y,a=Math.hypot(r,i)||1;a<n.radius+40&&(e+=r/a*3,t+=i/a*3)}for(let n of this.zones){let r=this.px-n.x,i=this.py-n.y,a=Math.hypot(r,i)||1;a<n.radius+50&&(e+=r/a*5,t+=i/a*5)}let c=null,l=1e9;for(let e of this.gems){let t=Math.hypot(e.x-this.px,e.y-this.py);t<l&&(l=t,c=e)}return c&&(e+=(c.x-this.px)/l*.8,t+=(c.y-this.py)/l*.8),!n&&o&&s>i&&(e+=(o.x-this.px)/s*1.2,t+=(o.y-this.py)/s*1.2),{x:e>.3?1:e<-.3?-1:0,y:t>.3?1:t<-.3?-1:0}}};function dT(){let e=new hs,t=Math.PI/2,n=m8(`#2c4f63`),r=m8(`#3f6f86`),i=m8(`#1d3a4a`),a=[[1.62,1.72,.07,n],[1.36,1.46,.07,r],[1.22,1.3,.05,i]],o=0;for(let[t,n,r,i]of a){let a=Y(e,new lp(t,n,r,64),i,{pos:[0,o+r/2,0]});a.receiveShadow=!0,o+=r}Y(e,new ig(1.29,.022,8,96),i8(`#5cf0ff`,1.5),{pos:[0,.165,0],rot:[t,0,0]});let s=d8(e,0,.192,0);Y(s,new eg(.86,.9,64),i8(`#5cf0ff`,.9),{rot:[-t,0,0]}),Y(s,new eg(1.06,1.08,64),i8(`#5cf0ff`,.7),{rot:[-t,0,0]});for(let e=0;e<8;e++){let n=e/8*Math.PI*2;Y(s,new cp(.045,4),i8(`#a6f6ff`,1.1),{pos:[Math.cos(n)*.98,0,Math.sin(n)*.98],rot:[-t,0,n]})}let c=new Th(1,0),l=d8(e,0,0,0),u=Array.from({length:6},(e,t)=>{let n=t/6*Math.PI*2;return Y(l,c,i8(t%2?`#ffd76a`:`#5cf0ff`,1.5),{pos:[Math.cos(n)*1.95,.9,Math.sin(n)*1.95],scale:[.07,.15,.07]})}),d=new rg(1,6,4),f=Array.from({length:26},()=>{let t=Math.random()*Math.PI*2,n=.5+Math.random()*1.9;return{mesh:Y(e,d,i8(`#c8fbff`,1.3),{pos:[Math.cos(t)*n,Math.random()*3.2,Math.sin(t)*n]}),speed:.18+Math.random()*.3,phase:Math.random()*6,size:.012+Math.random()*.02}}),p=new v1(0xfff2dc,.55,0,.55,.9,0);p.position.set(-2.4,5.2,4.6),p.target.position.set(0,1.1,0);let m=new b1(7330047,.9,0,0);m.position.set(1.2,2.6,-3),e.add(p,p.target,m);let h=0;return{group:e,top:o,update(e){h+=e,s.rotation.y=h*.12,l.rotation.y=-h*.25,u.forEach((e,t)=>{e.position.y=.9+Math.sin(h*1.1+t*1.7)*.22,e.rotation.y=h*1.4+t});for(let t of f){t.mesh.position.y=(t.mesh.position.y+t.speed*e)%3.4;let n=t.mesh.position.y/3.4;t.mesh.scale.setScalar(t.size*Math.sin(n*Math.PI)*(.7+.3*Math.sin(h*3+t.phase)))}}}}var fT={x:0,y:0,zoom:.72,selected:``},pT=2400;function mT(e,t,n,r){let i=document.createElement(e);return i.className=t,r!==void 0&&(i.textContent=r),n.appendChild(i),i}function hT(t,n,r){let i=n.tree,a=e.find(e=>e.id===n.hero)??e[0],o=le(a.id),s=ue(i,a.id),c=k(a.id,!0).find(e=>e.ultimate),l=e=>e===`core`||i.includes(e),u=e=>l(e.id)?`owned`:ce(i,e)?`open`:`locked`,d=mT(`div`,`tree-view`,t),f=mT(`div`,`tree-inner`,d),p=()=>{f.style.transform=`translate(${fT.x}px, ${fT.y}px) scale(${fT.zoom})`};p();let m=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);m.setAttribute(`class`,`tree-lines`),m.setAttribute(`viewBox`,`-2400 -2400 ${pT*2} ${pT*2}`),m.style.cssText=`left:-2400px;top:-2400px;width:${pT*2}px;height:${pT*2}px`;for(let e of o){let t=e.parent===`core`?{x:0,y:0}:F(e.parent),n=document.createElementNS(`http://www.w3.org/2000/svg`,`line`);n.setAttribute(`x1`,String(t.x)),n.setAttribute(`y1`,String(t.y)),n.setAttribute(`x2`,String(e.x)),n.setAttribute(`y2`,String(e.y)),n.setAttribute(`stroke`,l(e.id)?e.color:l(e.parent)?`#6f8a96`:`#2a4656`),n.setAttribute(`stroke-width`,l(e.id)?`7`:`5`),n.setAttribute(`stroke-linecap`,`round`),m.appendChild(n)}f.appendChild(m);let h=new Set;for(let e of o){if(h.has(e.branch)||!/^[a-z]+7$/.test(e.id))continue;h.add(e.branch);let t=mT(`div`,`tree-label`,f,e.branch);t.style.left=`${e.x*1.13}px`,t.style.top=`${e.y*1.13}px`,t.style.color=e.color}let g=mT(`div`,`tree-node core owned`,f,`시작`);g.style.left=`0px`,g.style.top=`0px`;let _=mT(`div`,`tree-info`,t),v=new Map,y=e=>{fT.selected=e,v.forEach((t,n)=>t.classList.toggle(`selected`,n===e)),_.replaceChildren();let t=F(e);if(!t){mT(`div`,`tree-hint`,_,`노드를 눌러 효과를 확인하세요. 빈 곳을 끌면 지도가 움직이고, 휠로 확대·축소합니다.`);return}let i=u(t);if(mT(`div`,`tree-branch`,_,`${t.branch}${t.big?` · 특수 효과`:``}`).style.color=t.color,mT(`div`,`name`,_,t.name),mT(`div`,`desc`,_,t.text),i===`owned`)mT(`div`,`tree-state owned`,_,`찍은 노드`);else if(i===`locked`)mT(`div`,`tree-state`,_,`앞의 노드를 먼저 찍어야 합니다 · ${t.cost.toLocaleString()} 골드`);else{let e=mT(`button`,`buy`,_);mT(`span`,`coin`,e),mT(`span`,``,e,`${t.cost.toLocaleString()} · 찍기`),e.disabled=n.gold<t.cost,e.addEventListener(`click`,()=>r(t.id))}};for(let e of o){let t=mT(`button`,`tree-node ${u(e)}${e.big?` big`:``}`,f,e.char);t.style.left=`${e.x}px`,t.style.top=`${e.y}px`,t.style.setProperty(`--accent`,e.color),t.title=`${e.name} — ${e.text}`,t.addEventListener(`click`,()=>y(e.id)),t.addEventListener(`dblclick`,()=>{u(e)===`open`&&n.gold>=e.cost&&r(e.id)}),v.set(e.id,t)}y(fT.selected);let b=mT(`div`,`tree-summary`,t);mT(`span`,`coin`,b),mT(`span`,``,b,`${n.gold.toLocaleString()}  ·  노드 ${o.filter(e=>i.includes(e.id)).length} / ${o.length}`);let x=mT(`div`,s.complete?`tree-goal done`:`tree-goal`,t);x.textContent=s.complete?`${a.name} 궁극기 해금: ${c?.name??``}`:`${a.name} 가지 ${s.done} / ${s.total} · 기본 칸을 전부 찍으면 궁극기 '${c?.name??``}' 해금`;let S=null,C=new Map,w=null,T=()=>{let[e,t]=[...C.values()];return Math.hypot(e.x-t.x,e.y-t.y)||1};d.addEventListener(`pointerdown`,e=>{C.set(e.pointerId,{x:e.clientX,y:e.clientY}),C.size===2?(S=null,w={dist:T(),zoom:fT.zoom,vx:fT.x,vy:fT.y}):e.target.closest(`button`)||(S={x:e.clientX,y:e.clientY,vx:fT.x,vy:fT.y},d.setPointerCapture(e.pointerId))}),d.addEventListener(`pointermove`,e=>{if(C.has(e.pointerId)&&C.set(e.pointerId,{x:e.clientX,y:e.clientY}),w&&C.size===2){let e=Math.min(1.6,Math.max(.16,w.zoom*(T()/w.dist)));fT.x=w.vx*(e/w.zoom),fT.y=w.vy*(e/w.zoom),fT.zoom=e,p()}else S&&(fT.x=S.vx+e.clientX-S.x,fT.y=S.vy+e.clientY-S.y,p())});let E=e=>{C.delete(e.pointerId),w=null,S=null};d.addEventListener(`pointerup`,E),d.addEventListener(`pointercancel`,E),d.addEventListener(`wheel`,e=>{e.preventDefault();let t=Math.min(1.6,Math.max(.16,fT.zoom*(e.deltaY<0?1.12:1/1.12)));fT.x*=t/fT.zoom,fT.y*=t/fT.zoom,fT.zoom=t,p()},{passive:!1})}function gT(e,t,n,r,i,a){let o=e.createLinearGradient(-t,0,0,0);o.addColorStop(0,r+`00`),o.addColorStop(1,r),e.beginPath(),e.moveTo(-t,0),e.quadraticCurveTo(-t*.4,-n*1.1,0,-n),e.lineTo(0,n),e.quadraticCurveTo(-t*.4,n*1.1,-t,0),e.fillStyle=o,e.fill(),e.save(),e.shadowColor=i,e.shadowBlur=n*1.6,_b(e,0,0,n,n),e.fillStyle=a,e.fill(),e.restore(),_b(e,0,0,n*.55,n*.55),e.fillStyle=`#ffffff`,e.fill()}function _T(e,t,n,r){e.save(),e.shadowColor=r,e.shadowBlur=n*3,e.strokeStyle=r,e.lineWidth=n,e.beginPath(),e.arc(36,36,t,0,hb),e.stroke(),e.restore(),e.strokeStyle=`#ffffff`,e.lineWidth=n*.3,e.beginPath(),e.arc(36,36,t,0,hb),e.stroke()}function vT(e,t,n){e.save(),e.shadowColor=t,e.shadowBlur=10,e.beginPath(),e.arc(22,46,36,-1.35,.35),e.arc(8,52,40,.15,-1.15,!0),e.closePath(),q(e,bb(e,10,60,`#ffffff`,n),2.6),e.restore()}function yT(e,t,n,r){e.save(),e.translate(t,n),vb(e,-2,-r,4,r,1.5),q(e,`#b9743f`,2.2),yb(e,[-7,-2,0,9,7,-2]),q(e,bb(e,-2,9,`#ffffff`,`#a9bddc`),2.2),yb(e,[-6,-r-6,0,-r+3,6,-r-6,0,-r-2]),q(e,`#e0314f`,2),e.restore()}var bT={shield:e=>{e.beginPath(),e.moveTo(36,8),e.lineTo(60,16),e.quadraticCurveTo(62,48,36,66),e.quadraticCurveTo(10,48,12,16),e.closePath(),q(e,bb(e,8,66,`#ffffff`,`#8d9bb8`),3.4),_b(e,36,34,9,11),q(e,`#e0314f`,3)},quake:e=>{_T(e,26,5,`#ffb04d`),e.strokeStyle=`#fff1b8`,e.lineWidth=3.4,e.beginPath(),e.moveTo(36,14),e.lineTo(30,30),e.lineTo(42,38),e.lineTo(34,58),e.moveTo(30,30),e.lineTo(18,34),e.moveTo(42,38),e.lineTo(54,34),e.stroke()},rain:e=>{yT(e,18,38,22),yT(e,38,54,26),yT(e,55,36,20)},kunai:e=>{for(let t of[-.5,0,.5])e.save(),e.translate(36,60),e.rotate(t),yb(e,[-6,-22,0,-52,6,-22,0,-14]),q(e,bb(e,-52,-14,`#ffffff`,`#8fa3c4`),2.6),vb(e,-2,-15,4,12,1.5),q(e,`#2b2f48`,2.2),e.restore()},judge:e=>{let t=e.createLinearGradient(0,0,0,60);t.addColorStop(0,`rgba(255, 241, 184, 0)`),t.addColorStop(1,`#fff1b8`),e.save(),e.shadowColor=`#ffd76a`,e.shadowBlur=12,yb(e,[28,2,44,2,48,56,24,56]),e.fillStyle=t,e.fill(),e.restore(),_b(e,36,57,24,7),e.strokeStyle=`#ffd76a`,e.lineWidth=4,e.stroke(),_b(e,36,57,11,3.5),e.fillStyle=`#ffffff`,e.fill()},holy:e=>{_T(e,26,5,`#ffe9a0`),e.save(),e.shadowColor=`#ffd76a`,e.shadowBlur=10,yb(e,[36,12,41,31,60,36,41,41,36,60,31,41,12,36,31,31]),e.fillStyle=`#fffbe6`,e.fill(),e.restore()},bolt:e=>{e.translate(52,28),e.rotate(-.5),gT(e,44,11,`#78ebff`,`#5cf0ff`,`#c9fbff`)},fireball:e=>{e.translate(50,30),e.rotate(-.5),gT(e,40,14,`#ff7a2e`,`#ff9a4d`,`#ffd9a0`)},slash:e=>vT(e,`#7fe9ff`,`#8fe6ff`),shadow:e=>{vT(e,`#b48cff`,`#b48cff`),e.translate(72,72),e.rotate(Math.PI),vT(e,`#b48cff`,`#8a63e0`)},arrow:e=>{e.translate(36,36),e.rotate(-Math.PI/4),vb(e,-26,-2.5,44,5,2),q(e,`#b9743f`,2.6),yb(e,[14,-9,32,0,14,9]),q(e,bb(e,-9,9,`#ffffff`,`#a9bddc`),2.8),yb(e,[-30,-9,-16,0,-30,9,-24,0]),q(e,`#e0314f`,2.6)},orbit:e=>{let t=[];for(let e=0;e<8;e++){let n=e/8*hb-Math.PI/2,r=e%2==0?28:10;t.push(36+Math.cos(n)*r,36+Math.sin(n)*r)}e.save(),e.shadowColor=`#5cf0ff`,e.shadowBlur=14,yb(e,t),e.fillStyle=`#9adfff`,e.fill(),e.restore(),yb(e,t),q(e,bb(e,8,64,`#f4fbff`,`#86a9d6`),3.4),_b(e,36,36,5,5),q(e,`#3a4a78`,2.6)},nova:e=>{_T(e,26,6,`#d9a6ff`),_T(e,13,4,`#d9a6ff`)},aura:e=>{_T(e,27,4,`#ffd76a`),e.strokeStyle=`#fff1b8`,e.lineWidth=2.4;for(let t=0;t<2;t++){e.beginPath();for(let n=0;n<3;n++){let r=n/3*hb+hb/6*t-Math.PI/2,i=36+Math.cos(r)*23,a=36+Math.sin(r)*23;n===0?e.moveTo(i,a):e.lineTo(i,a)}e.closePath(),e.stroke()}_b(e,36,36,5,5),e.fillStyle=`#ffffff`,e.fill()},lightning:e=>{e.save(),e.shadowColor=`#a8d8ff`,e.shadowBlur=12,yb(e,[42,6,16,40,32,40,26,66,56,28,39,28]),q(e,bb(e,6,66,`#ffffff`,`#7fc4ff`),3.4),e.restore()},boomerang:e=>{e.translate(36,40),e.rotate(-.3),e.beginPath(),e.moveTo(-28,14),e.quadraticCurveTo(0,-36,28,14),e.lineTo(18,18),e.quadraticCurveTo(0,-12,-18,18),e.closePath(),q(e,bb(e,-20,18,`#b8ffd8`,`#4fb888`),3.2)},might:e=>{e.translate(36,36),e.rotate(Math.PI/4),yb(e,[-5,8,-5,-24,0,-32,5,-24,5,8]),q(e,bb(e,-32,8,`#ffffff`,`#a9bddc`),3),vb(e,-13,7,26,6,2.5),q(e,`#f2b84b`,3),vb(e,-3.5,13,7,14,2.5),q(e,`#8a5230`,3),_b(e,0,29,4.5,4.5),q(e,`#f2b84b`,3)},haste:e=>{_b(e,36,38,25,25),q(e,bb(e,12,64,`#f4fff0`,`#a8e6a0`),3.6),vb(e,31,4,10,8,2),q(e,`#f2b84b`,3),e.strokeStyle=mb,e.lineWidth=4,e.beginPath(),e.moveTo(36,38),e.lineTo(36,21),e.moveTo(36,38),e.lineTo(48,44),e.stroke()},swift:e=>{for(let[t,n,r,i]of[[20,24,15,-.5],[17,33,12,-.25],[18,41,9,0]])_b(e,t,n,r,5,i),q(e,`#f4fbff`,2.6);e.beginPath(),e.moveTo(28,14),e.lineTo(44,14),e.lineTo(45,40),e.quadraticCurveTo(64,42,64,54),e.lineTo(64,58),e.lineTo(28,58),e.closePath(),q(e,bb(e,14,58,`#b9743f`,`#8a5230`),3.2),vb(e,26,12,20,8,3),q(e,`#f2b84b`,3)},vital:e=>{e.beginPath(),e.moveTo(36,60),e.bezierCurveTo(4,38,10,10,26,12),e.bezierCurveTo(32,13,36,18,36,22),e.bezierCurveTo(36,18,40,13,46,12),e.bezierCurveTo(62,10,68,38,36,60),e.closePath(),q(e,bb(e,10,60,`#ff7d8f`,`#e0314f`),3.4),_b(e,24,24,5,7,.6),e.fillStyle=`rgba(255, 255, 255, 0.7)`,e.fill()},magnet:e=>{e.lineCap=`butt`;let t=(t,n,r)=>{e.beginPath(),e.moveTo(17,r),e.lineTo(17,34),e.arc(36,34,19,Math.PI,0),e.lineTo(55,r),e.strokeStyle=t,e.lineWidth=n,e.stroke()};t(mb,20,62),t(`#f4fbff`,14,59),t(`#e0314f`,14,50)}};function xT(e){e.save(),e.translate(36,36);for(let t=0;t<12;t++)e.rotate(hb/12),yb(e,[-5,-14,0,t%2?-30:-35,5,-14]),e.fillStyle=t%2?`#ffd34d`:`#fff1a8`,e.fill();_b(e,0,0,22,22),q(e,bb(e,-22,22,`#fff6c8`,`#ffc83d`),3),e.restore()}var ST=e=>t=>{xT(t),t.translate(36,36),t.scale(.56,.56),t.translate(-36,-36),bT[e](t)};function CT(e,t,n,r,i){e.beginPath(),e.moveTo(t-r,n),e.lineTo(t+r,n),e.lineTo(t+r,n+i*.5),e.quadraticCurveTo(t+r*.9,n+i*.86,t,n+i),e.quadraticCurveTo(t-r*.9,n+i*.86,t-r,n+i*.5),e.closePath()}Object.assign(bT,{vortex:e=>{_b(e,36,36,29,29),q(e,bb(e,7,65,`#c9a8ff`,`#6a3fc0`),3.4),e.save(),e.translate(36,36),e.lineCap=`round`;for(let t=0;t<3;t++)e.rotate(hb/3),e.beginPath(),e.moveTo(25,0),e.bezierCurveTo(22,16,4,20,-2,9),e.strokeStyle=`#f0e4ff`,e.lineWidth=4.5,e.stroke();e.restore(),_b(e,36,36,10,10),q(e,`#1a0f33`,3),_b(e,33,33,2.6,2.6),e.fillStyle=`#c9a8ff`,e.fill()},counter:e=>{e.save(),e.translate(36,37);for(let t=0;t<8;t++)e.rotate(hb/8),yb(e,[-4,-22,0,-34,4,-22]),q(e,`#ffd34d`,2.4);e.restore(),CT(e,36,15,17,44),q(e,bb(e,15,59,`#f4fbff`,`#9fb4d8`),3.4),CT(e,36,21,10,30),q(e,bb(e,21,51,`#ffb04d`,`#e5533d`),2.6)},trap:e=>{let t=t=>{e.beginPath(),e.moveTo(8,40),e.quadraticCurveTo(36,40+t*58,64,40),e.lineTo(58,40);for(let n=0;n<5;n++){let r=58-n*11;e.lineTo(r-5.5,40+t*(n===2?20:n===1||n===3?16:9)),e.lineTo(r-11,40)}e.closePath(),q(e,bb(e,40,40+t*30,`#e6eefb`,`#8d9bb8`),3)};t(-1),t(1),vb(e,6,36,60,8,3),q(e,`#8a5230`,3),_b(e,36,40,7,7),q(e,`#ffb04d`,3)},clone:e=>{let t=(t,n,r,i,a,o)=>{e.beginPath(),e.moveTo(t-15*r,n+30*r),e.quadraticCurveTo(t-15*r,n+6*r,t,n+6*r),e.quadraticCurveTo(t+15*r,n+6*r,t+15*r,n+30*r),e.closePath(),q(e,a,3),_b(e,t,n-4*r,12*r,12*r),q(e,i,3),o&&(vb(e,t-12*r,n-8*r,24*r,6*r,2),q(e,o,2.4))};e.globalAlpha=.85,t(24,26,.95,`#a888f0`,`#7a52d0`),e.globalAlpha=1,t(44,30,1,`#f7cfa4`,`#3a3450`,`#e0314f`),_b(e,40,27,1.8,2.4),e.fillStyle=mb,e.fill(),_b(e,48,27,1.8,2.4),e.fill()},barrier:e=>{_b(e,36,38,28,28),q(e,bb(e,10,66,`#f0fbff`,`#7fc8f0`),3.4),e.save(),e.globalAlpha=.55,_b(e,36,38,20,20),e.fillStyle=`#ffffff`,e.fill(),e.restore(),e.strokeStyle=`#3f88b8`,e.lineWidth=2.6,e.beginPath(),e.arc(36,38,20,Math.PI*1.05,Math.PI*1.6),e.stroke(),yb(e,[36,20,40,34,54,38,40,42,36,56,32,42,18,38,32,34]),q(e,`#fff6c8`,2.6)},keen:e=>{e.beginPath(),e.moveTo(6,36),e.quadraticCurveTo(36,6,66,36),e.quadraticCurveTo(36,66,6,36),e.closePath(),q(e,`#fffdf2`,3.4),_b(e,36,36,14,14),q(e,bb(e,22,50,`#ffe14d`,`#e08a1c`),3),_b(e,36,36,6,6),e.fillStyle=mb,e.fill(),_b(e,32,32,2.6,2.6),e.fillStyle=`#ffffff`,e.fill()},lethal:e=>{_b(e,34,40,26,26),q(e,`#fff3dc`,3.4),_b(e,34,40,17,17),q(e,`#e5533d`,2.6),_b(e,34,40,8,8),q(e,`#fff3dc`,2.4),e.save(),e.translate(34,40),e.rotate(Math.PI*.22),yb(e,[-4,-4,0,4,4,-4,4,-26,-4,-26]),q(e,bb(e,-26,4,`#ffffff`,`#a9bddc`),2.6),vb(e,-9,-31,18,5,2),q(e,`#f2b84b`,2.6),vb(e,-3,-41,6,11,2),q(e,`#8a5230`,2.6),e.restore()},guard:e=>{CT(e,36,8,24,56),q(e,bb(e,8,64,`#bfe4ff`,`#3f78b0`),3.6),CT(e,36,15,16,40),q(e,bb(e,15,55,`#f4fbff`,`#9ad0ff`),2.6),vb(e,32.5,20,7,28,2),e.fillStyle=`#3f78b0`,e.fill(),vb(e,24,27,24,7,2),e.fill()},mend:e=>{e.beginPath(),e.moveTo(12,60),e.bezierCurveTo(4,28,28,8,62,10),e.bezierCurveTo(64,44,44,66,12,60),e.closePath(),q(e,bb(e,10,62,`#b8f5c0`,`#3fa259`),3.4),e.strokeStyle=`#2f7a48`,e.lineWidth=2.6,e.lineCap=`round`,e.beginPath(),e.moveTo(14,58),e.quadraticCurveTo(34,38,58,14),e.stroke(),vb(e,37,34,22,8,3),q(e,`#ffffff`,2.6),vb(e,44,27,8,22,3),q(e,`#ffffff`,2.6),vb(e,39,36,18,4,2),e.fillStyle=`#ffffff`,e.fill()},xMight:ST(`might`),xVital:ST(`vital`),xHaste:ST(`haste`),xLethal:ST(`lethal`)});var wT={meteor:`fireball`,wave:`slash`,volley:`rain`,storm:`orbit`,orbs:`holy`},TT={},ET=(e,t)=>n=>{n.fillStyle=t,n.beginPath(),n.arc(36,36,27,0,Math.PI*2),n.fill(),n.lineWidth=4,n.strokeStyle=`rgba(255, 255, 255, 0.75)`,n.stroke(),n.fillStyle=`#ffffff`,n.font=`900 32px system-ui, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,36,38)},eE=new Map;function tE(e){let t=eE.get(e);return t||(t=gb(72,72,bT[e]??bT[wT[e]]??(TT[e]?ET(...TT[e]):()=>{})).toDataURL(),eE.set(e,t)),t}var nE=`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>`;function $(e,t,n,r){let i=document.createElement(e);return i.className=t,r!==void 0&&(i.textContent=r),n?.appendChild(i),i}var rE=e=>{let t=Math.floor(e);return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`},iE=class{speed(e,t){let n=`${e}${t}`;n!==this.speedState&&(this.speedState=n,this.speedBtn.style.display=e?``:`none`,this.speedBtn.className=t?`speedbtn on`:`speedbtn`,this.speedBtn.textContent=t?`▶▶ 2배속`:`▶ 1배속`)}constructor(e){this.root=e,this.dmgPool=[],this.bossShown=``,this.keyHandler=null,this.last={level:-1,time:-1,kills:-1},this.lobbyTab=`hero`,this.lastPull=[],this.autoPick=null,this.history=()=>({records:{time:0,kills:0,level:0,gold:0},last:null}),this.onSpeedToggle=()=>{},this.speedState=``,this.onRestart=()=>{},this.onLobby=()=>{},this.onPauseToggle=()=>{},this.settings={damageNumbers:!0,shake:!0,sfx:.7,music:.7},this.onSettings=()=>{},this.dmgLayer=$(`div`,`dmg-layer`,e),this.hudRoot=$(`div`,`hud`,e);let t=$(`div`,`xpbar`,this.hudRoot);this.xpFill=$(`div`,`xpfill`,t),this.levelLabel=$(`div`,`level`,t),this.timeLabel=$(`div`,`time`,this.hudRoot),this.killLabel=$(`div`,`kills`,this.hudRoot);let n=$(`button`,`pausebtn`,this.hudRoot,`Ⅱ`);n.title=`일시정지 (ESC)`,n.addEventListener(`click`,()=>this.onPauseToggle()),this.speedBtn=$(`button`,`speedbtn`,this.hudRoot,``),this.speedBtn.addEventListener(`click`,()=>this.onSpeedToggle()),this.loadoutRoot=$(`div`,`loadout`,this.hudRoot),this.hp=$(`div`,`hpbar`,this.hudRoot),this.hpFill=$(`div`,`hpfill`,this.hp),$(`div`,`hint`,this.hudRoot,Ee?`화면을 누른 채 끌어서 이동 · 공격은 자동`:`WASD / 방향키로 이동 · 공격은 자동 · ESC 일시정지`),Ee&&document.body.classList.add(`touch`),this.bossRoot=$(`div`,`bossbar`,this.hudRoot),this.bossName=$(`div`,`bossname`,this.bossRoot),this.bossFill=$(`div`,`bossfill`,$(`div`,`bosstrack`,this.bossRoot)),this.bossRoot.style.display=`none`,this.overlay=$(`div`,`overlay`,e),this.pauseRoot=$(`div`,`overlay`,e),this.showHud(!1),window.addEventListener(`resize`,()=>this.fit()),this.fit()}fit(){let e=Ee?Math.min(window.innerWidth/1080,window.innerHeight/600):Math.min(window.innerWidth/1280,window.innerHeight/720);this.root.style.setProperty(`--u`,`${Math.max(.4,Math.min(1.5,e)).toFixed(3)}px`)}showHud(e){this.hudRoot.style.display=e?``:`none`,e||this.boss(null)}setKeys(e){this.keyHandler&&window.removeEventListener(`keydown`,this.keyHandler),this.keyHandler=e,e&&window.addEventListener(`keydown`,e)}closeOverlay(){this.overlay.replaceChildren(),this.overlay.className=`overlay`,this.setKeys(null),this.autoPick=null}get overlayOpen(){return this.overlay.childElementCount>0}hud(e){this.xpFill.style.width=`${(e.xpRatio*100).toFixed(1)}%`;let t=Math.floor(e.time);e.level!==this.last.level&&(this.levelLabel.textContent=`Lv.${e.level}`),t!==this.last.time&&(this.timeLabel.textContent=rE(t)),e.kills!==this.last.kills&&(this.killLabel.textContent=`처치 ${e.kills}`),this.last={level:e.level,time:t,kills:e.kills}}hpBar(e,t,n){this.hp.style.transform=`translate(${e.toFixed(1)}px, ${t.toFixed(1)}px) translate(-50%, 0)`,this.hpFill.style.width=`${n*100}%`,this.hpFill.classList.toggle(`low`,n<.35)}loadout(e){this.loadoutRoot.replaceChildren();for(let t of D){let n=e[t.id];if(!n)continue;let r=!!t.evo&&n>=t.maxLevel,i=$(`div`,`slot ${t.kind}${r?` evo`:``}`,this.loadoutRoot);$(`img`,``,i).src=tE(t.id),$(`span`,``,i,r?`★`:String(n)),i.title=j(t,n)}}damage(e,t,n,r){if(!this.settings.damageNumbers)return;let i=this.dmgPool.find(e=>e.dataset.free===`1`);if(!i){if(this.dmgPool.length>=24)return;(i=$(`div`,`dmg`,this.dmgLayer)).addEventListener(`animationend`,()=>{i.dataset.free=`1`,i.style.display=`none`}),this.dmgPool.push(i)}i.dataset.free=`0`,i.textContent=String(n),i.className=r?`dmg big`:`dmg`,i.style.left=`${e+(Math.random()-.5)*18}px`,i.style.top=`${t}px`,i.style.display=`block`,i.style.animation=`none`,i.offsetWidth,i.style.animation=``}boss(e){let t=e?.name??``;t!==this.bossShown&&(this.bossShown=t,this.bossRoot.style.display=e?``:`none`,this.bossName.textContent=t),e&&(this.bossFill.style.width=`${(e.ratio*100).toFixed(1)}%`)}toast(e,t){this.hudRoot.querySelectorAll(`.toast`).forEach(e=>e.remove());let n=$(`div`,`toast`,this.hudRoot,e);n.style.setProperty(`--accent`,t),n.addEventListener(`animationend`,()=>n.remove())}lobby(t,n){let r=this.overlay.querySelector(`.tab-body`),i=r&&r.dataset.tab===this.lobbyTab?r.scrollTop:0;this.closeOverlay(),this.showHud(!1),this.overlay.className=`overlay lobby`;let a=e.find(e=>e.id===t.hero)??e[0],o=()=>this.lobby(t,n),s=$(`div`,`lobby-top`,this.overlay);$(`div`,`logo`,s,`마법 초원 서바이벌`);let c=$(`div`,`gold`,s);$(`span`,`coin`,c),$(`span`,``,c,t.gold.toLocaleString()),t.best.time>0&&$(`div`,`best`,s,`최고 기록  ${rE(t.best.time)} · Lv.${t.best.level} · 처치 ${t.best.kills}`);let l=$(`div`,this.lobbyTab===`perm`?`lobby-panel wide`:`lobby-panel`,this.overlay),u=$(`div`,`tabs`,l);for(let[e,t]of[[`hero`,`캐릭터`],[`skin`,`꾸미기`],[`perm`,`강화`],[`gacha`,`뽑기`]])$(`button`,e===this.lobbyTab?`tab on`:`tab`,u,t).addEventListener(`click`,()=>{this.lobbyTab=e,o()});let d=$(`button`,`tab gear`,u);d.title=`설정`,d.setAttribute(`aria-label`,`설정`),d.innerHTML=nE,d.addEventListener(`click`,()=>this.settingsMenu(n));let f=$(`div`,`tab-body`,l);this.lobbyTab===`hero`?this.heroTab(f,a,n,t):this.lobbyTab===`skin`?this.skinTab(f,a,n):this.lobbyTab===`perm`?this.permTab(f,t,n,o):this.gachaTab(f,t,n,o),f.dataset.tab=this.lobbyTab,f.scrollTop=i;let p=$(`div`,`lobby-bottom`,this.overlay),m=$(`div`,`map-pick`,p);$(`div`,`map-label`,m,`맵`);for(let e of Cb){let r=$(`button`,e.id===t.map?`map-chip on`:`map-chip`,m,e.name);r.style.setProperty(`--accent`,e.ground.base),r.addEventListener(`click`,()=>n.onMap(e.id))}let h=$(`button`,`start`,p);$(`div`,`start-title`,h,`출전`),$(`div`,`start-sub`,h,Ee?a.name:`${a.name} · Enter`),h.addEventListener(`click`,()=>n.onStart()),this.setKeys(e=>{e.key===`Enter`&&!this.pauseRoot.childElementCount&&!(e.target instanceof HTMLTextAreaElement)&&n.onStart()})}heroTab(t,n,r,i){let a=(e,t,n=!1)=>{let r=$(`div`,n?`weapons named`:`weapons`,t),a=ue(i.tree,e.id).complete;for(let t of k(e.id,!0)){let i=t.id===e.weapon?`start-weapon`:t.ultimate?a?`ultimate`:`ultimate locked`:``,o=n?$(`div`,`weapon`,r):r,s=$(`img`,i,o);s.src=tE(t.id),s.title=t.ultimate?a?`궁극기: ${t.name}`:`궁극기: ${t.name} (강화 지도에서 ${e.name} 가지의 기본 칸을 전부 찍으면 해금)`:t.name,n&&$(`span`,``,o,t.ultimate&&!a?`잠김`:t.name)}};if(Ee){let i=$(`div`,`hero-chips`,t);for(let t of e)$(`button`,t===n?`hero-chip on`:`hero-chip`,i,t.name).addEventListener(`click`,()=>r.onHero(t.id));let o=$(`div`,`hero-card`,t);$(`div`,`name`,o,n.name),$(`div`,`desc`,o,n.desc),$(`div`,`bonus`,o,n.bonus),a(n,o,!0)}else for(let i of e){let e=$(`button`,i===n?`hero-row on`:`hero-row`,t),o=$(`div`,`hero-text`,e);$(`div`,`name`,o,i.name),$(`div`,`desc`,o,i.desc),$(`div`,`bonus`,o,i.bonus),a(i,e),e.addEventListener(`click`,()=>r.onHero(i.id))}this.statSummary(t,n,i)}statSummary(e,t,n){let r={...x},i=de(n.tree,r,n.relics,t.id),a=e=>Math.round(e*100),o=[[`피해`,`+${a(r.damageMul-1)}%`,r.damageMul>1],[`쿨타임`,`−${a(1-r.cooldownMul)}%`,r.cooldownMul<1],[`치명타 확률`,`${a(r.crit)}%`,r.crit>x.crit],[`치명타 피해`,`${a(r.critMul)}%`,r.critMul>x.critMul],[`최대 체력`,`+${r.maxHp-x.maxHp}`,r.maxHp>x.maxHp],[`받는 피해`,`−${a(r.armor)}%`,r.armor>0],[`체력 재생`,`+${Math.round(r.regen*100)/100}/초`,r.regen>0],[`이동 속도`,`+${a(r.speed/x.speed-1)}%`,r.speed>x.speed],[`공격 범위`,`+${a(i.area-1)}%`,i.area>1],[`획득 범위`,`+${a(r.pickup/x.pickup-1)}%`,r.pickup>x.pickup],[`경험치`,`+${a(i.xpMul-1)}%`,i.xpMul>1],[`골드`,`+${a(i.goldMul-1)}%`,i.goldMul>1]],s=le(t.id),c=s.filter(e=>n.tree.includes(e.id)).length,l=g.reduce((e,t)=>e+Math.min(3,n.relics[t.id]??0),0),u=$(`div`,`stat-box`,e),d=$(`div`,`stat-head`,u);$(`span`,``,d,`내 능력치`),$(`span`,`sub`,d,`강화 ${c} / ${s.length}칸 · 유물 ${l} / ${g.length*3}`);let f=$(`div`,`stat-grid`,u);for(let[e,t,n]of o){let r=$(`div`,n?`stat on`:`stat`,f);$(`span`,`label`,r,e),$(`span`,`value`,r,n||e.startsWith(`치명타`)?t:`-`)}}skinTab(e,a,s){let l=s.getSkin(a.id),u=e=>s.onSkin({...l,...e}),d=(t,n,r,i,a,o,s)=>{let c=$(`div`,`skin-box`,e);$(`div`,`skin-title`,c,t);let l=$(`div`,`picker`,c),d=e=>u({[i]:(r+e+n.length)%n.length});$(`button`,`arrow`,l,`◀`).addEventListener(`click`,()=>d(-1));let f=$(`div`,`picker-mid`,l);$(`div`,`picker-name`,f,n[r]),$(`div`,`picker-count`,f,`디자인 ${r+1} / ${n.length}`),$(`button`,`arrow`,l,`▶`).addEventListener(`click`,()=>d(1));let p=$(`div`,`colors`,c);a.forEach((e,t)=>{let n=$(`button`,`swatch${t===o?` on`:``}`,p);n.style.background=e.color,n.title=e.name,n.addEventListener(`click`,()=>u({[s]:t}))}),$(`div`,`color-name`,c,`색상: ${a[o].name}`)};d(`의상`,t[a.id].map(e=>e.name),l.design,`design`,r[a.id].map(e=>({name:e.name,color:e.primary})),l.color,`color`),d(`무기`,n[a.id].map(e=>e.name),l.weapon,`weapon`,i[a.id].map(e=>({name:e.name,color:e.swatch})),l.weaponColor,`weaponColor`);let f=c[a.id],p=$(`div`,`skin-box`,e);$(`div`,`skin-title`,p,`스킬 이펙트`);let m=$(`div`,`skill-row`,p);f.forEach((e,t)=>{let n=$(`button`,t===l.skill?`skill-chip on`:`skill-chip`,m),r=$(`span`,`dots`,n);for(let t of[e.color??a.look.itemGlow??`#8fe6f0`,e.accent,e.mote??e.accent])$(`i`,``,r).style.background=t;$(`span`,`name`,n,e.name),n.addEventListener(`click`,()=>u({skill:t}))}),$(`div`,`color-name`,p,(f[l.skill]??f[0]).desc);let h=$(`div`,`skin-box`,e);$(`div`,`skin-title`,h,`오라`);let g=$(`div`,`aura-row`,h);o.forEach((e,t)=>{let n=$(`button`,t===l.aura?`aura-chip on`:`aura-chip`,g),r=$(`i`,e?``:`none`,n);e&&(r.style.background=`radial-gradient(circle, ${e.accent} 0 30%, ${e.color} 60%)`),$(`span`,``,n,e?e.name:`없음`),n.addEventListener(`click`,()=>u({aura:t}))}),$(`div`,`skin-note`,e,`${a.name}의 스킨입니다. 스킬 이펙트와 오라는 모양만 바꾸고 성능은 같습니다.`)}permTab(e,t,n,r){e.classList.add(`tree-body`),hT(e,t,e=>{n.onBuy(e)?(L.sfx(`buy`),r()):L.sfx(`deny`)})}gachaTab(e,t,n,r){let i=$(`div`,`gacha-banner`,e);$(`div`,`gacha-title`,i,`유물 상자 뽑기`),$(`div`,`gacha-rates`,i,Object.keys(d).map(e=>`${d[e].name} ${Math.round(d[e].rate*100)}%`).join(` · `)),$(`div`,`gacha-rates`,i,`같은 유물을 다시 뽑으면 한 단계씩 강해집니다 (최대 3단계)`),$(`div`,`gacha-pity`,i,`영웅 이상 확정까지 ${f.pityEpic-t.pity.epic}회 · 전설 확정까지 ${f.pityLegend-t.pity.legend}회`);let a=$(`div`,`gacha-buttons`,e),o=(e,i,o)=>{let s=$(`button`,`buy big`,a);$(`div`,``,s,o);let c=$(`div`,`price`,s);$(`span`,`coin`,c),$(`span`,``,c,i.toLocaleString()),s.disabled=t.gold<i,s.addEventListener(`click`,()=>{let t=n.onPull(e);if(t){this.lastPull=t,L.sfx(`pull`);let e=Math.max(...t.map(e=>Object.keys(d).indexOf(e.relic.rarity)));setTimeout(()=>L.sfx(`reveal${Math.max(0,Math.min(3,e))}`),420),r()}})};if(o(1,f.cost,`1회 뽑기`),o(10,f.cost10,`10회 뽑기`),this.lastPull.length){let t=$(`div`,`pull-grid`,e);this.lastPull.forEach((e,n)=>{let r=d[e.relic.rarity],i=$(`div`,`pull-card ${e.relic.rarity}`,t);i.style.setProperty(`--accent`,r.color),i.style.animationDelay=`${n*110}ms`,$(`div`,`pull-rarity`,i,r.name),$(`div`,`pull-icon relic`,i),$(`div`,`pull-name`,i,e.relic.name),$(`div`,e.isNew?`pull-tag new`:`pull-tag`,i,e.isNew?e.level===1?`NEW`:`Lv.${e.level}`:`최대 · +${e.refund}`)})}$(`div`,`skin-title`,e,`유물  ${g.reduce((e,n)=>e+Math.min(3,t.relics[n.id]??0),0)} / ${g.length*3}`);for(let n of Object.keys(d)){let r=d[n],i=$(`div`,`relic-head`,e,r.name);i.style.color=r.color;let a=$(`div`,`relics`,e);for(let e of g.filter(e=>e.rarity===n)){let n=Math.min(3,t.relics[e.id]??0),i=$(`div`,n?`relic`:`relic none`,a);i.style.setProperty(`--accent`,r.color);let o=$(`span`,`pips`,$(`div`,`name`,i,e.name));for(let e=0;e<3;e++)$(`i`,e<n?`on`:``,o);$(`div`,`desc`,i,n?v(e,n):`${v(e)} (미보유)`)}}}levelUp(e,t,n,r=0,i=()=>{}){this.closeOverlay(),this.overlay.className=`overlay dim levelup`,$(`h1`,`title`,this.overlay,`LEVEL UP!`),$(`p`,`subtitle`,this.overlay,`Lv.${e} · 강화를 하나 고르세요 (클릭 또는 숫자 키)`);let a=$(`div`,t.length>3?`cards four`:`cards`,this.overlay),o=e=>{this.closeOverlay(),n(e)};t.forEach((e,t)=>{let n=!!e.def.evo&&e.cur+1>=e.def.maxLevel,r=$(`button`,n?`card evo`:`card`,a);r.style.setProperty(`--accent`,n?`#ffd34d`:e.def.color),r.style.animationDelay=`${t*60}ms`,$(`div`,`kind`,r,e.def.kind===`weapon`?`무기`:`패시브`);let i=$(`div`,`halo`,r);$(`img`,``,i).src=tE(e.def.id),$(`div`,`name`,r,j(e.def,e.cur+1)),$(`div`,e.cur===0||n?`lv new`:`lv`,r,n?`★ ${e.def.name} 진화!`:e.cur===0?`신규!`:`Lv.${e.cur} → Lv.${e.cur+1}`),$(`div`,`desc`,r,A(e.def,e.cur+1)),$(`div`,`key`,r,`[ ${t+1} ]`),r.addEventListener(`click`,()=>o(e.def.id))}),r>0&&$(`button`,`btn reroll`,this.overlay,`다시 뽑기 (R) · 남은 횟수 ${r}`).addEventListener(`click`,i),this.autoPick=()=>o(t[0].def.id),this.setKeys(e=>{let n=Number(e.key);n>=1&&n<=t.length&&o(t[n-1].def.id),r>0&&(e.key===`r`||e.key===`R`)&&i()})}settingsMenu(e){let t=this.pauseRoot,n=()=>{t.replaceChildren(),t.className=`overlay`};t.replaceChildren(),t.className=`overlay dim settings`,$(`h1`,`title`,t,`설정`),this.soundSliders(t);let r=$(`div`,`buttons column`,t);$(`button`,`btn`,r,`저장 내보내기 · 불러오기`).addEventListener(`click`,()=>this.saveMenu(e)),Ee&&!document.fullscreenElement&&document.documentElement.requestFullscreen&&$(`button`,`btn`,r,`전체 화면`).addEventListener(`click`,async()=>{try{await document.documentElement.requestFullscreen(),await screen.orientation.lock?.(`landscape`)}catch{}n()}),$(`button`,`btn primary`,r,`닫기`).addEventListener(`click`,n),$(`p`,`build`,t,`버전 2026-12-29 12:44`)}saveMenu(e){let t=this.pauseRoot,n=()=>{t.replaceChildren(),t.className=`overlay`};t.replaceChildren(),t.className=`overlay dim savemenu`,$(`h1`,`title`,t,`저장 관리`);let r=$(`div`,`save-box`,t),i=$(`div`,`save-part`,r);$(`div`,`save-head`,i,`내보내기`),$(`div`,`save-desc`,i,`아래 코드를 복사해 두면 백업이 되고, 다른 기기에 붙여 넣으면 지금 기록이 그대로 옮겨집니다.`);let a=$(`textarea`,`save-code`,i);a.readOnly=!0,a.value=e.exportCode(),a.addEventListener(`focus`,()=>a.select());let o=$(`div`,`buttons`,i),s=$(`button`,`btn primary`,o,`코드 복사`);s.addEventListener(`click`,async()=>{a.select();try{await navigator.clipboard.writeText(a.value)}catch{document.execCommand(`copy`)}s.textContent=`복사했습니다`}),$(`button`,`btn`,o,`파일로 저장`).addEventListener(`click`,()=>{let e=document.createElement(`a`);e.href=URL.createObjectURL(new Blob([a.value],{type:`text/plain`})),e.download=`magic-meadow-save-${new Date().toISOString().slice(0,10)}.txt`,e.click(),URL.revokeObjectURL(e.href)});let c=$(`div`,`save-part`,r);$(`div`,`save-head`,c,`불러오기`),$(`div`,`save-desc warn`,c,`코드를 붙여 넣고 불러오면 이 기기의 현재 기록(골드, 강화, 스킨, 유물)을 통째로 덮어씁니다.`);let l=$(`textarea`,`save-code`,c);l.placeholder=`여기에 저장 코드를 붙여 넣으세요`;let u=$(`div`,`save-msg`,c),d=$(`div`,`buttons`,c),f=$(`button`,`btn primary`,d,`코드로 불러오기`),p=!1;l.addEventListener(`input`,()=>{p=!1,f.textContent=`코드로 불러오기`,u.textContent=``}),f.addEventListener(`click`,()=>{if(!l.value.trim()){u.textContent=`먼저 코드를 붙여 넣어 주세요.`;return}if(!p){p=!0,f.textContent=`정말 덮어쓰기`,u.textContent=`한 번 더 누르면 현재 기록을 덮어씁니다.`;return}let t=e.onImport(l.value);t.ok?n():(p=!1,f.textContent=`코드로 불러오기`,u.textContent=t.error)});let m=$(`input`,`save-file`,d);m.type=`file`,m.accept=`.txt,text/plain`,m.addEventListener(`change`,async()=>{let e=m.files?.[0];e&&(l.value=(await e.text()).trim(),l.dispatchEvent(new Event(`input`)))}),$(`button`,`btn`,d,`파일에서 가져오기`).addEventListener(`click`,()=>m.click()),$(`button`,`btn`,t,`닫기`).addEventListener(`click`,n)}soundSliders(e){let t=$(`div`,`sound`,e),n=(e,n)=>{let r=$(`label`,`sound-row`,t);$(`span`,`sound-name`,r,e);let i=$(`input`,`sound-range`,r);i.type=`range`,i.min=`0`,i.max=`100`,i.step=`1`,i.value=String(Math.round(this.settings[n]*100));let a=$(`span`,`sound-value`,r,i.value);i.addEventListener(`input`,()=>{this.settings[n]=Number(i.value)/100,a.textContent=i.value,this.onSettings()}),n===`sfx`&&i.addEventListener(`change`,()=>L.sfx(`pick`))};n(`효과음`,`sfx`),n(`배경음`,`music`)}pause(e){if(this.pauseRoot.replaceChildren(),this.pauseRoot.className=e?`overlay dim pause`:`overlay`,!e)return;let t=$(`div`,`pause-card`,this.pauseRoot);$(`h1`,`title`,t,`일시정지`);let n=$(`div`,`pause-buttons`,t);$(`button`,`btn primary`,n,Ee?`계속하기`:`계속하기 (ESC)`).addEventListener(`click`,()=>this.onPauseToggle());let r=$(`div`,`pause-row`,n);$(`button`,`btn`,r,`다시 시작`).addEventListener(`click`,()=>this.onRestart()),$(`button`,`btn`,r,`로비로`).addEventListener(`click`,()=>this.onLobby()),$(`div`,`pause-label`,t,`화면 효과`);let i=$(`div`,`toggles`,t),a=(e,t)=>{$(`button`,this.settings[t]?`toggle on`:`toggle`,i,`${e} ${this.settings[t]?`켜짐`:`꺼짐`}`).addEventListener(`click`,()=>{this.settings[t]=!this.settings[t],this.onSettings(),this.pause(!0)})};a(`피해 숫자`,`damageNumbers`),a(`화면 흔들림`,`shake`),$(`div`,`pause-label`,t,`소리`),this.soundSliders(t),$(`p`,`pause-note`,t,`나가도 지금까지 번 골드는 받습니다`)}gameOver(e){let{records:t,last:n}=this.history();this.closeOverlay(),this.overlay.className=`overlay dim gameover`,$(`h1`,`title`,this.overlay,`GAME OVER`);let r=$(`div`,`result-table`,this.overlay),i=(i,a,o,s)=>{let c=Math.floor(e[a]),l=t[a],u=$(`div`,`result-row`,r);if($(`div`,`label`,u,i),$(`div`,a===`gold`?`value coins`:`value`,u,a===`gold`?`+${o(c)}`:o(c)),l>0&&c>l)$(`div`,`delta record`,u,`신기록!`);else if(n){let e=c-n[a];$(`div`,e>0?`delta up`:e<0?`delta down`:`delta`,u,e===0?`지난 판과 같음`:`지난 판보다 ${e>0?`+`:`−`}${s(Math.abs(e))}`)}else $(`div`,`delta`,u,``);$(`div`,`best`,u,l>0?`최고 ${o(Math.max(l,c))}`:`첫 기록`)},a=e=>e.toLocaleString();i(`생존 시간`,`time`,rE,rE),i(`레벨`,`level`,e=>`Lv.${e}`,a),i(`처치`,`kills`,a,a),i(`골드`,`gold`,a,a);let o=$(`div`,`buttons`,this.overlay);$(`button`,`btn primary`,o,`다시 하기 (R)`).addEventListener(`click`,()=>this.onRestart()),$(`button`,`btn`,o,`로비로 (Enter)`).addEventListener(`click`,()=>this.onLobby()),this.setKeys(e=>{(e.key===`r`||e.key===`R`)&&this.onRestart(),e.key===`Enter`&&this.onLobby()})}},aE=new S5(document.getElementById(`app`)),oE=new iE(document.getElementById(`ui`)),sE=new Set;window.addEventListener(`keydown`,e=>{sE.add(e.code),(e.code===`Escape`||e.code===`KeyP`)&&nD()}),window.addEventListener(`keyup`,e=>sE.delete(e.code)),window.addEventListener(`blur`,()=>{sE.clear(),tD()&&!hE&&nD()});var cE={id:-1,ox:0,oy:0,x:0,y:0},lE=56,uE=document.createElement(`div`),dE=document.createElement(`div`);uE.className=`stick-base`,dE.className=`stick-knob`,uE.appendChild(dE),document.getElementById(`ui`).appendChild(uE);function fE(){cE.id=-1,uE.style.display=`none`}if(Ee){aE.renderer.domElement.addEventListener(`pointerdown`,e=>{cE.id!==-1||!mE||mE.dead||hE||(cE.id=e.pointerId,cE.ox=cE.x=e.clientX,cE.oy=cE.y=e.clientY,uE.style.display=`block`,uE.style.left=`${e.clientX}px`,uE.style.top=`${e.clientY}px`,dE.style.transform=`translate(-50%, -50%)`)}),window.addEventListener(`pointermove`,e=>{if(e.pointerId!==cE.id)return;cE.x=e.clientX,cE.y=e.clientY;let t=cE.x-cE.ox,n=cE.y-cE.oy,r=Math.min(1,lE/(Math.hypot(t,n)||1));dE.style.transform=`translate(calc(-50% + ${t*r}px), calc(-50% + ${n*r}px))`});let e=e=>{e.pointerId===cE.id&&fE()};window.addEventListener(`pointerup`,e),window.addEventListener(`pointercancel`,e),document.addEventListener(`contextmenu`,e=>e.preventDefault())}function pE(){if(cE.id!==-1){let e=cE.x-cE.ox,t=cE.y-cE.oy;return Math.hypot(e,t)<10?{x:0,y:0}:{x:e,y:t}}let e=(...e)=>e.some(e=>sE.has(e));return{x:+!!e(`KeyD`,`ArrowRight`)-!!e(`KeyA`,`ArrowLeft`),y:+!!e(`KeyS`,`ArrowDown`)-!!e(`KeyW`,`ArrowUp`)}}for(let e of[`pointerdown`,`keydown`])window.addEventListener(e,()=>L.unlock(),!0);document.getElementById(`ui`).addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&!t.classList.contains(`buy`)&&L.sfx(`click`)});var mE=null,hE=!1,gE=!1,_E=null,vE=()=>e.find(e=>e.id===z.hero)??e[0],yE=null,bE=()=>yE??lt(z.hero);function xE(){if(EE(),!_E){let e=dT();_E={group:e.group,model:null,idle:0,time:0,top:e.top,update:e.update}}aE.scene.add(_E.group),L.music(`lobby`),CE(),wE(),SE()}function SE(){oE.lobby(z,{getSkin:bE,onHero:e=>{z.hero=e,yE=null,ct(),CE(),SE()},onSkin:e=>{(function(e,t){z.skins[e]=t,ct()})(z.hero,e),CE(),SE()},onPull:e=>{let t=e>=10?f.cost10:f.cost*e;if(z.gold<t)return null;z.gold-=t;let n=Array.from({length:e},()=>b(z));return z.gold+=n.reduce((e,t)=>e+t.refund,0),ct(),n},onBuy:e=>{let t=F(e);return!t||!ce(z.tree,t)||z.gold<t.cost?!1:(z.gold-=t.cost,z.tree.push(e),ct(),!0)},onStart:TE,onMap:e=>{z.map=e,ct(),aE.setTheme(wb(e)),SE()},exportCode:dt,onImport:e=>{let t=ft(e);return t.ok&&(yE=null,oE.settings=z.settings,aE.shakeEnabled=z.settings.shake,L.setVolumes(z.settings.sfx,z.settings.music),CE(),SE()),t}})}function CE(){if(!_E)return;_E.model&&_E.group.remove(_E.model.root);let e=vE(),t=u(e,bE());_E.model=g7(pw(e.id,t.look,t.design),t.aura),_E.model.root.position.y=_E.top,_E.model.root.rotation.y=.35,_E.group.add(_E.model.root),_E.model.attack()}function wE(){if(!_E||mE)return;let e=Math.max(1,1.5/(window.innerWidth/window.innerHeight));aE.setView([0,2*e,5.7*e]),aE.setFocus(1.35*e,0,!0,1.2)}window.addEventListener(`resize`,wE);function TE(){EE(),yE=null,_E&&aE.scene.remove(_E.group);let e=vE();gE=hE=!1,oE.closeOverlay(),oE.pause(!1),oE.showHud(!0),L.sfx(`start`),L.music(`battle`),mE=new uT(aE,oE,e,u(e,lt(e.id)),z.tree,z.relics)}function EE(){mE&&(eD(mE.summary()),mE.dispose(),mE=null,hE=!1,oE.pause(!1),oE.showHud(!1))}function eD(e){if(gE)return;gE=!0,z.gold+=e.gold,e.time>z.best.time&&(z.best={time:Math.floor(e.time),kills:e.kills,level:e.level});let t=z.records;z.records={time:Math.max(t.time,Math.floor(e.time)),kills:Math.max(t.kills,e.kills),level:Math.max(t.level,e.level),gold:Math.max(t.gold,e.gold)},z.last={time:Math.floor(e.time),kills:e.kills,level:e.level,gold:e.gold},ct()}var tD=()=>!!mE&&!mE.dead&&!mE.paused&&!oE.overlayOpen;function nD(){fE(),hE?(hE=!1,oE.pause(!1)):tD()&&(hE=!0,oE.pause(!0))}oE.settings=z.settings,aE.shakeEnabled=z.settings.shake,L.setVolumes(z.settings.sfx,z.settings.music),oE.onSettings=()=>{aE.shakeEnabled=z.settings.shake,L.setVolumes(z.settings.sfx,z.settings.music),ct()},oE.history=()=>({records:z.records,last:z.last}),oE.onSpeedToggle=()=>{z.settings.fast=!z.settings.fast,ct()},oE.onPauseToggle=nD,oE.onRestart=TE,oE.onLobby=xE;var rD=300;function iD(e,t){if(mE&&!hE){let n=!cD&&!mE.dead&&mE.elapsed<rD;oE.speed(n,z.settings.fast);for(let r=0;r<(n&&z.settings.fast?2:1);r++){let n=mE.dead;mE.update(e,t),mE.dead&&!n&&eD(mE.summary())}}_E&&!mE&&_E.model&&(_E.model.update(e,!1),_E.update(e),_E.time+=e,_E.model.root.rotation.y=.3+Math.sin(_E.time*.45)*.28,_E.idle+=e,_E.idle>3.2&&(_E.idle=0,_E.model.attack()))}var aD=document.createElement(`div`);aD.className=`fps`,document.getElementById(`ui`).appendChild(aD);var oD=performance.now(),sD=!1,cD=new URLSearchParams(location.search).has(`sim`)?(()=>{let e=ve(),t=[],n=new Se(e.length),r=-1,i=0,a=()=>{if(++r>=e.length){EE(),n.draw(t);return}let i=e[r];z.hero=i.hero,z.tree=i.tree,z.relics=i.relics,TE(),L.music(null)};L.setVolumes(0,0);let o=o=>{let s=performance.now()+o;if(r<0)sD&&a();else{for(;r<e.length&&mE&&performance.now()<s;){mE.paused&&oE.autoPick&&oE.autoPick(),iD(1/60,mE.botMove());let n=mE.summary();(mE.dead||n.time>=ge)&&(t.push({hero:e[r].hero,time:n.time,level:n.level,kills:n.kills,gold:n.gold,survived:!mE.dead}),a())}if(mE&&performance.now()-i>500){i=performance.now();let a=mE.summary();n.draw(t,{hero:e[r].hero,time:a.time,level:a.level})}}},s=new MessageChannel,c=0,l=()=>{c=performance.now(),r<e.length&&(o(40),setTimeout(()=>s.port2.postMessage(0),0))};return s.port1.onmessage=l,s.port2.postMessage(0),setInterval(()=>{r<e.length&&performance.now()-c>1500&&(o(600),c=performance.now())},1e3),n.draw(t),{rows:t,cases:e,get done(){return r>=e.length}}})():null;function lD(e){let t=(e-oD)/1e3,n=Math.min(.05,t);oD=e,aE.trackPerformance(t),aE.fps&&aD.dataset.fps!==String(aE.fps)&&(aD.dataset.fps=String(aE.fps),aD.textContent=`${aE.fps} FPS`),cD||(iD(n,pE()),aE.render(n)),requestAnimationFrame(lD)}aE.setTheme(wb(z.map)),xE(),requestAnimationFrame(lD),async function(){let t=new y7,n=`./models/`,r=async e=>{try{let n=await fetch(e,{method:`HEAD`});return!n.ok||(n.headers.get(`content-type`)??``).includes(`text/html`)?null:(await t.loadAsync(e)).scene}catch{return null}},i=[];for(let t of e)(gC[t.id]??[``]).forEach((e,a)=>{i.push(r(`${n}${t.id}${e?`-${e}`:``}.glb`).then(e=>{let n=e&&cw(e,wC[`${t.id}:${a}`]??{});n&&iw.set(`${t.id}:${a}`,n)}))});let a=new Set(Object.values(_C).flat().flatMap(e=>[e.main,e.off??``]).filter(Boolean));for(let e of a)i.push(r(`${n}weapons/${e}.glb`).then(t=>{let n=t&&Tb(sw(t).map(e=>ow(e,`weapon`).g),!1);n&&aw.set(e,n.translate(...vC[e]??[0,0,0]))}));return await Promise.all(i),iw.size}().then(e=>{sD=!0,e&&!mE&&CE()}),`serviceWorker`in navigator&&navigator.serviceWorker.register(`./sw.js`).catch(()=>{}),window.__app={get game(){return mE},get lobbyHero(){return _E?.model?.root??null},stage:aE,audio:L,save:z,heroes:e,start:e=>{z.hero=e,TE()},lobby:xE,togglePause:nD,sim:cD,simSummary:xe,advance(e,t=!0,n=!1,r=!0){hE&&nD();for(let r=0;r<e*60;r++){if(mE?.paused&&oE.autoPick){if(n)break;oE.autoPick()}if(mE?.dead)break;iD(1/60,t&&mE?mE.botMove():{x:0,y:0})}r&&aE.render(1/60)}};