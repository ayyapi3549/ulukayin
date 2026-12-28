'use strict';
// Kapalı test. Ayrı sunucu kullanılırsa paketleme sırasında HTTPS adresi ve CSP birlikte ayarlanır.
const KASA_SUNUCU = '';
const Olcum = {
  key:'ulukayin2.olcum',acik:false,
  yeni(){ return {n:0,top:0,max:0,uzun:0,h:new Uint32Array(2002)}; },
  birak(){
    for(const [o,k,f,g] of this.kancalar||[]) if(o[k]===g)o[k]=f;
    this.kancalar=[];
  },
  izle(){
    this.birak();this.iz=[];this.sureler={suru:0,dunya:0,efekt:0,cizim:0,arayuz:0};
    const ekle=(o,k,ad)=>{
      if(!o||typeof o[k]!=='function')return;
      const f=o[k],s=this.sureler;
      const g=function(){const t=performance.now();try{return f.apply(this,arguments)}finally{s[ad]+=performance.now()-t}};
      o[k]=g;this.kancalar.push([o,k,f,g]);
    };
    if(typeof MobAlan!=='undefined')ekle(MobAlan,'adim','suru');
    if(typeof World!=='undefined')ekle(World,'update','dunya');
    if(typeof Fx!=='undefined')ekle(Fx,'update','efekt');
    if(typeof Rn!=='undefined')ekle(Rn,'render','cizim');
    if(typeof UI!=='undefined')ekle(UI,'frame','arayuz');
  },
  sinir(ms){
    const t=this.sureler;
    if(ms>100&&Number.isFinite(ms)&&(this.iz.length<5||ms>this.iz[4].ms)){
      const v={ms:Math.round(ms),n:G.mobs.length};
      for(const k in t)v[k]=Math.round(t[k]*10)/10;
      this.iz.push(v);this.iz.sort((a,b)=>b.ms-a.ms);
      if(this.iz.length>5)this.iz.pop();
    }
    t.suru=t.dunya=t.efekt=t.cizim=t.arayuz=0;
  },
  basla(){
    this.izle();
    this.acik=true;this.atla=true;this.yogun=0;
    this.genel=this.yeni();this.kal=this.yeni();this.dilim=Array.from({length:6},()=>this.yeni());
  },
  say(b,ms){
    b.n++;b.top+=ms;if(ms>100)b.uzun++;b.h[Math.min(2001,Math.ceil(ms))]++;
    b.max=Math.max(b.max,ms);
  },
  ekle(ms){
    if(!this.acik||!Number.isFinite(ms)||ms<=0)return;
    const n=G.mobs.length;
    this.say(this.dilim[Math.min(5,Math.floor(this.genel.top/300000))],ms);
    this.say(this.genel,ms);if(n>=50)this.say(this.kal,ms);
    this.yogun=Math.max(n,this.yogun);
    if(this.genel.top>=1800000)this.bitir();
  },
  kare(ms){
    if(!this.acik)return;
    if(!G.started||UI.cur||G.eggOn||document.hidden){this.atla=true;this.sinir(0);return;}
    this.sinir(this.atla?0:ms);
    if(this.atla){this.atla=false;return;}
    this.ekle(ms);
  },
  ozet(b){
    const yuzde=p=>{let j=0,q=Math.ceil(b.n*p);while(j<2001&&q>b.h[j])q-=b.h[j++];return j;};
    return {n:b.n,saniye:Math.round(b.top/1000),fps:b.top?+(b.n*1000/b.top).toFixed(1):0,p95:yuzde(.95),p99:yuzde(.99),max:Math.round(b.max),uzun:b.uzun};
  },
  veri(){
    return {...this.ozet(this.genel),iz:this.iz.slice(),build:BU_SURUM.n,zaman:Date.now(),yogun:this.yogun,kalabalik:this.ozet(this.kal),aralik:this.dilim.filter(d=>d.n).map(d=>this.ozet(d))};
  },
  gecmis(){
    try{const x=JSON.parse(localStorage.getItem('ulukayin2.olcumler'));if(Array.isArray(x))return x.filter(m=>m&&Number.isFinite(m.fps)).slice(0,5);}catch(_){}
    return [];
  },
  bitir(){
    if(!this.acik)return this.son;
    const d=this.veri();this.acik=false;this.birak();this.son=d;
    try{
      localStorage.setItem(this.key,JSON.stringify(d));
      if(d.n)localStorage.setItem('ulukayin2.olcumler',JSON.stringify([d,...this.gecmis()].slice(0,5)));
    }catch(_){}
    this.genel=this.kal=this.dilim=null;
    return d;
  }
};
const Kasa = {
  yer:'ulukayin2.v1',raf:'ulukayin2.raf',onceki:'ulukayin2.kasa.onceki',gecis:'ulukayin2.kasa.gecis',
  yerel:'ulukayin2.kasa.yerel',oturum:'',hesap:'',rev:0,bagli:false,sira:false,oto:false,son:'',aktif:null,
  dogrula(s) {
    const hata=()=>{throw Error('Kayıt biçimi veya sürümü bu cihazla uyumlu değil.')};
    if(s?.schema!==1 || !Number.isInteger(s.build) || s.build<39 || s.build>BU_SURUM.n || !Array.isArray(s.others) || s.others.length>4)hata();
    const ids=new Set();
    for(const o of [s.main,...s.others]){
      if(!Net.kahraman(o)||!Number.isInteger(o.lvl)||o.lvl<1||o.lvl>100||typeof o.kim!=='string'||!o.kim||ids.has(o.kim))hata();
      ids.add(o.kim);
    }
    function check(obj,n){
      if(n>48)hata();
      if(obj&&typeof obj==='object')for(const key of Object.keys(obj)){
        if(key==='__proto__'||key==='constructor'||key==='prototype')hata();
        check(obj[key],n+1);
      }
    }
    check(s,0);return s;
  },
  al() {
    if(Net.gm || !G.started || !GecisKaydi.kaydet() || localStorage.getItem(this.gecis)!==null)throw Error('Yerel kayıt doğrulanamadı. Diğer sekmeleri kapatıp yeniden aç.');
    const main=JSON.parse(localStorage.getItem(this.yer)),others=JSON.parse(localStorage.getItem(this.raf)||'[]');
    if(!main||!Array.isArray(others))throw Error('Kahramanlar okunamadı.');
    return this.dogrula({schema:1,build:BU_SURUM.n,main,others});
  },
  yaz(k,s) {
    if(s===null)localStorage.removeItem(k);else localStorage.setItem(k,s);
    if(localStorage.getItem(k)!==s)throw Error('Yazılan kayıt tekrar okunamadı.');
  },
  // İki anahtar arasındaki kesintide, yalnız işleme ait ham değerleri geri al.
  onar() {
    try {
      const raw=localStorage.getItem(this.gecis);if(raw===null)return true;
      const j=JSON.parse(raw),keys=[this.yer,this.raf,this.yer+'.yedek'];
      if(j.keys?.length===4)keys.push(this.onceki);
      if(JSON.stringify(keys)!==JSON.stringify(j.keys)||![j.from,j.to].every(a=>Array.isArray(a)&&a.length===keys.length&&a.every(v=>v===null||typeof v==='string')))return false;
      if(!keys.every((k,i)=>[j.from[i],j.to[i]].includes(localStorage.getItem(k))))return false;
      for(let i=keys.length-1;i>=0;i--){
        const v=localStorage.getItem(keys[i]);
        if(v===j.from[i])continue;
        if(v!==j.to[i])return false;
        this.yaz(keys[i],j.from[i]);
      }
      this.yaz(this.gecis,null);return true;
    }catch(_){return false;}
  },
  kur(s) {
    if(G.combat>0 || G.eggOn || G.dialog)throw Error('Savaş veya tören bittikten sonra dene.');
    this.dogrula(s);
    const old=this.al(),keys=[this.yer,this.raf,this.yer+'.yedek',this.onceki],from=keys.map(k=>localStorage.getItem(k));
    if(!GecisKaydi.guncel(this.yer)||!GecisKaydi.guncel(this.raf))throw Error('Kayıt başka pencerede değişti.');
    const to=[s.main,s.others,s.main,old].map(o=>JSON.stringify(o));
    const raw=JSON.stringify({keys,from,to});
    this.yaz(this.gecis,raw);
    try {
      keys.forEach((k,i)=>{
        if(localStorage.getItem(k)!==from[i] || localStorage.getItem(this.gecis)!==raw)throw Error('Kayıt değişti.');
        this.yaz(k,to[i]);
      });
      if(keys.some((k,i)=>localStorage.getItem(k)!==to[i]))throw Error('Kayıt değişti.');
      this.yaz(this.gecis,null);
    }catch(err){
      if(!this.onar())throw Error('Geri yükleme durdu. Diğer pencereleri kapatıp oyunu yeniden aç.');
      throw err;
    }
    this.oto=false;G.started=false;location.reload();
  },
  async api(op,body={}) {
    const host=KASA_SUNUCU;
    if(!host && (typeof APK!=='undefined'&&APK || !/^https?:$/.test(location.protocol)))throw Error('Bu pakete hesap sunucusu henüz bağlanmadı. Cihaz yedeği kullanılabilir.');
    if(!host && location.protocol!=='https:'&&!['127.0.0.1','localhost','[::1]'].includes(location.hostname))throw Error('Hesap için HTTPS gerekli.');
    const ctrl=new AbortController(),t=setTimeout(()=>ctrl.abort(),12000);
    const headers={'Content-Type':'application/json'};
    if(this.oturum)headers.Authorization='Bearer '+this.oturum;
    let r,v;
    try {
      r=await fetch(host+'/api/ulukayin/v1/'+op,{method:'POST',body:JSON.stringify(body),headers,credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:ctrl.signal});
      if(r.status===404 && op==='info')throw Error();
      v=await r.json();
    }catch(_){throw Error('Hesap sunucusuna ulaşılamadı. Cihaz kaydın duruyor.');}
    finally{clearTimeout(t);}
    if(r.status===401 && op!=='login')this.unut();
    if(!r.ok){
      if(v.error==='conflict'){this.oto=false;this.uyusmaz=true;}
      throw Error(({rest:'Bugün savaştığın için loncadan yarın ayrılabilirsin.',joined:'Zaten bir loncadasın.',taken:'Bu lonca adı alınmış.',guild:'Lonca kodu bulunamadı.',full:'Lonca dolu.',join:'Önce bir loncaya katıl.',supply:'Enerji veya erzak yetersiz.',recipient:'Alıcıyı kontrol et.',max:'İlan sınırına ulaştın.',gone:'İlan kapandı. Listeyi yenile.',forbidden:'Bu işlem için yetkin yok.',balance:'Yeterli pazar pulun yok.',repeat:'İşlem numarası kullanılmış. Ekranı yenile.',conflict:'Başka cihaz daha yeni kayıt gönderdi. Otomatik yedekleme durdu. Listeyi yenile ve iki kaydı karşılaştır.',invite:'Davet geçersiz veya süresi doldu.',name:'Bu oyuncu adı kullanılamıyor.',password:'Parolayı kontrol et.',login:'Ad veya parola hatalı.',session:'Yeniden giriş yap.',limit:'Bir dakika bekle ve tekrar dene.',size:'Kayıt sunucu sınırını aşıyor.',missing:'Bu sürüm artık bulunmuyor.',input:'Gönderilen veri doğrulanamadı.'})[v.error]||'Sunucu isteği tamamlanamadı.');
    }
    return v;
  },
  unut(){if(typeof Cephe!=='undefined')Cephe.bek=null;if(typeof Kanal!=='undefined')Kanal.cik();this.oto=false;this.hesap=this.oturum='';this.rows=[];this.rev=0;this.uyusmaz=false;this.eslesti=false;this.son='';},
  async gir(user,password,invite=''){
    if(!this.bagli)throw Error('Önce bağlantıyı kontrol et.');
    const res=await this.api(invite?'join':'login',{user,password,invite});
    this.unut();this.oturum=res.token;this.hesap=res.user;
    await this.liste();
  },
  async liste(){
    this.oto=false;this.eslesti=false;
    const q=await this.api('list');
    this.rows=q.rows;this.rev=q.rev;this.uyusmaz=false;
  },
  async gonder(){
    if(this.uyusmaz||!this.oturum)throw Error('Önce uzak kayıtları yenile.');
    const s=this.al(),expected=this.rev;
    const r=await this.api('save',{expected,save:s});
    if(r.rev!==expected+1)throw Error('Sürüm doğrulanamadı.');
    this.rev=r.rev;this.eslesti=true;this.son=new Date().toLocaleTimeString();
    this.rows=[{rev:r.rev,time:Date.now()/1000,count:1+s.others.length,level:s.main.lvl,name:s.main.name},...(this.rows||[])].slice(0,5);
  },
  async periyodik(){
    if(this.sira||!this.oturum||!this.oto||!this.eslesti||!G.started||G.combat>0||document.hidden||this.aktif)return;
    this.sira=true;
    try{await this.gonder();}
    catch(e){this.oto=false;this.durum=e.message;UI.toast('Hesap yedeği durdu. Cihaz kaydını kontrol et.','warn');}
    finally{this.sira=false;}
  }
};
setInterval(()=>Kasa.periyodik(),60000);
addEventListener('visibilitychange',()=>{Olcum.atla=true;});
// Sistemin üst katmanında açılır. Oyun paneli yeniden çizilse bile parola alanı yenilenmez.
Kasa.ac=function(mode){
  if(this.aktif)return;
  if(this.sira){UI.toast('Yedekleme sürüyor. Biraz sonra tekrar dene.');return;}
  const dialog=document.createElement('dialog');dialog.id='ulukasa';this.aktif=dialog;
  dialog.setAttribute('aria-label',mode==='olcum'?'Performans ölçümü':'Yedekler');
  const style=document.createElement('style');
  style.textContent='#ulukasa{box-sizing:border-box;position:fixed;inset:0;margin:auto;width:min(455px,94vw);max-height:89vh;padding:16px;border:1px solid #ad8050;border-radius:15px;background:#291917;color:#f5e6c4;box-shadow:0 20px 55px #000a;font:15px/1.4 system-ui;overflow:auto;touch-action:pan-y;text-align:left;overscroll-behavior:contain}#ulukasa::backdrop{background:#090709bc}#ulukasa *{box-sizing:border-box;touch-action:pan-y}#ulukasa h2,#ulukasa h3{margin:5px 0 9px;line-height:1.24;color:#f6ce82}#ulukasa h2{font-size:21px}#ulukasa h3{font-size:16px;margin-top:17px;border-top:1px solid #926b44;padding-top:12px}#ulukasa p{margin:6px 0 10px;color:#e6d6c7;font:14px/1.43 system-ui;overflow-wrap:anywhere}#ulukasa button,#ulukasa input{border-radius:8px;border:1px solid #855e47;background:#422923;color:#ffe7bf;font:600 14px system-ui;min-height:42px;padding:8px 12px;margin:3px}#ulukasa input{display:block;background:#1b1110;width:calc(100% - 6px);font-size:16px;user-select:text}#ulukasa input::placeholder{color:#c5ab93}#ulukasa button.ilk{background:#efc273;color:#351c12}#ulukasa button.sil{color:#ffc5bc}#ulukasa button:disabled{opacity:.5}#ulukasa [role=status]{color:#f3d289}';
  const view=document.createElement('div'),msg=document.createElement('p');msg.setAttribute('role','status');
  dialog.append(style,view,msg);
  const el=(tag,t)=>{const n=document.createElement(tag);n.textContent=t;view.append(n);return n;};
  const p=t=>el('p',t);
  const title=t=>el('h3',t);
  const field=(label,type='text',limit=128)=>{let n=el('input','');n.type=type;n.placeholder=label;n.setAttribute('aria-label',label);n.maxLength=limit;n.autocomplete=type==='password'?'current-password':'off';n.autocapitalize='none';n.spellcheck=false;return n;};
  const close=()=>{this.aktif=null;dialog.remove();};
  const btn=(text,on,cls='')=>{
    const b=el('button',text);b.type='button';b.className=cls;
    b.onclick=async()=>{
      if(this.sira)return;
      this.sira=true;b.disabled=true;msg.textContent='';this.durum='';
      try{await on();}
      catch(err){if(this.uyusmaz||!this.oturum&&this.hesap)render();msg.textContent=err.name==='QuotaExceededError'?'Yeterli boş alan yok. Kayıtları silme.':String(err.message||'İşlem durdu.');}
      finally{this.sira=false;b.disabled=false;}
    };return b;
  };
  const clear=()=>{view.replaceChildren();msg.textContent='';dialog.scrollTop=0;};
  const sor=(s,ne,ok)=>{
    clear();title(ne);p(s);
    btn('Vazgeç',render);btn('Onayla',ok,'ilk');
  };
  const geri=(s)=>{
    this.dogrula(s);
    sor([s.main,...s.others].map(o=>(o.name||'Yolcu')+' · Sv. '+o.lvl).join(' / ')+'. Bu liste cihazdaki kahramanların yerini alır. Şimdiki kayıt geri dönüş için saklanır. Oyun yeniden açılır.','Bu kaydı geri yükle?',()=>this.kur(s));
  };
  const render=()=>{
    clear();btn('Kapat',close).style.float='right';
    if(mode==='olcum'){
      el('h2','Performans ölçümü');p('Oyun açıkken en fazla 30 dakika ölçer. Menüler ve arka planda geçen süre sayılmaz. Son beş ölçüm yalnız bu cihazda kalır.');
      let d=Olcum.acik?Olcum.veri():Olcum.son;
      try{d=d||JSON.parse(localStorage.getItem(Olcum.key));}catch(_){}
      if(d){
        title((Olcum.acik?'Ölçülüyor':'Son ölçüm')+' · '+d.saniye+' sn');
        p(d.n+' kare  ·  '+d.fps+' ortalama FPS  ·  en fazla '+d.yogun+' yaratık');
        const t=k=>k>2000?'>2000':String(k);
        p('%95 sınırı '+t(d.p95)+' ms'+(d.p99!=null?' · %99 sınırı '+t(d.p99)+' ms':'')+'. En uzun kare '+d.max+' ms. 100 ms üstü '+d.uzun+' kare.');
        if(d.kalabalik?.n)p('En az 50 yaratık varken '+d.kalabalik.fps+' FPS · %95 sınırı '+t(d.kalabalik.p95)+' ms · '+d.kalabalik.saniye+' sn');
        if(Array.isArray(d.iz)&&d.iz.length){
          title('En uzun kareler');
          for(const v of d.iz.slice(0,5))if(v&&Number.isFinite(v.ms)){
            p(v.ms+' ms · '+v.n+' yaratık');
            p('Sürü '+v.suru+' · Dünya '+v.dunya+' · Efekt '+v.efekt+' · Çizim '+v.cizim+' · Arayüz '+v.arayuz+' ms');
          }
          p('Alt süreler işlemci tarafındaki ölçümlerdir. Ekran kartı ve bekleme süreleri ayrıca ölçülmez.');
        }
        if(d.aralik?.length>1){title('Beş dakikalık bölümler');d.aralik.forEach((v,i)=>p((i*5)+'–'+((i+1)*5)+' dk · '+v.fps+' FPS · '+v.uzun+' uzun kare'));}
      }
      const eski=Olcum.gecmis().filter(m=>m.zaman!==d?.zaman);
      if(eski.length){title('Önceki ölçümler');for(const m of eski)p(new Date(m.zaman).toLocaleString()+' · '+m.fps+' FPS · '+m.saniye+' sn · '+m.uzun+' uzun kare');}
      if(Olcum.acik)btn('Durdur ve kaydet',()=>{Olcum.bitir();render();},'ilk');
      else btn('Ölçümü başlat',()=>{Olcum.basla();close();UI.close();UI.toast('Ölçüm başladı. Sonuç için Ayarlar’a dön.');},'ilk');
      return;
    }
    el('h2','Kahraman yedekleri');
    p('Ana kahraman ve listedeki diğer kahramanlar birlikte saklanır. Yönetici kaydı hariçtir.');
    title('Bu cihaz');
    const backup=()=>{this.yaz(this.yerel,JSON.stringify(this.al()));render();msg.textContent='Cihaz yedeği doğrulandı.';};
    let local=false,previous=false;
    try{local=!!localStorage.getItem(this.yerel);previous=!!localStorage.getItem(this.onceki);}catch(_){}
    btn('Cihaza yedekle',()=>local?sor('Bir önceki elle oluşturulmuş cihaz yedeği yenilenecek.','Yedeği güncelle?',backup):backup(),'ilk');
    if(local)btn('Cihaz yedeğini aç',()=>geri(JSON.parse(localStorage.getItem(this.yerel))));
    if(previous)btn('Yüklemeyi geri al',()=>geri(JSON.parse(localStorage.getItem(this.onceki))));
    p('Uygulamayı kaldırmak veya site verisini silmek cihaz yedeğini de silebilir.');
    title('Hesap yedeği');
    if(!this.oturum){
      if(!this.bagli){
        p('Kapalı test sunucusu gerekir. Bağlantı denetiminde kahraman verisi gönderilmez.');
        btn('Bağlantıyı denetle',async()=>{const q=await this.api('info');if(q.protocol!==1||q.build<BU_SURUM.n)throw Error('Sunucu bu sürümü desteklemiyor.');this.bagli=true;render();});
      }else{
        p('Kullanıcı adı 3–32 harf, rakam veya alt çizgi. Parola en az 12 karakter. Yeni hesap için tek kullanımlık davet gir.');
        const user=field('Kullanıcı adı','text',32),pass=field('Parola','password'),code=field('Davet kodu · sadece yeni hesap');
        const enter=async(join)=>{
          if(join&&!code.value.trim())throw Error('Davet kodunu gir.');
          const raw=pass.value;pass.value='';
          await this.gir(user.value.trim(),raw,join?code.value.trim():'');render();
        };
        btn('Giriş yap',()=>enter(false),'ilk');btn('Davetle katıl',()=>enter(true));
      }
      return;
    }
    p(this.hesap+' · '+(this.rev?'Son sürüm '+this.rev:'Hesapta yedek yok')+(this.son?' · Son gönderim '+this.son:''));
    p('Hesapta son beş yedek tutulur. Gönderince kahraman verileri hesap sunucusuna aktarılır. Oturum bu pencereyle sınırlıdır.');
    if(!this.uyusmaz)btn('Hesaba yedekle',()=>sor('Cihazındaki kahramanlar hesapta yeni bir sürüm olacak. Beş yedek varsa en eskisi silinir.','Yedek gönder?',async()=>{await this.gonder();render();}),'ilk');
    btn('Listeyi yenile',async()=>{await this.liste();render();});
    if(this.eslesti&&!this.uyusmaz)btn(this.oto?'Otomatik yedeği kapat':'Her dakika yedekle',()=>{this.oto=!this.oto;render();});
    if(this.oto)p('Oturum açıkken savaş ve menü dışında dakikada bir yedeklenir. Çakışmada durur.');
    for(const q of this.rows||[])btn('#'+q.rev+' · '+q.name+' · Sv. '+q.level+' · '+q.count+' kişi · '+new Date(q.time*1000).toLocaleString(),async()=>geri((await this.api('load',{rev:q.rev})).save));
    title('Oturum');
    btn('Çıkış yap',async()=>{try{await this.api('logout');}finally{this.unut();render();}});
    btn('Hesabı sil',()=>{clear();title('Hesabı ve tüm uzak yedekleri sil?');p('Bu işlem geri alınamaz. Cihazındaki kayıt kalır.');const pass=field('Onay için parolan','password');btn('Vazgeç',render);btn('Kalıcı olarak sil',async()=>{const password=pass.value;pass.value='';await this.api('remove',{password});this.unut();render();msg.textContent='Hesap silindi.';},'sil');},'sil');
    if(this.durum)msg.textContent=this.durum;
  };
  dialog.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();if(!this.sira)close();}});
  dialog.addEventListener('cancel',e=>{e.preventDefault();if(!this.sira)close();});
  document.body.append(dialog);render();
  if(dialog.showModal)dialog.showModal();else{dialog.setAttribute('open','');dialog.style.zIndex='2147483646';}
  if(typeof window.geri==='function'&&!this.geriBagli){
    const old=window.geri;this.geriBagli=true;
    window.geri=()=>{if(!this.aktif)return old();if(!this.sira){this.aktif.remove();this.aktif=null;}return 1;};
  }
};
ACT.kasapanel=()=>Kasa.ac('yedek');
ACT.olcumpanel=()=>Kasa.ac('olcum');
