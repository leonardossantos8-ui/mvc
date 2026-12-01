const form = document.getElementById('form-mensagem');
const nome = document.getElementById('nome');
const texto = document.getElementById('texto');
const btnEnviar = document.getElementById('btn-enviar');
const aviso = document.getElementById('aviso');
const lista = document.getElementById('lista-mensagens');

async function atualizarMensagens() {
  try {
    const resposta = await fetch('/mensagens', { cache: 'no-store' });
    if (!resposta.ok) throw new Error('Não foi possível carregar mensagens.');
    const mensagens = await resposta.json();

    lista.replaceChildren();

    for (const msg of mensagens) {
      const li = document.createElement('li');
      li.className = 'item-mensagem';

      const cabecalho = document.createElement('div');
      cabecalho.className = 'item-cabecalho';

      const autor = document.createElement('span');
      autor.className = 'item-usuario';
      autor.textContent = msg.usuario;

      const horario = document.createElement('span');
      horario.textContent = new Date(msg.data).toLocaleString('pt-BR');

      const corpo = document.createElement('p');
      corpo.className = 'item-texto';
      corpo.textContent = msg.texto;

      cabecalho.append(autor, horario);
      li.append(cabecalho, corpo);
      lista.append(li);
    }
  } catch (erro) {
    aviso.textContent = erro.message;
  }
}

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  aviso.textContent = '';
  btnEnviar.disabled = true;

  try {
    const resposta = await fetch('/mensagens', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usuario: nome.value, texto: texto.value })
    });

    const dados = await resposta.json();
    if (!resposta.ok) {
      throw new Error(dados.erro || 'Erro ao enviar mensagem.');
    }

    texto.value = '';
    await atualizarMensagens();
  } catch (erro) {
    aviso.textContent = erro.message;
  } finally {
    btnEnviar.disabled = false;
  }
});

await atualizarMensagens();
setInterval(atualizarMensagens, 3000);