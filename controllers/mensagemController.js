// [MVC] Controller: recebe req/res, valida entradas e define respostas HTTP.
import { lerMensagens, criarMensagem, buscarMensagem, contarMensagens } from "../models/mensagemModel.js";

// Validação e envio (Sprint 05).
export const enviarMensagem = (req, res) => {
  const { usuario, texto } = req.body ?? {};
  if (typeof usuario !== "string" || !usuario.trim() ||
      typeof texto !== "string" || !texto.trim()) {
    return res.status(400).json({ erro: "Informe usuário e mensagem." });
  }
  if (usuario.trim().length > 40 || texto.trim().length > 500) {
    return res.status(400).json({ erro: "Nome ou mensagem muito longos." });
  }
  // Solicita ao Model a criação; o Controller cuida da resposta HTTP.
  const tarefa = criarMensagem(usuario, texto);
  tarefa.then(nova => res.status(201).json(nova)).catch(erro => {
    console.error(erro);
    res.status(500).json({ erro: "Não foi possível salvar a mensagem." });
  });
};

// Listagem (Sprint 04).
export const listarMensagens = async (req, res) => {
  try { res.json(await lerMensagens()); }
  catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Não foi possível ler as mensagens." });
  }
};

// Consulta por ID (Sprint 04).
export const consultarMensagem = async (req, res) => {
  try {
    const mensagem = await buscarMensagem(req.params.id);
    if (!mensagem) return res.status(404).json({ erro: "Mensagem não encontrada." });
    res.json(mensagem);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Falha ao consultar mensagem." });
  }
};

// Contagem (Sprint 04).
export const totalMensagens = async (req, res) => {
  try { res.json({ total: await contarMensagens() }); }
  catch (erro) { res.status(500).json({ erro: "Falha na contagem." }); }
};
// [MVC] Controller das rotas informativas da Sprint 01.
export const status = (req, res) => res.json({ status: "online", sprint: 6 });
export const sobre = (req, res) => res.send("Mensageiro Local com Node.js, Express e ES Modules.");