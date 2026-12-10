#!/usr/bin/env bash
# Reinstala as skills de design/animação usadas no Fallspace no Claude Code.
# Uso:  bash claude-skills/install.sh
# Clona cada repositório na versão fixada em repos.tsv (em ~/.claude/skill-repos)
# e cria um atalho para cada skill listada em skills.tsv (em ~/.claude/skills).
set -euo pipefail
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
repos="${CLAUDE_SKILL_REPOS:-$HOME/.claude/skill-repos}"
skills="${CLAUDE_SKILLS_DIR:-$HOME/.claude/skills}"
mkdir -p "$repos" "$skills"

while IFS=$'\t' read -r dir url commit; do
  [ -n "$dir" ] || continue
  dest="$repos/$dir"
  if [ ! -d "$dest/.git" ]; then
    echo "clonando $url"
    git clone --quiet --filter=blob:none "$url" "$dest"
  fi
  git -C "$dest" fetch --quiet origin "$commit" 2>/dev/null || true
  git -C "$dest" checkout --quiet "$commit"
done < "$here/repos.tsv"

n=0
while IFS=$'\t' read -r name dir path; do
  [ -n "$name" ] || continue
  target="$repos/$dir/$path"
  if [ -f "$target/SKILL.md" ]; then
    ln -sfn "$target" "$skills/$name"
    n=$((n + 1))
  else
    echo "aviso: $name não encontrada em $dir/$path" >&2
  fi
done < "$here/skills.tsv"
echo "$n skills instaladas em $skills"
