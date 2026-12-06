const QR_SIZE = 248;
const QUIET_ZONE = 4;
const SHAREABLE_PROTOCOLS = ['http:', 'https:'];

qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];

function createQr(text) {
  for (const level of ['M', 'L']) {
    try {
      const qr = qrcode(0, level);
      qr.addData(text);
      qr.make();
      return qr;
    } catch {
      continue;
    }
  }
  return null;
}

function drawQr(canvas, qr) {
  const count = qr.getModuleCount();
  const total = count + QUIET_ZONE * 2;
  const cell = Math.ceil((QR_SIZE * devicePixelRatio) / total);
  const ctx = canvas.getContext('2d');

  canvas.width = canvas.height = total * cell;
  canvas.style.width = canvas.style.height = `${QR_SIZE}px`;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#000000';

  for (let row = 0; row < count; row++) {
    for (let col = 0; col < count; col++) {
      if (qr.isDark(row, col)) {
        ctx.fillRect((col + QUIET_ZONE) * cell, (row + QUIET_ZONE) * cell, cell, cell);
      }
    }
  }
  canvas.hidden = false;
}

function isShareable(url) {
  try {
    return SHAREABLE_PROTOCOLS.includes(new URL(url).protocol);
  } catch {
    return false;
  }
}

async function main() {
  const message = document.getElementById('message');
  const urlText = document.getElementById('url');
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const url = tab?.url;

  if (!url || !isShareable(url)) {
    message.textContent = 'You cannot open this page on a different device.';
    return;
  }

  urlText.textContent = url;
  urlText.title = url;

  const qr = createQr(url);
  if (!qr) {
    message.textContent = 'This URL is too long for a QR code.';
    return;
  }

  drawQr(document.getElementById('qr'), qr);
  message.textContent = 'Scan this code with your phone camera.';
}

main();
