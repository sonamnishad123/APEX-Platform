function showBanner(message, type = 'error') {
  let banner = document.getElementById('global-banner');
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'global-banner';
    document.body.prepend(banner);
  }
  banner.textContent = message;
  banner.className = `banner ${type}`;
  banner.style.display = 'block';
  setTimeout(() => { banner.style.display = 'none'; }, 3500);
}

function isValidUrl(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function setButtonLoading(button, isLoading, loadingText = 'Loading...') {
  if (!button.dataset.originalText) button.dataset.originalText = button.textContent;
  button.disabled = isLoading;
  button.textContent = isLoading ? loadingText : button.dataset.originalText;
}