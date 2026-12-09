import type { EngineInterface, Register } from 'claude-code'

// Legge la versione di Claude Code in uso
async function testo($: EngineInterface): Promise<string> {
  const { version } = await $.session.version()
  return `Claude Code ${version}`
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    $.ui.status(await testo($))
    await $.command.register({ name: 'versione', description: 'Mostra la versione di Claude Code in uso' })
    return next(e)
  })

  on('command.run', { command: 'versione' }, async $ => {
    const t = await testo($)
    $.ui.status(t)
    return { text: t }
  })
}
