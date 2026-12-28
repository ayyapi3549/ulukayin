'use strict';
// Yalnız oyuncu seçtiğinde devreye girer. Yönlendirme bilgisi ve gönderen kimliği sunucudan gelir.
const Kanal = {
  bagli:false, oda:0, durum:'', hata:'', deneme:0,
  adres(){
    const u=new URL('/api/ulukayin/v1/channel', KASA_SUNUCU||location.href);
    if(u.protocol==='https:')u.protocol='wss:';
    else if(u.protocol==='http:'&&['127.0.0.1','localhost','[::1]'].includes(u.hostname))u.protocol='ws:';
    else throw Error('Kanal için HTTPS sunucusu gerekli.');
    return u.href;
  },
  sil(){
    clearTimeout(Ortak.gz);clearTimeout(Ortak.cz);Ortak.gz=0;Ortak.kir.clear();
    const left=[...Ortak.es.values()];Ortak.es.clear();
    if(left.length)Ortak.duyur({peers:[],joined:[],left});
    Net.ring=[];Net.dirty=false;Net.hq=null;
    for(const state of [Net.st,Ortak.ben])for(const k of ['ev','gr','zn','bd','ad','mb','gd','bt','yu','oo','ub'])delete state[k];
  },
  durumYaz(s){
    this.durum=s;
    for(const fn of Ortak.cc)fn({state:this.bagli?'connected':'reconnecting'});
    if(this.alan)this.alan.textContent=s;
  },
  gir(no=0){
    if(!Kasa.oturum||Net.gm||Ortak.yasak||!Ortak.bag)throw Error('Önce normal bir kahramanla giriş yap.');
    if(!Number.isInteger(no)||no<0||no>9999)throw Error('Kanal 1 ile 9999 arasında olmalı.');
    if(Ortak.kanal||G.combat>0||G.eggOn||G.dialog||Zindan.on||typeof Arena!=='undefined'&&Arena.on||typeof Kule!=='undefined'&&Kule.on)
      throw Error('Önce etkinliği veya açık kanalı kapat.');
    this.url=this.adres();this.istek=no;
    this.eskiKimlik=Ortak.id;this.oda=0;this.deneme=0;this.hata='';
    Ortak.kanal=this;
    for(const b of Ortak.bag)b.dur();
    Ortak.durum='baglaniyor';
    this.sil();
    if(!Net.room){Net.room=Ortak.oda();Net.join(Net.room);}
    Ortak.ilkAc?.();
    this.baglan();
  },
  baglan(){
    if(Ortak.kanal!==this||this.w||this.hata||!Kasa.oturum||document.hidden||navigator.onLine===false)return;
    clearTimeout(this.t);this.durumYaz(this.deneme?'Bağlantı yenileniyor…':'Kanal aranıyor…');
    let w;
    try{w=this.w=new WebSocket(this.url);}catch(_){this.hata='Kanal bağlantısı açılamadı.';this.durumYaz(this.hata);return;}
    this.sure=setTimeout(()=>{if(this.w===w&&!this.bagli)w.close();},12000);
    w.onopen=()=>{if(this.w===w)w.send(JSON.stringify({op:'hello',token:Kasa.oturum,room:this.oda||this.istek}));};
    w.onmessage=ev=>{
      if(this.w!==w)return;
      const msg=JSON.parse(ev.data);
      this.sonAl=performance.now();
      if(msg.op==='welcome'){
        clearTimeout(this.sure);
        this.bagli=true;this.oda=msg.room;this.deneme=0;
        Ortak.id=msg.id;Ortak.durum='acik';
        for(const p of msg.peers)this.al(p);
        this.ilet('s',Ortak.hepsi());
        this.durumYaz('Kanal '+this.oda+' · bağlı · en çok 25 kişi');
        UI.toast('Kanal '+this.oda+' açıldı.');
      }else if(msg.op==='error'){
        if(msg.error==='duplicate'&&this.oda&&this.deneme<=5)return;
        this.hata=({session:'Oturum bitti. Çıkıp yeniden giriş yap.',duplicate:'Bu hesap zaten bir kanalda.',room:'Kanal numarası geçersiz.',full:'Kanal dolu. Ayrılıp başka bir kanal seç.',data:'Kanal verisi kabul edilmedi.',rate:'Gönderim çok hızlı.',size:'Durum paketi çok büyük.'})[msg.error]||'Kanal açılamadı.';
        this.durumYaz(this.hata);UI.toast(this.hata,'warn');
      }else if(this.bagli&&msg.op==='state')this.al(msg);
      else if(this.bagli&&msg.op==='left'){
        const e=Ortak.es.get(msg.id);
        if(e){Ortak.es.delete(msg.id);Ortak.duyur({peers:[],joined:[],left:[e]});}
      }
    };
    w.onerror=()=>w.close();
    w.onclose=ev=>{
      if(this.w!==w)return;
      clearTimeout(this.sure);this.w=null;this.bagli=false;this.sil();
      Ortak.durum='baglaniyor';
      if(ev.code===4001)this.hata='Oturum bitti. Çıkıp yeniden giriş yap.';
      this.durumYaz(this.hata||'Bağlantı kesildi. Yeniden deneniyor…');
      if(!this.hata)this.t=setTimeout(()=>this.baglan(),Math.min(15000,600*2**Math.min(5,this.deneme++))*(.75+Math.random()*.5));
    };
  },
  al(msg){
    const id=msg.id;
    if(!this.bagli||id===Ortak.id||!/^k[a-f0-9]{16}$/.test(id))return;
    const yeni=!Ortak.es.has(id);
    const e=Ortak.es.get(id)||{peer:id,kind:'viewer',sameTab:false,presence:{}};
    for(const [k,v]of Object.entries(msg.data))if(v===null)delete e.presence[k];else e.presence[k]=v;
    e.t=performance.now();Ortak.es.set(id,e);
    Ortak.duyur({peers:[e],joined:yeni?[e]:[],left:[]});
  },
  ilet(t,d){
    if(!this.bagli||this.w?.readyState!==1||!['s','d','t'].includes(t))return;
    if(this.w.bufferedAmount>200000){this.w.close();return;}
    const data={...d};
    if(Array.isArray(data.h)){
      Ortak.HIZLI.forEach((k,i)=>{if(k!=='p'||Array.isArray(data.h[i]))data[k]=data.h[i];});
      delete data.h;
    }
    this.w.send(JSON.stringify({op:'state',data}));
    Ortak.son=performance.now();if(t!=='d')Ortak.tamT=Ortak.son;
  },
  nabiz(){
    if(!this.bagli||Ortak.uykuda||document.hidden)return;
    const now=performance.now();
    if(now-this.sonAl>28000){this.w?.close();return;}
    if(now-(this.tPing||0)>9000&&this.w?.readyState===1){this.tPing=now;this.w.send('{"op":"ping"}');}
    if(!Ortak.yasak&&now-(Ortak.tamT||0)>12000)this.ilet('t',Ortak.hepsi());
  },
  cik(){
    if(Ortak.kanal!==this)return;
    clearTimeout(this.t);clearTimeout(this.sure);
    const w=this.w;this.w=null;
    if(w){if(w.readyState===1)w.send('{"op":"leave"}');w.close();}
    this.bagli=false;this.oda=0;this.sil();
    Ortak.id=this.eskiKimlik;Ortak.kanal=null;Ortak.durum='baglaniyor';
    if(!document.hidden&&!Ortak.uykuda&&navigator.onLine!==false)for(const b of Ortak.bag)b.uyan();
    this.durumYaz('Hesap kanalından ayrıldın.');
  },
  ac(){
    if(!Kasa.oturum){UI.toast('Önce Kahraman yedekleri ekranından giriş yap.');Kasa.ac('yedek');return;}
    if(this.dlg)return;
    const d=this.dlg=document.createElement('dialog');
    d.style.cssText='position:fixed;inset:0;margin:auto;width:min(430px,94vw);max-height:86vh;overflow:auto;padding:18px;border:1px solid #b78650;border-radius:14px;color:#fae6c6;background:#291917;line-height:1.5;touch-action:pan-y';
    const field=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;d.append(n);return n;};
    field('h2','Hesap kanalı');
    this.alan=field('p',Ortak.kanal?this.durum:'Boş bırakırsan uygun kanal otomatik seçilir. Aynı numarayı seçen arkadaşlar boş yer varsa buluşur.');
    if(Ortak.kanal)field('p','Görünen diğer oyuncular • '+Net.peers.size);
    field('p','Profil, konum ve oyun olayları bu kanalda paylaşılır. Kanal sırasında normal dünya bağlantısı durur. Ayrılınca normal bağlantı yeniden açılır.');
    const kapat=()=>{d.remove();this.dlg=this.alan=null;};
    const btn=(label,cb)=>{let b=field('button',label);b.className='btn sec';b.style.margin='4px';b.onclick=cb;};
    if(!Ortak.kanal){
      let input=field('input','');input.placeholder='Kanal numarası · otomatik';input.inputMode='numeric';input.maxLength=4;
      input.style.cssText='display:block;border:1px solid #9b7152;border-radius:7px;background:#1f1312;color:#ffe6c4;font-size:16px;padding:12px;width:100%;box-sizing:border-box;user-select:text';
      btn('Katıl',()=>{try{
        if(!/^([1-9]\d{0,3})?$/.test(input.value.trim()))throw Error('Kanal 1 ile 9999 arasında olmalı.');
        this.gir(+input.value);kapat();this.ac();
      }catch(e){this.alan.textContent=e.message;}});
    }else btn('Kanaldan ayrıl',()=>{this.cik();kapat();});
    btn('Kapat',kapat);
    d.oncancel=e=>{e.preventDefault();kapat();};
    d.onkeydown=e=>e.stopPropagation();
    document.body.append(d);if(d.showModal)d.showModal();else{d.setAttribute('open','');d.style.zIndex='2147483646';}
    if(typeof window.geri==='function'&&!this.geriBagli){
      this.geriBagli=true;const old=window.geri;
      window.geri=()=>{if(this.dlg){this.dlg.remove();this.dlg=this.alan=null;return 1;}return old();};
    }
  }
};
ACT.kanal=()=>Kanal.ac();
addEventListener('online',()=>Kanal.baglan());
addEventListener('pageshow',()=>Kanal.baglan());
document.addEventListener('visibilitychange',()=>{if(!document.hidden)Kanal.baglan();});
