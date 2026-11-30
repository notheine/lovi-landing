// Existing links to the application keep working after the root becomes a landing page.
const legacyUrl=new URL(window.location.href);
const legacyHash=new URLSearchParams(legacyUrl.hash.slice(1));
const legacyPath=['/telegram-login.html','/telegram-join.html','/install.html','/auth/callback','/auth/callback/','/admin'].includes(legacyUrl.pathname)||legacyUrl.pathname.startsWith('/admin/');
if(legacyPath||['code','telegram','telegram_login','token_hash'].some(key=>legacyUrl.searchParams.has(key))||['tab','access_token','refresh_token','error_description'].some(key=>legacyHash.has(key))){
  const appUrl=new URL('https://my.lovimo.app/');
  appUrl.pathname=legacyUrl.pathname;
  appUrl.search=legacyUrl.search;appUrl.hash=legacyUrl.hash;
  window.location.replace(appUrl.href);
}
