// The host supplies the device family and the active DUO display.
function showsSmartHueBanner(family, display) {
  return family === 'iphone' || (family === 'duo' && display === 'outer-folded');
}

const previewDevices = new Map([
  ...['375x667','375x812','390x844','393x852','402x874','414x896','420x912','430x932','440x956','iphone'].map(id => [id, ['iphone']]),
  ['466x678', ['duo','outer-folded']],
  ['951x669', ['duo','inner']],
  ['duo-partially-folded', ['duo','partially-folded']],
  ['820x1180', ['ipad']],
  ['1180x820', ['ipad']],
]);
const device = new URLSearchParams(location.search).get('device') ?? 'iphone';
const banner = document.querySelector('.banner');
if (banner) banner.hidden = !showsSmartHueBanner(...(previewDevices.get(device) ?? []));

if (banner && device !== 'iphone' && device !== '466x678' && previewDevices.get(device)?.[0] === 'iphone') banner.style.width = '100%';
if (banner && device === 'iphone' && location.search) banner.style.width = '100%';
