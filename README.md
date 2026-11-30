# Oficina

Agentes gratuitos para designers que constroem com IA. Cada pasta é um agente do Claude Code, independente, sem kit nem dependência.

## Agentes

- [`human-copy-reviewer`](human-copy-reviewer/): revisa textos em PT-BR e inglês e tira os vícios que fazem a escrita parecer feita por IA, sem mudar a voz, os fatos nem o vocabulário de quem escreveu.

## Como instalar

Copie o arquivo `agents/*.md` da pasta do agente para uma destas pastas:

- `~/.claude/agents/` para usar em todos os projetos;
- `.claude/agents/` na raiz de um projeto para usar só nele.

Exemplo:

```
cp human-copy-reviewer/agents/human-copy-reviewer.md ~/.claude/agents/
```

Abra uma sessão nova do Claude Code. O agente aparece em `/agents`. Cada pasta tem seu próprio README com uso e exemplos.

## Licença

MIT. Veja `LICENSE`.

---

## English

Free agents for designers who build with AI. Each folder is a standalone Claude Code agent, with no kit and no dependencies.

### Agents

- [`human-copy-reviewer`](human-copy-reviewer/): reviews copy in PT-BR and English and removes the tells that make text read as AI-written, keeping the author's voice, facts and vocabulary.

### Install

Copy the folder's `agents/*.md` file to `~/.claude/agents/` (every project) or `.claude/agents/` (one project), then open a new Claude Code session. Each folder has its own README with usage and examples.

### License

MIT. See `LICENSE`.
