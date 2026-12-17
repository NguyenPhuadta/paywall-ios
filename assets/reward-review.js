window.renderRewardReview = function ({pw, url, frame, dropdown, iphoneSizes, fitFrames, table}) {
  const devices = [...iphoneSizes, ['466x678','iPhone Duo · Màn ngoài'], ['duo-partial','iPhone Duo · Màn trong · Gập một phần'], ['951x669','iPhone Duo · Màn trong · Mở phẳng']];
  for (const [name,w,h] of [['iPad mini',744,1133],['iPad Pro 11″',834,1210],['iPad Pro 13″',1032,1376]]) {
    devices.push([`${w}x${h}`,`${name} · Dọc`],[`${h}x${w}`,`${name} · Ngang`]);
  }
  const requestedLang=new URLSearchParams(location.search).get('lang');
  const lang=['de','da'].includes(requestedLang)?requestedLang:'en';
  const states = [['open','Mời xem quảng cáo'],['offline','Mất mạng · Bấm nút xem quảng cáo để thử'],['selected','Hết lượt · đếm ngược'],['dismissed','Đã đóng']];
  const asset = name => url(`apps/smarthue/reward-popup/assets/reward-gifts/black-gift-${name}.png`);
  const download = url('downloads/smarthue-reward-popup.zip?v=lang2');
  const deviceParams = device => device === 'duo-partial' ? {device:'951x669', posture:'partial'} : {device};
  const controls = prefix => `<div class="box"><h3>Ngôn ngữ</h3>${dropdown(prefix+'-lang','Ngôn ngữ',[['en','English'],['de','Deutsch'],['da','Dansk']],lang)}</div><div class="box"><h3>Màn hình</h3>${dropdown(prefix+'-device','Màn hình',devices,'default')}</div><div class="box"><h3>Trạng thái</h3>${dropdown(prefix+'-state','Trạng thái',states,'open')}</div>`;
  const demo = (label,params) => `<figure class="ob-f">${frame(pw,'',{...params,lang,ui:'lang2'})}<figcaption class="phone-caption">${label}</figcaption></figure>`;
  const resources = [['base','Thân hộp'],['lid','Nắp và nơ'],['free','Vé FREE'],['control','Vé LIGHT CONTROL']].map(([id,label])=>`<div class="box"><img loading="lazy" src="${asset(id)}" alt="${label}"><h3>${label}</h3><a href="${asset(id)}" download>Tải PNG</a></div>`).join('');
  const docs = {
    'Gói dev': `<p>Prototype HTML, ảnh PNG trong suốt và chuyển động CSS.</p><a class="download" href="${download}" download>Tải gói dev</a>`,
    'Mất mạng':'<p>Tắt mạng → mở app → mở Reward. Vẫn hiện Watch ad. Chỉ khi bấm Watch ad mới báo lỗi, giữ nguyên lượt. Khi báo lỗi, hộp quà và hai vé chuyển đen trắng, vẫn bay. Giữ nguyên vị trí, thứ tự lớp và chuyển động. Thử lại thành công thì khôi phục màu. Reduce Motion vẫn giữ hình tĩnh. Demo mô phỏng mất mạng ở lần bấm đầu. <strong>Check connection mở thẳng Cài đặt hệ thống, không qua bước xác nhận.</strong> Web chỉ mô phỏng. Bật Wi-Fi hoặc dữ liệu di động rồi bấm ‹ SmartHue để quay lại. App kiểm tra kết nối khi trở lại foreground. Có mạng thì trở về lời mời xem, vẫn offline thì giữ popup. Continue without controls đóng popup.</p>',
    'Animation':'<p>Thân hộp và mép trước nổi cùng nhịp. Nắp, vé FREE và vé LIGHT CONTROL chuyển động độc lập. Reduce Motion hiển thị khung tĩnh.</p>',
    'Layer': `<div class="resource-grid">${resources}</div>`,
    'Đo': table(['Thành phần','Kích thước'],[['Popup','Rộng tối đa 338 pt trên iPhone và Duo. iPad mini ×1,25 · Pro 11″ ×1,4 · Pro 13″ ×1,5 cho toàn popup.'],['Duo · Màn trong','Gập một phần: căn giữa nửa phải. Mở phẳng: căn giữa toàn màn.'],['Nút chính','Cao 44 pt'],['Đồng hồ','34 pt, chữ số có độ rộng cố định']]),
    'Font': table(['Thành phần','Font'],[['Tiêu đề','SF Pro Expanded · 22 pt khi mời xem, 20 pt khi hết lượt'],['Watch ad','SF Pro Semibold · 14 pt'],['Got it','SF Pro Semibold · 16 pt']]),
    'Chuỗi': lang==='da'?table(['Trạng thái','Dansk'],[['Mời xem','Lad lyset skinne · Du har ingen gratis tryk tilbage. Se en reklame og få 3 mere.'],['Hành động','Se reklame (+3) · Fortsæt uden styring'],['Mất mạng','Du er offline · Gå online igen, se en reklame og få din belønning. · Tjek forbindelsen'],['Hết lượt','Grænsen er nået · Nye gratis tryk om · Forstået']]):lang==='de'?table(['Trạng thái','Deutsch'],[['Mời xem','Lass es leuchten · Keine Gratisaktionen mehr. Hol dir 3 weitere mit einem Spot.'],['Hành động','Werbung ansehen (+3) · Ohne Steuerung fortfahren'],['Mất mạng','Du bist offline · Geh wieder online, sieh dir Werbung an und hol dir deine Belohnung. · Verbindung prüfen'],['Hết lượt','Limit erreicht · Neue Gratisaktionen in · Verstanden']]):table(['Trạng thái','Nội dung'],[['Mời xem','Keep the glow going'],['Mô tả','No free controls left. Watch an ad to get 3 more.'],['Hành động','Watch ad (3 more) · Continue without controls'],['Mất mạng','You’re offline · Reconnect to watch an ad and claim your reward. · Check connection · Continue without controls'],['Hết lượt','Out of free controls · More free controls in · Got it']])
  };
  document.querySelector('#app').innerHTML=`<nav class="pvbar"><span>SmartHue · 09/12/2026</span><a href="${url('apps/smarthue/2026-12-09/')}">Tất cả</a><a href="${url(pw.detail)}" aria-current="page">${pw.name}</a><div class="pvtabs" role="tablist"><button id="tab-view" role="tab" aria-controls="pvView">Xem</button><button id="tab-dev" role="tab" aria-controls="pvDev">Dev</button></div></nav>
  <main id="pvView" class="ob-wrap" role="tabpanel" aria-labelledby="tab-view"><section class="ob-row"><h2>Prototype (bấm thử)</h2><p class="ob-note">Bấm nút xem quảng cáo để mô phỏng lượt quảng cáo cuối, hoặc chọn trực tiếp thiết bị và trạng thái.</p><div class="pt-row"><div>${frame(pw,'prototype')}<p class="phone-caption">Prototype<small id="caption"></small></p></div><aside class="pt-side">${controls('view')}<button class="ob-btn" id="reopen">Mở lại popup</button></aside></div></section>
  <div class="ob-top"><div><h1 class="ob-h1">${pw.name}</h1><p class="ob-sub">Handpicked option 09 · SmartHue · 09/12/2026</p><button class="ob-btn" id="replay">Phát lại chuyển động</button></div><div class="box"><h3>Brief thiết kế</h3><p>Cho người dùng nhận thêm 3 lượt điều khiển đèn qua quảng cáo. Khi hết lượt, hiển thị thời gian đến lần cấp lại ngay trong popup.</p></div></div>
  ${[['Demo responsive · iPhone',devices.slice(0,9)],['Demo responsive · iPhone Duo và iPad',devices.slice(9)]].map(([title,list])=>`<section class="ob-row"><h2>${title}</h2><div class="ob-frames">${list.map(([device,label])=>demo(label,deviceParams(device))).join('')}</div></section>`).join('')}<section class="ob-row"><h2>Demo các trạng thái</h2><div class="ob-frames">${states.map(([state,label])=>demo(label,{state})).join('')}</div></section><section class="ob-row"><h2>Tài nguyên hộp quà</h2><div class="resource-grid">${resources}</div></section></main>
  <main id="pvDev" class="dev-wrap" role="tabpanel" aria-labelledby="tab-dev" hidden><header class="pvdh"><div><h1>${pw.name}</h1><p>Handpicked option 09 · SmartHue · 09/12/2026</p></div><a class="download" href="${download}" download>Tải gói dev</a></header><div class="pvdg"><aside class="pvdl"><div class="pvdc">${controls('dev')}</div><div class="dev-stage">${frame(pw,'dev-phone')}</div></aside><div class="pvdr"><div class="pvdn">${Object.keys(docs).map(label=>`<button role="tab" data-doc="${label}">${label}</button>`).join('')}</div><section class="dev-panel" id="dev-content"></section></div></div></main>`;
  const $=s=>document.querySelector(s);
  for(const select of document.querySelectorAll('[data-control$="-lang"]')) select.onchange=()=>{
    const next=new URL(location.href);
    next.searchParams.set('lang',select.value);
    location.replace(next);
  };
  function render(prefix) {
    const device=$(`[data-control="${prefix}-device"]`).value;
    const state=$(`[data-control="${prefix}-state"]`).value;
    const iframe=$(prefix==='view'?'#prototype iframe':'#dev-phone iframe');
    iframe.title=`${pw.name} · ${states.find(x=>x[0]===state)[1]}`;
    iframe.src=url(pw.preview)+'?'+new URLSearchParams({...deviceParams(device),state,lang,ui:'lang2'});
    fitFrames();
  }
  for(const prefix of ['view','dev']) for(const field of ['device','state']) $(`[data-control="${prefix}-${field}"]`).onchange=()=>render(prefix);
  window.addEventListener('message',e=>{
    if(e.origin!==location.origin||e.data?.type!=='smarthue-review-state'||!states.some(x=>x[0]===e.data.state))return;
    for(const [prefix,id] of [['view','prototype'],['dev','dev-phone']])if(e.source===$(`#${id} iframe`).contentWindow){
      $(`[data-control="${prefix}-state"]`).value=e.data.state;
      if(prefix==='view')$('#caption').textContent=$('[data-control="view-device"]').selectedOptions[0].text+' · '+$('[data-control="view-state"]').selectedOptions[0].text;
    }
  });
  $('#reopen').onclick=()=>{$('[data-control="view-state"]').value='open';render('view')};
  $('#replay').onclick=()=>render('view');
  function tabs(){const dev=location.hash==='#dev';$('#pvDev').hidden=!dev;$('#pvView').hidden=dev;for(const [key,active] of [['dev',dev],['view',!dev]])$('#tab-'+key).setAttribute('aria-selected',active);const current=dev?'dev':'view';if(!$(dev?'#dev-phone iframe':'#prototype iframe').hasAttribute('src'))render(current);fitFrames()}
  $('#tab-view').onclick=()=>location.hash='view';$('#tab-dev').onclick=()=>location.hash='dev';window.addEventListener('hashchange',tabs);
  document.querySelectorAll('[data-doc]').forEach(btn=>btn.onclick=()=>{document.querySelectorAll('[data-doc]').forEach(b=>b.setAttribute('aria-selected',b===btn));$('#dev-content').innerHTML=docs[btn.dataset.doc]});
  $('[data-doc]').click();tabs();
};
