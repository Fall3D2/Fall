# Skills do Claude usadas no Fallspace

295 skills de design, animação, gráficos e interface, vindas de 18 repositórios públicos
(Scrolltide, Emil Kowalski, Impeccable, Taste, Hallmark, UI/UX Pro Max, Open Design, Stitch e outros).

Os arquivos das skills não ficam aqui (são ~1,2 GB e pertencem aos autores). Ficam:
- `repos.tsv`: cada repositório, com a versão exata (commit) usada;
- `skills.tsv`: cada skill e a pasta dela dentro do repositório;
- `install.sh`: baixa tudo e instala no Claude Code.

## Instalar
```bash
bash claude-skills/install.sh
```
Precisa de `git`. Instala em `~/.claude/skills` (dá para mudar com `CLAUDE_SKILLS_DIR`).
Rodar de novo é seguro: repositórios já baixados são reaproveitados.
