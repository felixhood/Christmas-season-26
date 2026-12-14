const $ = (id) => document.getElementById(id);
const fromName = $('fromName'), toName = $('toName'), wishMessage = $('wishMessage');
const card = $('greetingCard');
let currentStyle = 'evergreen';
const styleNames = {evergreen:'Evergreen',gold:'Golden Hour',noel:'Noël',midnight:'Midnight',ivory:'Winter Ivory',berry:'Berry Velvet'};
const defaults = {
  evergreen:'May this Christmas bring you peace, renewed hope and beautiful moments with the people who matter most. Wishing you joy today and throughout the New Year.',
  gold:'May the light of Christmas fill your home with warmth, your heart with gratitude and the New Year with fresh opportunities. Season’s greetings!',
  noel:'Wishing you a beautiful Christmas filled with laughter, kindness and the company of those you hold dear. May peace and goodwill follow you into the New Year.',
  midnight:'May the quiet wonder of this season remind us of what matters most: hope, kindness and togetherness. Wishing you peace this Christmas and always.',
  ivory:'Sending warm wishes for a peaceful Christmas and a New Year filled with meaningful moments, good health, new possibilities and lasting happiness.',
  berry:'May your days be merry, your home be filled with laughter and your heart be surrounded by love. Wishing you a joyful Christmas and a bright New Year.'
};
function updateCard(){
  const recipient = toName.value.trim();
  $('previewTo').textContent = recipient ? `A special greeting to ${recipient}` : 'A warm greeting to you';
  $('previewMessage').textContent = wishMessage.value.trim() || 'Wishing you peace, joy and every good thing this Christmas.';
  $('previewFrom').textContent = fromName.value.trim() ? `With warm wishes, ${fromName.value.trim()}` : 'With warm wishes';
  $('charCount').textContent = wishMessage.value.length;
  card.className = `greeting-card theme-${currentStyle}`;
}
[fromName,toName,wishMessage].forEach(el=>el.addEventListener('input',updateCard));
$('refreshCard').addEventListener('click',()=>{updateCard();showToast('Your Christmas card has been updated.');});
document.querySelectorAll('.style-chip').forEach(btn=>btn.addEventListener('click',()=>{
  currentStyle=btn.dataset.style;
  document.querySelectorAll('.style-chip').forEach(b=>b.classList.toggle('active',b===btn));
  document.querySelectorAll('.template-card').forEach(b=>b.classList.toggle('selected',b.dataset.template===currentStyle));
  updateCard();
}));
document.querySelectorAll('.template-card').forEach(btn=>btn.addEventListener('click',()=>{
  currentStyle=btn.dataset.template;
  document.querySelectorAll('.style-chip').forEach(b=>b.classList.toggle('active',b.dataset.style===currentStyle));
  document.querySelectorAll('.template-card').forEach(b=>b.classList.toggle('selected',b===btn));
  updateCard(); $('create').scrollIntoView({behavior:'smooth'});
}));
function cardData(){return {from:fromName.value.trim(),to:toName.value.trim(),message:wishMessage.value.trim(),style:currentStyle};}
function shareUrl(){
  const u=new URL(location.href);
  const d=cardData();
  u.search='';u.searchParams.set('from',d.from);u.searchParams.set('to',d.to);u.searchParams.set('message',d.message);u.searchParams.set('style',d.style);
  return u.toString();
}
function shareText(){const d=cardData();return `${d.to?`Dear ${d.to},\n\n`:''}${d.message}\n\n${d.from?`With warm wishes, ${d.from}\n`:''}Merry Christmas 2026! 🎄\n\nCreate your own greeting: ${shareUrl()}`;}
$('shareCard').addEventListener('click',async()=>{
  const text=shareText(), url=shareUrl();
  if(navigator.share){try{await navigator.share({title:'A Christmas greeting for you',text,url});showToast('Your sharing options are ready.');}catch(e){}}
  else {try{await navigator.clipboard.writeText(text);showToast('Greeting copied. Paste it into WhatsApp or email.');}catch(e){showToast('Copy this page link from your browser to share it.');}}
});
function drawCard(){
  const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=1400;
  const ctx=canvas.getContext('2d');const palettes={
    evergreen:['#1a563f','#08271f','#e8d39a'],gold:['#ecdba9','#ad813b','#4a3518'],noel:['#a53e48','#5c1727','#f3dfc2'],
    midnight:['#38577e','#111e38','#e8d9ae'],ivory:['#fffdf5','#ddd3c0','#46594b'],berry:['#8e405b','#42182f','#f1d9c2']};
  const [a,b,g]=palettes[currentStyle];const grad=ctx.createLinearGradient(0,0,1200,1400);grad.addColorStop(0,a);grad.addColorStop(1,b);ctx.fillStyle=grad;ctx.fillRect(0,0,1200,1400);
  ctx.strokeStyle=g;ctx.globalAlpha=.75;ctx.lineWidth=3;ctx.strokeRect(35,35,1130,1330);ctx.globalAlpha=.35;ctx.lineWidth=1;ctx.strokeRect(52,52,1096,1296);ctx.globalAlpha=1;
  ctx.fillStyle=g;ctx.textAlign='center';ctx.font='500 28px Georgia';ctx.letterSpacing='7px';ctx.fillText('A SEASON OF JOY & PEACE',600,190);
  ctx.font='100px Georgia';ctx.fillText(currentStyle==='noel'?'❄':currentStyle==='ivory'?'❋':'✳',600,355);
  ctx.font='30px Arial';ctx.fillText(toName.value.trim()?`A special greeting to ${toName.value.trim()}`:'A warm greeting to you',600,445);
  ctx.font='500 130px Georgia';ctx.fillText(currentStyle==='noel'?'Joyeux Noël':currentStyle==='gold'?"Season's Greetings":currentStyle==='midnight'?'Peace on Earth':currentStyle==='ivory'?'Warmest Wishes':currentStyle==='berry'?'Joy to the World':'Merry Christmas',600,590);
  const msg=wishMessage.value.trim()||'Wishing you peace, joy and every good thing this Christmas.';
  ctx.font='34px Georgia';const words=msg.split(/\s+/);let lines=[],line='';for(const word of words){const test=line?line+' '+word:word;if(ctx.measureText(test).width>850&&line){lines.push(line);line=word;}else line=test;}if(line)lines.push(line);
  let y=730;lines.slice(0,5).forEach(l=>{ctx.fillText(l,600,y);y+=55;});
  ctx.font='38px Georgia';ctx.fillText('✦',600,y+45);ctx.font='30px Arial';ctx.fillText(fromName.value.trim()?`With warm wishes, ${fromName.value.trim()}`:'With warm wishes',600,y+110);
  ctx.font='24px Arial';ctx.letterSpacing='9px';ctx.fillText('2 0 2 6',600,1240);
  return canvas;
}
$('downloadCard').addEventListener('click',()=>{const c=drawCard();const a=document.createElement('a');a.download='evergreen-christmas-greeting.png';a.href=c.toDataURL('image/png');a.click();showToast('Your greeting card has been downloaded.');});
function showToast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>t.classList.remove('show'),3000);}
$('menuToggle').addEventListener('click',()=>$('menuToggle').closest('.site-header').classList.toggle('nav-open'));
document.querySelectorAll('.desktop-nav a').forEach(a=>a.addEventListener('click',()=>$('menuToggle').closest('.site-header').classList.remove('nav-open')));

