'use strict';
// Android içerikleri Kabuk üzerinden, tarayıcı dosyaları aynı kökteki servis işçisi üzerinden gelir.
const Guncel = {
  s:null, d:'', an:-1e9, in_:0, top:0, ilk:true, sonra:0, denetim:null, bekle:null,
  ben:(()=>{try{const j=APK&&JSON.parse(Kab.surum());return j&&Number.isSafeInteger(j.n)?j:BU_SURUM;}catch{return BU_SURUM;}})(),
  baslat(){return this.bak(false)},
  async giris(sonuc){
    // Dünya hazır. Oyuncunun kararını beklemek Android tarafından açılış hatası sayılmasın.
    if(APK)try{Kab.saglam()}catch{}
    await sonuc;
    this.ilk=false;
    if(!this.s)return;
    await new Promise(resolve=>{this.bekle=resolve;this.ac()});
  },
  bak(elle=false){
    if(this.d==='iniyor')return;
    if(this.denetim){if(elle)this.denetim.elle=true;return this.denetim.p}
    if(!elle&&performance.now()-this.an<600000)return;
    this.an=performance.now();
    if(elle)this.yaz('bakiyor');
    const kontrol={elle};
    kontrol.p=new Promise(resolve=>{kontrol.bitir=resolve});
    this.denetim=kontrol;
    kontrol.saat=setTimeout(()=>{kontrol.ag?.abort();this.geldi(0,kontrol)},6500);
    try{
      if(APK)Kab.denetle();
      else if(!navigator.serviceWorker)this.geldi(0,kontrol);
      else{
        kontrol.ag=new AbortController();
        fetch('web-surum.json?t='+Date.now(),{cache:'no-store',signal:kontrol.ag.signal,redirect:'error'})
          .then(r=>r.ok?r.json():Promise.reject())
          .then(v=>{
            if(!Number.isSafeInteger(v?.n)||v.n<=0)throw Error();
            this.geldi(v.n>this.ben.n?{n:v.n,ad:v.ad,yeni:v.yeniD?.[DIL]||v.yeni}:null,kontrol);
          }).catch(()=>this.geldi(0,kontrol));
      }
    }catch{this.geldi(0,kontrol)}
    return kontrol.p;
  },
  geldi(b,istek=this.denetim){
    if(!istek||istek!==this.denetim)return;
    clearTimeout(istek.saat);this.denetim=null;
    const elle=istek.elle;
    try{
      if(b&&Number.isSafeInteger(b.n)&&b.n>this.ben.n){
        this.s={n:b.n,ad:String(b.ad||b.n).slice(0,24),yeni:(Array.isArray(b.yeni)&&!(APK&&DIL!=='tr')?b.yeni:[]).slice(0,6).map(x=>String(x).slice(0,140)),boy:Number.isFinite(b.boy)&&b.boy>0?b.boy:0,kabuk:!!b.kabuk};
        this.yaz('hazir');
        if(!this.ilk&&!this.bekle){
          if(G.started)this.serit();
          else if(!Title.gone&&!Title.busy&&!$('#title').hidden&&this.sonra!==b.n)this.ac();
        }
      }else{
        if(b===null){this.s=null;this.serit(0)}
        this.yaz(this.s?'hazir':elle?(b===0?'yok_ag':'guncel'):'');
      }
    }finally{istek.bitir()}
  },
  yaz(d){
    this.d=d;
    if(UI.cur==='guncel')UI.redraw();
    else if(UI.cur==='ayar'&&!['INPUT','TEXTAREA'].includes(document.activeElement?.tagName))UI.redraw();
  },
  gec(){
    if(this.d==='iniyor')return;
    this.sonra=this.s?.n||0;
    $('#gunp')?.remove();
    if(UI.cur==='guncel')UI.close();
    const done=this.bekle;this.bekle=null;done?.();
    this.serit(0);
  },
  ac(){
    this.serit(0);
    if(!this.bekle&&G.started&&G.pl){UI.open('guncel');return}
    if(!$('#gunp')){
      const e=document.createElement('div');e.id='gunp';
      e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-labelledby','gunbaslik');
      e.tabIndex=-1;
      e.onclick=event=>{const b=event.target.closest('button[data-a]');if(b&&!b.disabled)ACT[b.dataset.a]?.()};
      e.onkeydown=event=>{
        if(event.key==='Escape'){event.preventDefault();this.gec()}
        if(event.key==='Tab'){
          const buttons=[...e.querySelectorAll('button:not([disabled])')];
          event.preventDefault();
          if(buttons.length)buttons[(buttons.indexOf(document.activeElement)+(event.shiftKey?-1:1)+buttons.length)%buttons.length].focus();
        }
      };
      document.body.append(e);
    }
    this.ciz();
  },
  ciz(){
    const e=$('#gunp');if(!e)return;
    const t=DIL==='tr'?(this.d==='iniyor'?'Güncelleniyor':'Yeni sürüm hazır'):_t('rr2wl35','Güncelleme');
    e.innerHTML='<div class="gk"><div class="gunoyun">ULUKAYIN</div><h2 id="gunbaslik">'+t+'</h2>'+this.govde()+'</div>';
    (e.querySelector('button')||e).focus({preventScroll:true});
  },
  serit(v=1){
    let e=$('#guns');
    if(!v||!this.s||!G.started||this.sonra===this.s.n){e?.remove();return}
    if(e)return;
    e=document.createElement('button');e.id='guns';e.type='button';
    e.innerHTML=_t('v9ev66m','<b>Güncelleme hazır</b>')+'<span>'+_t('a58b2ci','Dokun, yenile')+'</span>';
    e.onclick=()=>this.ac();$('#hud').append(e);
  },
  mb:b=>b>1048576?ond((b/1048576).toFixed(b>10485760?0:1))+' MB':Math.max(1,Math.round(b/1024))+' KB',
  govde(){
    const s=this.s,d=this.d,tr=DIL==='tr';
    if(!s)return '<p>'+(d==='bakiyor'?_t('jy0pr59','Bakılıyor…'):d==='yok_ag'?_t('tjdl2am','İnternete ulaşılamadı. Bağlantını denetleyip yeniden dene.'):_t('ie005sd','Oyunun en yeni sürümü sende: <b>{0}</b>.',esc(this.ben.ad)))+'</p><div class="row"><button class="btn sec" data-a="gunbak" '+(d==='bakiyor'?'disabled':'')+'>'+_t('rh3l4i4','Yeniden denetle')+'</button></div>';
    const ust='<div class="gunvers"><span>'+esc(this.ben.ad)+'</span> <span aria-hidden="true">→</span> <b>'+esc(s.ad)+'</b></div>'+
      (s.yeni.length?'<ul class="gunl">'+s.yeni.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'');
    if(s.kabuk)return ust+'<p>'+(tr?'Bu sürüm Android uygulamasının da güncellenmesini gerektiriyor. Mevcut uygulamayı kaldırma.':_t('ex6z050','This update requires a newer app.'))+'</p><div class="row"><button class="btn sec" data-a="gunsonra">'+_t('jm0pyv8','Kapat')+'</button></div>';
    if(d==='iniyor'){
      const n=this.top?Math.floor(100*this.in_/this.top):0;
      return ust+'<div class="gunb" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+n+'"><i style="width:'+n+'%"></i></div><p class="gunt" aria-live="polite">'+(this.top?this.ilerleme():_t('q4i998z','Hazırlanıyor…'))+'</p><p class="note">'+_t('xzw1v3f','Bitince oyun kendiliğinden yeniden açılır. Uygulamayı kapatma.')+'</p>';
    }
    const hata={hata_ag:tr?'Güncelleme tamamlanamadı. Bağlantını kontrol edip yeniden dene.':_t('tjdl2am','Unable to connect. Try again.'),hata_yer:_t('fbhc5ix','Telefonda yer kalmadı. Biraz yer açıp yeniden dene.'),hata_kayit:tr?'Kayıt doğrulanamadı. Diğer oyun pencerelerini kapatıp depolama alanını kontrol et.':'Save unavailable. Check storage and close other game windows.'}[d];
    return ust+(hata?'<p class="gunh" role="alert">'+hata+'</p>':'')+'<p class="note">'+
      (s.boy?_t('8u4c9an','İnecek: {0}.',this.mb(s.boy))+' ':'')+
      (tr?'Güncelleme bitince oyun kendiliğinden açılır.':_t('xzw1v3f','The game will reopen automatically.'))+'</p>'+
      '<div class="row"><button type="button" class="btn gold" data-a="guncelle">'+(hata?_t('jgn0lup','Yeniden dene'):_t('4h9rfhh','Güncelle'))+'</button><button type="button" class="btn sec" data-a="gunsonra">'+_t('eq8f2dq','Sonra')+'</button></div>';
  },
  ilerleme(){return Math.floor(this.in_*100/this.top)+'% · '+(APK?this.mb(this.in_)+' / '+this.mb(this.top):this.in_+' / '+this.top)},
  ilerle(i,t){
    if(this.d!=='iniyor'||!Number.isFinite(t)||!Number.isFinite(i)||t<=0)return;
    this.in_=Math.max(0,Math.min(i,t));this.top=t;
    const o=Math.floor(100*this.in_/this.top);
    for(const b of $$('.gunb')){b.firstElementChild.style.width=o+'%';b.setAttribute('aria-valuenow',o)}
    for(const b of $$('.gunt'))b.textContent=this.ilerleme();
  },
  async guncelle(){
    if(!this.s||this.s.kabuk||this.d==='iniyor'||this.denetim)return;
    if(G.combat>2.5&&G.started){UI.toast(_t('pakbey6','Önce savaşı bitir'));return}
    if(!GecisKaydi.kaydet()){this.yaz('hata_kayit');this.ciz();return}
    this.in_=this.top=0;this.yaz('iniyor');this.ciz();
    if(APK){
      try{Kab.guncelle()}catch{this.bitti('ag')}
      return;
    }
    const sw=navigator.serviceWorker,n=this.s.n,attempt={};
    this.is=attempt;
    const al=e=>{
      const v=e.data;
      if(this.is!==attempt||e.source!==attempt.w||v?.n!==n)return;
      if(v.tip==='ilerleme')this.ilerle(v.i,v.t);
      if(v.tip==='hata')this.bitti(v.h);
      if(v.tip==='hazir'){
        if(!GecisKaydi.kaydet()){this.bitti('kayit');return}
        this.temizle();location.reload();
      }
    };
    try{
      attempt.saat=setTimeout(()=>{if(this.is===attempt)this.bitti('ag')},150000);
      attempt.al=al;sw.addEventListener('message',al);
      const r=await sw.getRegistration()||await sw.register('sw.js');
      if(this.is!==attempt)return;
      await r.update();
      if(this.is!==attempt)return;
      const w=attempt.w=r.installing||r.waiting||r.active;
      if(!w)throw Error();
      w.postMessage({tip:'guncelle',n});
    }catch{if(this.is===attempt)this.bitti('ag')}
  },
  temizle(){
    const is=this.is;this.is=null;
    if(is){clearTimeout(is.saat);navigator.serviceWorker?.removeEventListener('message',is.al)}
  },
  bitti(h){
    if(this.d!=='iniyor')return;
    this.temizle();this.yaz(h==='yer'?'hata_yer':h==='kayit'?'hata_kayit':'hata_ag');this.ciz();
  }
};
window.guncelGeldi=b=>Guncel.geldi(b);
window.guncelBitti=h=>Guncel.bitti(h);
window.guncelIlerle=(i,t)=>Guncel.ilerle(i,t);
PAN.guncel = { ad: _t('rr2wl35', 'Güncelleme'), body: () => Guncel.govde() };
{ const e = PAN.ayar.body; PAN.ayar.body = function (...a) { const G_ = Guncel; return e.apply(this, a).replace('<!--yen-->', () => `<h3>${_t('3upi539', 'Sürüm {0}', esc(G_.ben.ad))}</h3><p class="note">${G_.s ? _t('0p9k59j', 'Sürüm {0} hazır.', esc(G_.s.ad)) : G_.d === 'bakiyor' ? _t('jy0pr59', 'Bakılıyor…') : G_.d === 'guncel' ? _t('or23edy', 'Oyunun en yeni sürümü sende.') : G_.d === 'yok_ag' ? _t('2vswg1o', 'İnternete ulaşılamadı.') : _t('rzqpp65', 'Yeni sürüm çıkınca oyun haber verir.')}</p><div class="row">${G_.s ? `<button class="btn gold" data-a="gunac">${_t('4h9rfhh', 'Güncelle')}</button>` : `<button class="btn sec" data-a="gunbak" ${G_.d === 'bakiyor' ? 'disabled' : ''}>${_t('tfjga9i', 'Güncellemeyi denetle')}</button>`}</div>`); }; }
Object.assign(ACT,{guncelle(){return Guncel.guncelle()},gunbak(){return Guncel.bak(true)},gunac(){Guncel.ac()},gunsonra(){Guncel.gec()}});
addEventListener('DOMContentLoaded',()=>{
  const geri=window.geri;
  window.geri=()=>{if($('#gunp')){Guncel.gec();return 1}return geri?.()||0};
  const git=Title.go;
  Title.go=function(...a){
    if(Guncel.ilk||Guncel.bekle||$('#gunp'))return;
    const r=git.apply(this,a);setTimeout(()=>Guncel.serit(),6000);return r;
  };
});
const surumYokla=()=>{if(!document.hidden&&!Guncel.ilk&&!Guncel.bekle&&!$('#gunp')&&Title.o_!==undefined)Guncel.bak()};
setInterval(surumYokla,1200000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(surumYokla,2500)});
