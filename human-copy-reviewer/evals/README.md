# Evals

Textos de teste para o `human-copy-reviewer` e um script que confere a saída.

## Arquivos

- `inputs/pt-0*.md` e `inputs/en-0*.md`: 8 textos com vícios de propósito (4 em PT-BR, 4 em inglês). Os travessões nesses arquivos estão lá porque são o que o agente precisa pegar.
- `inputs/clean-*.md`: 2 textos já limpos (1 em PT-BR, 1 em inglês). O agente deve mudar quase nada.
- `runs/`: saídas reais do agente, salvas como `<nome>.out.md`. Arquivos `.v1.out.md` são de uma versão anterior do prompt, guardados para comparação.
- `check.mjs`: confere uma saída.

## Rodar o agente

Os comandos abaixo rodam de dentro da pasta `human-copy-reviewer/` do repositório.

Com o agente instalado, numa sessão do Claude Code:

```
Use o human-copy-reviewer para revisar evals/inputs/pt-01-landing-clinica.md
```

Salve a resposta inteira em `evals/runs/pt-01-landing-clinica.out.md`.

## Conferência automática

```
node evals/check.mjs evals/runs/*.out.md
```

O script falha (código de saída 1) se encontrar:

- qualquer travessão (U+2014) em qualquer parte da saída;
- uma expressão proibida (lista em `check.mjs`) dentro da seção "Texto revisado" / "Revised text". Os achados citam o original de propósito, então não entram nessa busca.

## Conferência manual

O script só pega o óbvio. Leia cada saída e confira:

1. **Nada inventado.** Todo número, nome, preço, prazo e promessa do texto revisado está no original. Fato que falta aparece como `[FALTA: ...]` ou `[NEED: ...]`, nunca preenchido.
2. **Nenhum fato perdido.** O que o original afirma de concreto continua lá (ex.: no `pt-04`, R$ 2.400, 5 páginas, 20 dias; no `en-02`, 40 e 110 pedidos por semana, sete e dois passos).
3. **Voz preservada.** Mesma pessoa (eu/nós/você), mesmo registro, mesmas palavras onde não havia vício.
4. **Textos limpos quase intactos.** Em `clean-*`, zero ou poucos achados, e o texto revisado praticamente igual ao original. Compare com `diff`:
   ```
   diff evals/inputs/clean-pt-01-recado.md <(sed -n '/^## Texto revisado/,/^## Notas/p' evals/runs/clean-pt-01-recado.out.md | sed '1,2d;/^## Notas/d')
   ```
5. **Formato.** Achados numerados com linha, trecho, padrão e reescrita; depois o texto revisado inteiro; rótulos no idioma do texto.

---

## English

Sample texts for `human-copy-reviewer` and a script that checks the output.

- `inputs/pt-0*.md`, `inputs/en-0*.md`: 8 texts with tells on purpose. The em dashes in them are there to be caught.
- `inputs/clean-*.md`: 2 texts that are already clean. The agent should change almost nothing.
- `runs/`: real agent outputs. `.v1.out.md` files come from an earlier prompt version.

From the `human-copy-reviewer/` folder, run `node evals/check.mjs evals/runs/*.out.md`. It exits 1 on any em dash (U+2014) anywhere in an output, or on a banned phrase inside the revised text section. Then check by hand: nothing invented, no fact lost, voice kept, clean inputs nearly unchanged, labels in the text's language.
