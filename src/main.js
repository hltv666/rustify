import './style.css';

const clientId = import.meta.env.VITE_SPOTIFY_CLIENT_ID || '';
const redirectUri = 'http://127.0.0.1:8888/callback';
const scopes = ['user-read-private','user-read-email','playlist-read-private','playlist-read-collaborative','user-library-read'];
const $ = (id) => document.getElementById(id);

function randomString(length=64) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~';
  const bytes = crypto.getRandomValues(new Uint8Array(length));
  return [...bytes].map(x => chars[x % chars.length]).join('');
}
async function sha256(plain) {
  const data = new TextEncoder().encode(plain);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return btoa(String.fromCharCode(...new Uint8Array(digest))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
async function login() {
  if (!clientId) {
    alert('Сначала добавьте VITE_SPOTIFY_CLIENT_ID в файл .env. Инструкция находится в README.md.');
    return;
  }
  const verifier = randomString();
  const challenge = await sha256(verifier);
  sessionStorage.setItem('pkce_verifier', verifier);
  const state = randomString(16);
  sessionStorage.setItem('oauth_state', state);
  const params = new URLSearchParams({
    response_type:'code', client_id:clientId, scope:scopes.join(' '),
    redirect_uri:redirectUri, code_challenge_method:'S256',
    code_challenge:challenge, state
  });
  window.location.href = `https://accounts.spotify.com/authorize?${params}`;
}
$('login-btn').addEventListener('click', login);
$('welcome-login').addEventListener('click', login);

document.querySelectorAll('.nav-item').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.nav-item').forEach(x => x.classList.remove('active'));
  button.classList.add('active');
  const view = button.dataset.view;
  const headings = {home:'Главная',search:'Поиск',library:'Моя медиатека'};
  $('content').innerHTML = `<h2>${headings[view]}</h2><p class="muted">Подключение Spotify и загрузка данных будут добавлены следующим этапом.</p>`;
}));

// OAuth callback exchange is intentionally not faked. A local callback listener
// and secure token storage are the next implementation step in the Tauri backend.
const params = new URLSearchParams(location.search);
if (params.has('code')) {
  $('account-label').textContent = 'Получен код авторизации';
  $('content').insertAdjacentHTML('afterbegin',
    '<p class="muted">Код авторизации получен. Следующий этап — обмен кода на токен через PKCE в локальном Rust backend.</p>');
}