// Local MP3 playlist bundled in assets/music for GitHub Pages.
const tracks=[
 {name:'Jingle Bells',mood:'Christmas classic',src:'assets/music/jingle-bells.mp3'},
 {name:'Merry Christmas Wishes',mood:'Festive greetings',src:'assets/music/merry-christmas-wishes.mp3'},
 {name:'Joy to the World',mood:'Christmas carol',src:'assets/music/joy-to-the-world.mp3'}
];
const musicAudio=$('musicAudio');
let trackIndex=0,playing=false;
musicAudio.src=tracks[0].src;
musicAudio.volume=Number($('volume').value)/100;
function setTrack(index,autoplay=false){
  trackIndex=index;const tr=tracks[index];musicAudio.src=tr.src;
  $('trackName').textContent=tr.name;$('trackMood').textContent=tr.mood;
  document.querySelectorAll('.track').forEach((btn,i)=>btn.classList.toggle('active',i===index));
  if(autoplay)playMusic();else{musicAudio.pause();playing=false;$('playButton').textContent='▶';$('playStatus').textContent='READY';$('equaliser').classList.remove('playing');}
}
async function playMusic(){
  try{await musicAudio.play();playing=true;$('playButton').textContent='Ⅱ';$('playStatus').textContent='PLAYING';$('equaliser').classList.add('playing');}
  catch(err){playing=false;$('playButton').textContent='▶';$('playStatus').textContent='TAP TO PLAY';showToast('Tap play again to start the selected song.');}
}
function pauseMusic(){musicAudio.pause();playing=false;$('playButton').textContent='▶';$('playStatus').textContent='PAUSED';$('equaliser').classList.remove('playing');}
$('playButton').addEventListener('click',()=>playing?pauseMusic():playMusic());
$('stopButton').addEventListener('click',()=>{musicAudio.pause();musicAudio.currentTime=0;playing=false;$('playButton').textContent='▶';$('playStatus').textContent='STOPPED';$('equaliser').classList.remove('playing');});
$('volume').addEventListener('input',()=>{musicAudio.volume=Number($('volume').value)/100;});
document.querySelectorAll('.track').forEach(btn=>btn.addEventListener('click',()=>setTrack(Number(btn.dataset.track),true)));
musicAudio.addEventListener('ended',()=>{if(trackIndex<tracks.length-1)setTrack(trackIndex+1,true);else{playing=false;$('playButton').textContent='▶';$('playStatus').textContent='FINISHED';$('equaliser').classList.remove('playing');}});
musicAudio.addEventListener('error',()=>{$('playStatus').textContent='AUDIO UNAVAILABLE';});

// A shared greeting URL fills the card automatically for the recipient.
const params=new URLSearchParams(location.search);
if(params.has('from')||params.has('to')||params.has('message')){
  fromName.value=params.get('from')||'';toName.value=params.get('to')||'';
  wishMessage.value=params.get('message')||defaults.evergreen;
  const requested=params.get('style');if(styleNames[requested]){currentStyle=requested;document.querySelectorAll('.style-chip').forEach(b=>b.classList.toggle('active',b.dataset.style===requested));document.querySelectorAll('.template-card').forEach(b=>b.classList.toggle('selected',b.dataset.template===requested));}
  updateCard();$('shareHint').textContent='A personalised Christmas greeting was shared with you.';
}else{updateCard();}
