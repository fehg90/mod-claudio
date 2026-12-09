# mod-claudio
Repository dove installare mods per Claude Code.

## versione-claudio

Mostra nella barra di stato, sotto il prompt, la versione di Claude Code in uso (es. `Claude Code 2.1.340`).
Aggiunge anche il comando `/versione`, che scrive la stessa informazione nella chat.

### Installazione

Al prompt di una sessione Claude Code nel terminale:

```
/plugin install versione-claudio --marketplace fehg90/mod-claudio
```

Da una shell:

```bash
claude plugin install versione-claudio --marketplace fehg90/mod-claudio
```

Rispondi `y` alla domanda "Add marketplace?" e scegli l'ambito `user` (il primo) con Invio:
la mod resta attiva in tutte le sessioni successive.

Nell'app desktop, dove `/plugin` non funziona: clicca **+** accanto al riquadro del prompt,
poi **Plugins** → **Add marketplace** con `fehg90/mod-claudio`, poi **Add plugin**.

## Licenza

MIT
