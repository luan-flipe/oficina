# human-copy-reviewer

Um subagente do Claude Code que revisa textos e tira os vícios que fazem a escrita parecer feita por IA. Funciona em português (PT-BR) e inglês, detecta o idioma sozinho e preserva a voz, os fatos e o vocabulário de quem escreveu.

Um arquivo só. Não depende de kit, pacote nem configuração. Faz parte da [Oficina](../README.md), o repositório `luan-flipe/oficina`.

## O que ele faz

- Lê o texto colado na conversa ou o caminho de um arquivo.
- Aponta cada vício encontrado: a linha e o trecho, o padrão e uma reescrita.
- Entrega o texto inteiro revisado.
- Muda só o que é vício ou está claramente pior. Texto limpo volta igual.
- Nunca inventa dado, número, exemplo ou promessa. Quando falta um fato para a frase ficar concreta, marca `[FALTA: ...]` (ou `[NEED: ...]` em inglês) para você preencher.
- Zero travessão no resultado.

O que ele procura: travessão como pausa dramática, "não é X, é Y", listas de negação ("sem X, sem Y, sem Z"), frases que continuam depois do ponto com gerúndio, perguntas que o próprio texto responde ("O resultado?"), aberturas prontas e palavras da moda ("no mundo de hoje", "potencialize", "jornada", "solução completa", "vale ressaltar"), tríades em todo lugar, frase de efeito no fechamento, ritmo todo igual, intensificadores ("realmente", "extremamente"), emoji como marcador de lista e títulos Com Todas As Iniciais Maiúsculas em PT-BR.

## Instalação

Copie [`agents/human-copy-reviewer.md`](agents/human-copy-reviewer.md) (no repositório: `human-copy-reviewer/agents/human-copy-reviewer.md`) para uma destas pastas:

- `~/.claude/agents/` para usar em todos os projetos;
- `.claude/agents/` na raiz de um projeto para usar só nele.

Pela raiz do repositório clonado:

```
cp human-copy-reviewer/agents/human-copy-reviewer.md ~/.claude/agents/
```

Reinicie o Claude Code (ou abra uma sessão nova). O agente aparece em `/agents`.

## Como usar

Peça ao Claude Code com o nome do agente:

```
Use o human-copy-reviewer para revisar docs/landing.md
```

```
Use o human-copy-reviewer neste texto: "No mundo de hoje, ter um site não é luxo, é necessidade."
```

Por padrão ele só revisa e devolve a sugestão. Para ele alterar o arquivo, peça explicitamente:

```
Use o human-copy-reviewer para revisar docs/landing.md e aplique as correções no arquivo
```

## Exemplo

Antes:

> No mundo de hoje, cuidar da saúde não é luxo, é necessidade. A clínica nasceu para transformar a sua jornada de bem-estar, oferecendo um atendimento extremamente humano.
>
> Sem filas, sem espera, sem complicação. Porque a sua saúde merece o melhor.

Depois:

> Cuidar da saúde é necessidade. A clínica nasceu pensando no seu bem-estar. O atendimento é humano.
>
> Sem fila e sem espera.

## Testes

A pasta `evals/` tem 10 textos de teste (metade em PT-BR, metade em inglês, dois já limpos) e um script que confere a saída. Veja [`evals/README.md`](evals/README.md).

## Licença

MIT. Veja [`LICENSE`](LICENSE).

---

## English

A Claude Code subagent that reviews copy and removes the habits that make writing read as AI-generated. It works in Portuguese (PT-BR) and English, detects the language on its own, and keeps the author's voice, facts and vocabulary.

One file. No kit, package or setup. Part of the [Oficina](../README.md), the `luan-flipe/oficina` repository.

### What it does

- Reads text pasted in the conversation or a file path.
- Lists each tell it finds: the line and quote, the pattern, and a rewrite.
- Returns the full revised text.
- Changes only what is a tell or plainly worse. Clean text comes back unchanged.
- Never invents data, numbers, examples or promises. When a sentence is vague because a fact is missing, it marks `[NEED: ...]` (or `[FALTA: ...]` in Portuguese) for you to fill in.
- Zero em dashes in the output.

What it looks for: the em dash as a dramatic pause, "it's not X, it's Y" and "not just X but Y", negation lists ("no X, no Y, no Z"), sentences that keep going after the point with "-ing" clauses, self-answered questions ("The result?"), stock openers and buzzwords ("in today's fast-paced world", "unlock", "seamless", "robust", "elevate", "game-changer"), reflexive groups of three, a tidy wisdom-shaped closing line, uniform rhythm, intensifiers ("really", "very"), emoji bullets, and title case headings in PT-BR.

### Install

Copy [`agents/human-copy-reviewer.md`](agents/human-copy-reviewer.md) (in the repo: `human-copy-reviewer/agents/human-copy-reviewer.md`) to one of these folders:

- `~/.claude/agents/` to use it in every project;
- `.claude/agents/` at a project root to use it there only.

From the root of the cloned repo:

```
cp human-copy-reviewer/agents/human-copy-reviewer.md ~/.claude/agents/
```

Restart Claude Code (or open a new session). The agent shows up in `/agents`.

### Usage

Ask Claude Code by the agent's name:

```
Use the human-copy-reviewer to review docs/landing.md
```

By default it only reviews. To have it edit the file, ask for that explicitly:

```
Use the human-copy-reviewer on docs/landing.md and apply the edits to the file
```

### Example

Before:

> In today's fast-paced world, teams need a robust workspace that elevates the way they work. It's not just a tool. It's a game-changer.
>
> No setup. No training. No headaches. Because great work deserves great tools.

After:

> Teams need a workspace that fits the way they work [NEED: what it does for them].
>
> No setup and no training.

### Tests

`evals/` has 10 sample texts (half PT-BR, half English, two already clean) and a script that checks the output. See [`evals/README.md`](evals/README.md).

### License

MIT. See [`LICENSE`](LICENSE).
