'use strict';
/** Cephe kaynakları yalnızca sunucuda tutulur. Alıştırma kahramana ödül yazmaz. */
const Cephe={
  isim:['Orman','Geçit','Ova'], tur:['ok','kalkan','at'],ad:{ok:'Ok',kalkan:'Kalkan',at:'At'},
  prova(){return {tur:0,stok:[2,2,2],sen:[0,0,0],rakip:[0,0,0],hedef:Math.floor(Math.random()*3)};},
  hamle(o,k,ikmal){
    if(o.tur>=10||![0,1,2].includes(k)||ikmal&&!o.stok[k])return false;
    o.tur++;if(ikmal)o.stok[k]--;
    o.sen[k]+=ikmal?3:1;o.rakip[o.hedef]+=2;o.hedef=Math.floor(Math.random()*3);return true;
  },
  async islem(action,values={}){
    const key=JSON.stringify([Kasa.oturum,action,values]);
    if(!this.bek||this.bek.key!==key){
      const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');
      this.bek={key,id};
    }
    const id=this.bek.id;
    const s=await Kasa.api('front',{action,id,...values});
    this.bek=null;return s;
  },
  ac(){
    if(this.dlg)return;
    const z=document.createElement('dialog');z.id='cephe314';z.setAttribute('aria-label','Lonca cepheleri ve pazar');this.dlg=z;
    let data=null,tab='cephe',busy=false,round=null,secili=0;
    const style=document.createElement('style');
    style.textContent=`
#cephe314{position:fixed;inset:0;margin:auto;padding:0;border:1px solid #ad875a;border-radius:16px;width:min(95vw,610px);max-height:91vh;background:linear-gradient(135deg,#102b2c,#211b1c 77%);text-align:left;color:#f4e7ca;overflow:auto;box-shadow:0 20px 52px #000b;overscroll-behavior:contain;font:15px/1.4 system-ui}
#cephe314::backdrop{background:#05090bb9}#cephe314,#cephe314 *{box-sizing:border-box;touch-action:pan-y}
#cephe314 header{position:sticky;top:0;background:#102324;display:flex;align-items:center;justify-content:space-between;z-index:1;padding:8px 14px;border-bottom:1px solid #987853}
#cephe314 strong{color:#fbd492;font-size:18px}#cephe314 section{padding:12px 15px 15px}
#cephe314 :is(input,button,select){font:600 14px system-ui;border:1px solid #87725a;color:#ffebc8;min-height:43px;padding:7px 11px;background:#332822;margin:3px 4px 3px 0;border-radius:8px;max-width:100%;white-space:normal}
#cephe314 :is(input,select){user-select:text;background:#101c1c;font-size:16px;width:100%}#cephe314 input::placeholder{color:#c3bca9}
#cephe314 button.g{background:#f5c776;color:#261509}#cephe314 button:disabled{opacity:.5}
#cephe314 article{margin:10px 0;padding:10px 12px;border-radius:10px;background:#11212191;border:1px solid #a890684d;overflow-wrap:anywhere}
#cephe314 h3{font:700 16px system-ui;color:#fcd790;margin:6px 0}#cephe314 p{font:14px/1.45 system-ui;color:#e2e0cb;margin:6px 0;overflow-wrap:anywhere}
#cephe314 meter{display:block;width:100%;height:14px;accent-color:#6dcab0}
#cephe314 aside{position:sticky;bottom:0;background:#172223;color:#ffce8e;font-size:14px;padding:8px 15px}#cephe314 aside:empty{display:none}
`;
    const body=document.createElement('section'),msg=document.createElement('aside');msg.setAttribute('role','status');
    const el=(tag,text='',parent=body)=>{let n=document.createElement(tag);n.textContent=text;parent.append(n);return n};
    const head=el('header','',z);el('strong','Üç Sancak',head);z.append(style,body,msg);
    const fail=e=>{msg.textContent=e.message||'Bağlantı kurulamadı.'};
    const close=()=>{z.remove();this.dlg=null;};
    const btn=(text,fn,active=false,target=body)=>{
      const b=el('button',text,target);if(active)b.className='g';b.type='button';
      b.onclick=async()=>{if(busy)return;busy=true;b.disabled=true;msg.textContent='';
        try{await fn()}catch(e){fail(e)}finally{busy=false;b.disabled=false}
      };return b;
    };
    btn('Kapat',close,false,head);
    const p=(t,parent)=>el('p',t,parent);
    const field=(label,max=18,type='text')=>{const n=el('input');n.type=type;n.maxLength=max;n.placeholder=label;n.setAttribute('aria-label',label);n.autocomplete='off';n.spellcheck=false;return n};
    const box=t=>{let a=el('article');el('h3',t,a);return a;};
    const ask=(text,run)=>{body.replaceChildren();body.scrollTop=0;z.scrollTop=0;p(text);btn('Vazgeç',draw);btn('Onayla',run,true);};
    const send=async(action='state',args={},success='')=>{
      msg.textContent='Sunucu yanıtı bekleniyor…';
      try{
        const s=await this.islem(action,args);if(!z.isConnected)return;data=s;draw();msg.textContent=success;
      }catch(e){if(z.isConnected)draw();throw e}
    };
    const drawer=()=>{
      if(!round)round=this.prova();
      const turn=round.tur,done=turn>=10;
      const won=round.sen.filter((n,i)=>n>round.rakip[i]).length;
      el('h3',done?(won>=2?'Zafer':'Alıştırma bitti')+' · '+won+' cephe':'Hamle '+(turn+1)+' / 10');
      p('İki cepheyi üstün bitir. Rakip her tur ilan ettiği yere 2 güç ekler. Malzemeli hamle 3, normal hamle 1 güç verir. Alıştırmanın hesaba etkisi yoktur.');
      if(!done)p('Rakibin sıradaki hedefi • '+this.isim[round.hedef]);
      this.isim.forEach((n,i)=>{
        const a=box(n+' · Sen '+round.sen[i]+' / Rakip '+round.rakip[i]);
        const meter=el('meter','',a);meter.max=Math.max(1,round.sen[i]+round.rakip[i]);meter.value=round.sen[i];meter.setAttribute('aria-label',n);
        if(!done){
          const take=ik=>{if(this.hamle(round,i,ik))draw()};
          btn('İlerle +1',()=>take(false),false,a);btn(this.ad[this.tur[i]]+' +3 ('+round.stok[i]+')',()=>take(true),true,a).disabled=!round.stok[i]
        }
      });
      if(done)btn('Yeniden oyna',()=>{round=null;draw()},true);
    };
    const draw=()=>{
      body.replaceChildren();z.scrollTop=0;
      for(const [k,n]of [['cephe','Lonca savaşı'],['pazar','Pazar'],['yerel','Alıştırma']]){
        btn(n,async()=>{tab=k;draw();if(k!=='yerel'&&Kasa.oturum&&!data)await send()},k===tab);
      }
      if(tab==='yerel'){drawer();return}
      if(!Kasa.oturum){
        p('Hesaplı oyun için test sunucusuna giriş yap. Alıştırma çevrimdışı oynanabilir.');
        btn('Hesap ekranı',()=>{close();Kasa.ac('yedek')},true);return;
      }
      if(!data){btn('Verileri getir',()=>send());return}
      p(Kasa.hesap+'  ·  '+data.coins+' pazar pulu  ·  '+data.energy+' hamle');
      p(this.tur.map(t=>this.ad[t]+' × '+data.stock[t]).join('   •   '));
      p('Bu birimler karakterin altınından, çantasından ve Oba kaydından ayrıdır.');
      if(tab==='cephe'){
        const g=data.guild;
        if(!g){
          el('h3','Kendi loncanı kur');const name=field('Lonca adı · 3–18 harf');
          btn('Kur',()=>send('found',{name:name.value.trim()},'Lonca kuruldu.'),true);
          el('h3','Davetle katıl');const code=field('Lonca kodu',10);
          btn('Katıl',()=>send('join',{code:code.value.trim()},'Loncaya katıldın.'));
        }else{
          el('h3',g.name+' · '+g.size+'/25');p('Davet kodu • '+g.code);
          p('Her gün 10 hamle. Doğru ikmalle +3, ikmalsiz +1 güç. Üç cephenin toplam gücü sıralamayı belirler. Gün Türkiye saatiyle gece yarısında yenilenir.');
          data.lanes.forEach((l,i)=>{
            const k=this.tur[i],a=box(this.isim[i]+' · Loncan '+l.score);
            p('Önde • '+l.leader+' · '+l.high,a);
            const go=kind=>send('march',{lane:i,kind},'Hamle kaydedildi.');
            btn('İlerle +1',()=>go('yalin'),false,a).disabled=!data.energy;
            btn(this.ad[k]+' kullan +3',()=>go(k),true,a).disabled=!data.energy||!data.stock[k];
          });
          btn('Loncadan ayrıl',()=>ask('Bugün hamle yaptıysan yarın ayrılabilirsin. Son üye ayrıldığında lonca kapanır.',()=>send('leave',{},'Loncadan ayrıldın.')));
        }
        el('h3','Günün sıralaması');
        if(!data.top.length)p('İlk hamleyi yapan lonca burada görünecek.');
        data.top.forEach((t,i)=>p((i+1)+'. '+t.name+' · '+t.points+' güç'));
      }else{
        el('h3','Bir ikmal sat');
        const sel=el('select');sel.setAttribute('aria-label','İkmal');
        this.tur.forEach((k,i)=>{const o=el('option',this.ad[k]+' · '+data.stock[k]+' adet',sel);o.value=k;o.selected=i===secili});
        sel.onchange=()=>{secili=sel.selectedIndex};
        const price=field('Fiyat · 1–100 pul',3,'number');price.min=1;price.max=100;price.value='5';
        const to=field('Özel satış için hesap adı · isteğe bağlı',32);
        btn('İlanı incele',()=>{
          const a={kind:sel.value,price:Number(price.value),to:to.value.trim().toLowerCase()};
          if(!Number.isInteger(a.price)||a.price<1||a.price>100)throw Error('Fiyat 1–100 arasında tam sayı olmalı.');
          ask('1 '+this.ad[a.kind]+' için '+a.price+' pul. '+(a.to?'Sadece '+a.to+' alabilir.':'Herkes alabilir.')+' Satış olana kadar ikmal pazarda tutulur.',()=>send('post',a,'İlan açıldı.'));
        },true);
        el('h3','İlanlar');
        if(!data.orders.length)p('Henüz ilan yok.');
        for(const o of data.orders){
          const a=box(this.ad[o.kind]+' · '+o.price+' pul'+(o.private?' · Özel':''));
          p(o.seller,a);
          if(o.own)btn('İlanı geri çek',()=>send('cancel',{order:o.id},'İkmal geri alındı.'),false,a);
          else btn('Satın al',()=>ask('1 '+this.ad[o.kind]+' için '+o.price+' pul öde?',()=>send('buy',{order:o.id},'İkmal eklendi.')),true,a).disabled=o.price>data.coins;
        }
      }
      btn('Yenile',()=>send());
    };
    document.body.append(z);
    z.addEventListener('keydown',e=>e.stopPropagation());
    z.oncancel=e=>{e.preventDefault();if(!busy)close()};
    if(z.showModal)z.showModal();else{z.setAttribute('open','');z.style.zIndex='2147483646'}
    if(typeof window.geri==='function'&&!this.geriBagli){
      const back=window.geri;this.geriBagli=true;
      window.geri=()=>{if(!this.dlg)return back();this.dlg.remove();this.dlg=null;return 1;};
    }
    draw();if(Kasa.oturum){busy=true;send().catch(fail).finally(()=>{busy=false})}
  }
};
ACT.cephe=()=>Cephe.ac();
