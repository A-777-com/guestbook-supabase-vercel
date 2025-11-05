// Замени на свои значения из Supabase!
const SUPABASE_URL = 'https://gilivrwyrkcaezgynugn.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdpbGl2cnd5cmtjYWV6Z3ludWduIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIzNTYyMjIsImV4cCI6MjA3NzkzMjIyMn0.4e-Vdx7Q-6x602DrlJIiHUJzFZ_XZyNmiHCfTc-x9g8';

// Инициализация клиента
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Отправка формы
document.getElementById('entryForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const message = document.getElementById('message').value;

  const { error } = await supabase.from('entries').insert([{ name, message }]);
  if (error) {
    alert('Error: ' + error.message);
  } else {
    loadEntries();
    document.getElementById('entryForm').reset();
  }
});

// Загрузка записей
async function loadEntries() {
  const { data, error } = await supabase.from('entries').select('*').order('created_at', { ascending: false });
  if (error) {
    console.error('Error loading entries:', error);
    return;
  }

  const entriesDiv = document.getElementById('entries');
  entriesDiv.innerHTML = data.map(entry => `
    <div class="entry">
      <strong>${entry.name}</strong> — ${entry.message}
      <br><small>${new Date(entry.created_at).toLocaleString()}</small>
    </div>
  `).join('');
}

// Загружаем при старте
loadEntries();