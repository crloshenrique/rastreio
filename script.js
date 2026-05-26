const SUPABASE_URL = 'https://ozbjlecvpykhttqclvza.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im96YmpsZWN2cHlraHR0cWNsdnphIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk3ODQ3NTEsImV4cCI6MjA5NTM2MDc1MX0.5du0MHmwouigcnFwUEoJsBHX3FsHXIEUZGGHhbmagL8';
const _supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

document.getElementById('form-encomenda').addEventListener('submit', async (e) => {
  e.preventDefault();

  const descricao = document.getElementById('descricao').value;
  const codigo = document.getElementById('codigo').value;
  const plataforma = document.getElementById('plataforma').value;

  const { error } = await _supabase
    .from('encomendas')
    .insert([{ descricao, codigo_rastreio: codigo, plataforma }]);

  const msg = document.getElementById('mensagem');

  if (error) {
    msg.textContent = 'Erro ao cadastrar: ' + error.message;
  } else {
    msg.textContent = 'Encomenda cadastrada com sucesso!';
    document.getElementById('form-encomenda').reset();
  }
});

async function testarRastreio() {
  const codigo = document.getElementById('codigo-teste').value;

  try {
    const response = await fetch(
      'https://ozbjlecvpykhttqclvza.supabase.co/functions/v1/rastrear',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im96YmpsZWN2cHlraHR0cWNsdnphIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk3ODQ3NTEsImV4cCI6MjA5NTM2MDc1MX0.5du0MHmwouigcnFwUEoJsBHX3FsHXIEUZGGHhbmagL8'
        },
        body: JSON.stringify({ codigo })
      }
    );

    console.log('status:', response.status);
    const text = await response.text();
    console.log('resposta:', text);
    document.getElementById('resultado').textContent = text;

  } catch (err) {
    console.log('erro:', err);
  }
}