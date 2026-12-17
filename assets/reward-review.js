window.renderRewardReview = function ({pw, url, frame, dropdown, iphoneSizes, fitFrames, table}) {
  const devices = [...iphoneSizes, ['466x678','iPhone Duo · Màn ngoài'], ['duo-partial','iPhone Duo · Màn trong · Gập một phần'], ['951x669','iPhone Duo · Màn trong · Mở phẳng']];
  for (const [name,w,h] of [['iPad mini',744,1133],['iPad Pro 11″',834,1210],['iPad Pro 13″',1032,1376]]) {
    devices.push([`${w}x${h}`,`${name} · Dọc`],[`${h}x${w}`,`${name} · Ngang`]);
  }
const translations={
 "en": {
  "title": "Keep the glow going",
  "message": "No free controls left.\nWatch an ad to get %d more.",
  "watch_ad": "Watch ad (%d more)",
  "progress": "Ads watched: %1$d/%2$d",
  "continue": "Continue without controls",
  "ad_unavailable": "No ad is available right now. Please try again later.",
  "offline_title": "You’re offline",
  "offline_message": "Reconnect to watch an ad\nand claim your reward.",
  "check_connection": "Check connection",
  "limit_title": "Out of free controls",
  "limit_message": "More free controls in",
  "got_it": "Got it"
 },
 "vi": {
  "title": "Giữ ánh sáng tiếp tục",
  "message": "Bạn đã hết lượt điều khiển miễn phí.\nXem quảng cáo để nhận thêm %d lượt.",
  "watch_ad": "Xem quảng cáo (+%d lượt)",
  "progress": "Đã xem: %1$d/%2$d quảng cáo",
  "continue": "Tiếp tục mà không điều khiển",
  "ad_unavailable": "Hiện chưa có quảng cáo. Vui lòng thử lại sau.",
  "offline_title": "Bạn đang ngoại tuyến",
  "offline_message": "Kết nối lại mạng để xem quảng cáo\nvà nhận phần thưởng.",
  "check_connection": "Kiểm tra kết nối",
  "limit_title": "Đã hết lượt điều khiển miễn phí",
  "limit_message": "Lượt miễn phí mới sau",
  "got_it": "Đã hiểu"
 },
 "da": {
  "title": "Hold lyset tændt",
  "message": "Ingen gratis styringer tilbage.\nSe en reklame for at få %d mere.",
  "watch_ad": "Se reklame (%d mere)",
  "progress": "Sete annoncer: %1$d/%2$d",
  "continue": "Fortsæt uden styring",
  "ad_unavailable": "Ingen annonce er tilgængelig lige nu. Prøv igen senere.",
  "offline_title": "Du er offline",
  "offline_message": "Opret forbindelse igen for at se en annonce\nog få din belønning.",
  "check_connection": "Tjek forbindelsen",
  "limit_title": "Ingen gratis styringer tilbage",
  "limit_message": "Flere gratis styringer om",
  "got_it": "Forstået"
 },
 "de": {
  "title": "Lass das Licht weiterleuchten",
  "message": "Keine kostenlosen Steuerungen mehr.\nSieh dir Werbung an, um %d weitere zu erhalten.",
  "watch_ad": "Werbung ansehen (+%d)",
  "progress": "Angesehene Werbung: %1$d/%2$d",
  "continue": "Ohne Steuerung fortfahren",
  "ad_unavailable": "Gerade ist keine Werbung verfügbar. Bitte versuche es später erneut.",
  "offline_title": "Du bist offline",
  "offline_message": "Verbinde dich erneut, um eine Werbung anzusehen\nund deine Belohnung zu erhalten.",
  "check_connection": "Verbindung prüfen",
  "limit_title": "Keine kostenlosen Steuerungen mehr",
  "limit_message": "Neue kostenlose Steuerungen in",
  "got_it": "Verstanden"
 },
 "es": {
  "title": "Mantén la luz encendida",
  "message": "No te quedan controles gratis.\nMira un anuncio para obtener %d más.",
  "watch_ad": "Ver anuncio (%d más)",
  "progress": "Anuncios vistos: %1$d/%2$d",
  "continue": "Continuar sin controles",
  "ad_unavailable": "No hay anuncios disponibles ahora. Inténtalo más tarde.",
  "offline_title": "Estás sin conexión",
  "offline_message": "Vuelve a conectarte para ver un anuncio\ny conseguir tu recompensa.",
  "check_connection": "Comprobar conexión",
  "limit_title": "Sin controles gratis",
  "limit_message": "Más controles gratis en",
  "got_it": "Entendido"
 },
 "fr-FR": {
  "title": "Gardez la lumière allumée",
  "message": "Plus de contrôles gratuits.\nRegardez une pub pour en obtenir %d de plus.",
  "watch_ad": "Voir la pub (+%d)",
  "progress": "Publicités regardées : %1$d/%2$d",
  "continue": "Continuer sans contrôles",
  "ad_unavailable": "Aucune publicité n'est disponible pour le moment. Réessayez plus tard.",
  "offline_title": "Vous êtes hors ligne",
  "offline_message": "Reconnectez-vous pour regarder une publicité\net obtenir votre récompense.",
  "check_connection": "Vérifier la connexion",
  "limit_title": "Plus de contrôles gratuits",
  "limit_message": "Nouveaux contrôles gratuits dans",
  "got_it": "Compris"
 },
 "it": {
  "title": "Mantieni la luce accesa",
  "message": "Nessun controllo gratuito rimasto.\nGuarda un annuncio per averne altri %d.",
  "watch_ad": "Guarda l'annuncio (+%d)",
  "progress": "Pubblicità guardate: %1$d/%2$d",
  "continue": "Continua senza controlli",
  "ad_unavailable": "Nessuna pubblicità disponibile al momento. Riprova più tardi.",
  "offline_title": "Sei offline",
  "offline_message": "Riconnettiti per guardare una pubblicità\ne ottenere la tua ricompensa.",
  "check_connection": "Controlla connessione",
  "limit_title": "Controlli gratuiti esauriti",
  "limit_message": "Nuovi controlli gratuiti tra",
  "got_it": "Ho capito"
 },
 "ja": {
  "title": "光をつけたままに",
  "message": "無料の操作回数がなくなりました。\n広告を見て%d回分を追加しましょう。",
  "watch_ad": "広告を見る（+%d回）",
  "progress": "視聴した広告：%1$d/%2$d",
  "continue": "操作せずに続ける",
  "ad_unavailable": "現在表示できる広告がありません。後でもう一度お試しください。",
  "offline_title": "オフラインです",
  "offline_message": "再接続して広告を見ると、\n特典を受け取れます。",
  "check_connection": "接続を確認",
  "limit_title": "無料の操作回数がありません",
  "limit_message": "次の無料操作まで",
  "got_it": "OK"
 },
 "nl": {
  "title": "Houd het licht aan",
  "message": "Geen gratis bedieningen meer.\nBekijk een advertentie voor %d extra.",
  "watch_ad": "Advertentie bekijken (+%d)",
  "progress": "Bekeken advertenties: %1$d/%2$d",
  "continue": "Doorgaan zonder bediening",
  "ad_unavailable": "Er is nu geen advertentie beschikbaar. Probeer het later opnieuw.",
  "offline_title": "Je bent offline",
  "offline_message": "Maak opnieuw verbinding om een advertentie te bekijken\nen je beloning te krijgen.",
  "check_connection": "Verbinding controleren",
  "limit_title": "Geen gratis bedieningen meer",
  "limit_message": "Nieuwe gratis bedieningen over",
  "got_it": "Begrepen"
 },
 "zh-Hans": {
  "title": "让灯光继续闪耀",
  "message": "免费控制次数已用完。\n观看广告即可再获得 %d 次。",
  "watch_ad": "观看广告（+%d 次）",
  "progress": "已观看广告：%1$d/%2$d",
  "continue": "不使用控制，继续",
  "ad_unavailable": "当前没有可用的广告，请稍后再试。",
  "offline_title": "你已离线",
  "offline_message": "重新连接网络即可观看广告，\n并领取奖励。",
  "check_connection": "检查网络连接",
  "limit_title": "免费控制次数已用完",
  "limit_message": "距离下次免费控制还有",
  "got_it": "知道了"
 }
};
const languages=[
 [
  "en",
  "English"
 ],
 [
  "vi",
  "Tiếng Việt"
 ],
 [
  "da",
  "Dansk"
 ],
 [
  "de",
  "Deutsch"
 ],
 [
  "es",
  "Español"
 ],
 [
  "fr-FR",
  "Français"
 ],
 [
  "it",
  "Italiano"
 ],
 [
  "ja",
  "日本語"
 ],
 [
  "nl",
  "Nederlands"
 ],
 [
  "zh-Hans",
  "简体中文"
 ]
];
const requestedLang=new URLSearchParams(location.search).get('lang');
const lang=languages.some(([code])=>code===requestedLang)?requestedLang:'en';
const copy=translations[lang];
  const states = [['open','Mời xem quảng cáo'],['progress','Đã xem 1/2 quảng cáo'],['unavailable','Không có quảng cáo'],['offline','Mất mạng · Bấm nút xem quảng cáo để thử'],['selected','Hết lượt · đếm ngược'],['dismissed','Đã đóng']];
  const asset = name => url(`apps/smarthue/reward-popup/assets/reward-gifts/black-gift-${name}.png`);
  const download = url('downloads/smarthue-reward-popup.zip?v=xlsx1');
  const deviceParams = device => device === 'duo-partial' ? {device:'951x669', posture:'partial'} : {device};
  const controls = prefix => `<div class="box"><h3>Ngôn ngữ</h3>${dropdown(prefix+'-lang','Ngôn ngữ',languages,lang)}</div><div class="box"><h3>Màn hình</h3>${dropdown(prefix+'-device','Màn hình',devices,'default')}</div><div class="box"><h3>Trạng thái</h3>${dropdown(prefix+'-state','Trạng thái',states,'open')}</div>`;
  const demo = (label,params) => `<figure class="ob-f">${frame(pw,'',{...params,lang,ui:'xlsx1'})}<figcaption class="phone-caption">${label}</figcaption></figure>`;
  const resources = [['base','Thân hộp'],['lid','Nắp và nơ'],['free','Vé FREE'],['control','Vé LIGHT CONTROL']].map(([id,label])=>`<div class="box"><img loading="lazy" src="${asset(id)}" alt="${label}"><h3>${label}</h3><a href="${asset(id)}" download>Tải PNG</a></div>`).join('');
  const docs = {
    'Gói dev': `<p>Prototype HTML, ảnh PNG trong suốt và chuyển động CSS.</p><a class="download" href="${download}" download>Tải gói dev</a>`,
    'Mất mạng':'<p>Tắt mạng → mở app → mở Reward. Vẫn hiện Watch ad. Chỉ khi bấm Watch ad mới báo lỗi, giữ nguyên lượt. Khi báo lỗi, hộp quà và hai vé chuyển đen trắng, vẫn bay. Giữ nguyên vị trí, thứ tự lớp và chuyển động. Thử lại thành công thì khôi phục màu. Reduce Motion vẫn giữ hình tĩnh. Demo mô phỏng mất mạng ở lần bấm đầu. <strong>Check connection mở thẳng Cài đặt hệ thống, không qua bước xác nhận.</strong> Web chỉ mô phỏng. Bật Wi-Fi hoặc dữ liệu di động rồi bấm ‹ SmartHue để quay lại. App kiểm tra kết nối khi trở lại foreground. Có mạng thì trở về lời mời xem, vẫn offline thì giữ popup. Continue without controls đóng popup.</p>',
    'Animation':'<p>Thân hộp và mép trước nổi cùng nhịp. Nắp, vé FREE và vé LIGHT CONTROL chuyển động độc lập. Reduce Motion hiển thị khung tĩnh.</p>',
    'Layer': `<div class="resource-grid">${resources}</div>`,
    'Đo': table(['Thành phần','Kích thước'],[['Popup','Rộng tối đa 338 pt trên iPhone và Duo. iPad mini ×1,25 · Pro 11″ ×1,4 · Pro 13″ ×1,5 cho toàn popup.'],['Duo · Màn trong','Gập một phần: căn giữa nửa phải. Mở phẳng: căn giữa toàn màn.'],['Nút chính','Cao 44 pt'],['Đồng hồ','34 pt, chữ số có độ rộng cố định']]),
    'Font': table(['Thành phần','Font'],[['Tiêu đề','SF Pro Expanded · 22 pt khi mời xem, 20 pt khi hết lượt'],['Watch ad','SF Pro Semibold · 14 pt'],['Got it','SF Pro Semibold · 16 pt']]),
    'Chuỗi': '<p>Ba chuỗi mất mạng chưa được duyệt. Demo dùng 3 lượt và tiến độ 1/2.</p>'+table(['Key',lang],Object.entries(copy).map(([key,value])=>['reward_unlock_'+key,value.replaceAll('\n','<br>')]))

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
    iframe.src=url(pw.preview)+'?'+new URLSearchParams({...deviceParams(device),state,lang,ui:'xlsx1'});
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
