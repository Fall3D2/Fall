(
  (window.OLIMPO_INCIDENCIA = {
    Biologia: {
      5: [2, 6],
      6: [3, 6],
      9: [2, 7],
      10: [2, 6],
      13: [5, 6],
      14: [6, 4],
      18: [2, 6],
      19: [3, 5],
      21: [5, 3, 10],
      24: [2, 7],
      26: [3, 6],
      30: [5, 4],
      32: [4, 4],
      41: [2, 7],
      42: [2, 7],
      44: [4, 4],
      45: [4, 6],
      48: [2, 7],
      50: [4, 4],
      51: [4, 3, 10],
      54: [3, 6],
      56: [4, 4],
      59: [5, 4],
      63: [4, 4],
      66: [2, 7],
      68: [2, 6],
    },
    Química: {
      1: [4, 13],
      2: [4, 13],
      6: [6, 12],
      9: [9, 11, 10],
      13: [7, 12],
      14: [6, 12],
      16: [4, 13],
      18: [8, 14],
      24: [9, 12],
      29: [10, 11, 10],
      32: [3, 14],
      34: [8, 11, 10],
      35: [2, 14],
      40: [2, 14],
      42: [6, 12],
      45: [5, 14],
      48: [8, 12],
      50: [2, 14],
      52: [10, 11, 10],
      57: [8, 12],
      59: [8, 12],
      61: [9, 11, 10],
      62: [5, 12],
      63: [5, 14],
      65: [4, 13],
    },
  }),
  (window.OLIMPO_INCIDENCIA_EQ = {
    Matemática: {
      30: [],
      31: [],
      62: [[49, 30]],
      63: [
        [47, 31],
        [54, 31],
      ],
      67: [],
      68: [],
    },
    Física: { 32: [], 33: [], 35: [], 36: [], 48: [[53, 46]], 63: [], 64: [] },
  }),
  (function (G) {
    "use strict";
    const c = [
        "Biologia",
        "Química",
        "Matemática",
        "Física",
        "História",
        "Geografia",
      ],
      A = ["Básico", "Intermediário", "Avançado"],
      de = [
        ["bio", "Biologia"],
        ["quim", "Química"],
      ],
      Ae = [
        "Linguagens",
        "Geografia",
        "História",
        "Matemática",
        "Linguagens",
        "Geografia",
        "História",
        "Física",
      ],
      C = [
        [
          ["Biologia", 90],
          ["Química", 75],
          ["Matemática", 120],
          ["História", 75],
        ],
        [
          ["Biologia", 75],
          ["Química", 75],
          ["Física", 135],
          ["Geografia", 75],
        ],
        [
          ["Biologia", 75],
          ["Química", 90],
          ["Matemática", 120],
          ["Física", 75],
        ],
        [
          ["Biologia", 75],
          ["Química", 90],
          ["Física", 120],
          ["História", 75],
        ],
        [
          ["Biologia", 75],
          ["Química", 60],
          ["Matemática", 150],
          ["Geografia", 75],
        ],
      ],
      D = [
        [
          [
            "Linguagens",
            75,
            "Interpretação de Português e recursos expressivos",
          ],
        ],
        [
          ["Inglês", 45, "Compreensão textual e vocabulário em contexto"],
          ["Literatura", 30, "Aula de análise literária"],
        ],
        [["Linguagens", 75, "Questões antigas sobre coesão e sentido"]],
        [
          ["Linguagens", 45, "Questões de Português e leitura crítica"],
          ["Literatura", 30, "Questões de Literatura de EQs anteriores"],
        ],
        [
          ["Linguagens", 45, "Refazer erros de interpretação do EQ"],
          ["Inglês", 30, "Treino de leitura com questões de Inglês"],
        ],
      ],
      re = [
        ["Biologia", 75, "Explicar mecanismos e relações de causa e efeito"],
        ["Química", 75, "Refazer cálculos e conferir as unidades"],
        ["Biologia", 75, "Treinar respostas com gráficos e experimentos"],
        [
          "Química",
          75,
          "Praticar questões de aplicação e justificar os passos",
        ],
        ["Biologia", 75, "Corrigir questões discursivas da semana"],
      ],
      Y = 864e5,
      F = 15,
      b = (l) => Math.round(l / F) * F,
      x = (l) => Date.parse(l + "T00:00:00Z"),
      Q = (l) => new Date(l).toISOString().slice(0, 10),
      w = (l, u) => Q(x(l) + u * Y),
      k = (l) => new Date(x(l)).getUTCDay(),
      Z = (l) => w(l, -((k(l) + 6) % 7)),
      N = (l, u) => Math.round((x(l) - x(u)) / Y),
      he = (l) => (k(l) + 6) % 7,
      De = (l, u) => Math.floor(N(Z(l), Z(u)) / 7) + 1,
      Se = new Intl.DateTimeFormat("pt-BR", {
        day: "2-digit",
        month: "short",
        timeZone: "UTC",
      }),
      Le = new Intl.DateTimeFormat("pt-BR", { month: "long", timeZone: "UTC" }),
      $e = (l) => Se.format(new Date(x(l))).replace(".", ""),
      Oe = (l) => Le.format(new Date(x(l.length === 7 ? l + "-01" : l))),
      Fe = (l) =>
        String(Math.floor(l / 60)).padStart(2, "0") +
        ":" +
        String(l % 60).padStart(2, "0"),
      V = (l) =>
        l == null
          ? "flexível"
          : l < 60
            ? l + " min"
            : Math.floor(l / 60) +
              "h" +
              (l % 60 ? String(l % 60).padStart(2, "0") : "");
    function xe(l) {
      return {
        version: 1,
        settings: {
          start: "2027-01-04",
          eq1: "2027-06-06",
          eq2: "2027-09-05",
          ed: "2027-11-28",
          result: "pending",
          hours: 8,
          holidayHours: 4,
          ankiWeekday: 45,
          ankiWeekend: 30,
          startHour: 8,
          resumeHour: 14,
          theme: "estoa",
          includeReserve: !1,
          holidayUse: !0,
          animations: !0,
          bookEq1: "",
          bookEq2: "",
          bookEd: "",
        },
        progress: {},
        checks: {},
        weekChecks: {},
        scores: {},
        notes: {},
        moduleManual: {},
        included: {},
        notBefore: {},
        holidays: Object.fromEntries(l.holidays.map((u) => [u.date, u.name])),
        custom: [],
        ui: {
          week: 1,
          selected: null,
          view: "dashboard",
          hideDone: !1,
          subject: "Biologia",
          moduleSearch: "",
        },
      };
    }
    function ne(l, u) {
      return l <= u.eq1 ? "EQ1" : u.result !== "A" && l <= u.eq2 ? "EQ2" : "ED";
    }
    function we(l) {
      return (
        typeof l == "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(l) &&
        Number.isFinite(x(l)) &&
        Q(x(l)) === l
      );
    }
    function ti(l) {
      return (
        [l.start, l.eq1, l.eq2, l.ed].every(we) &&
        l.start < l.eq1 &&
        l.eq1 < l.eq2 &&
        l.eq2 < l.ed &&
        N(l.ed, l.start) <= 730 &&
        Number.isFinite(l.hours) &&
        l.hours >= 4 &&
        l.hours <= 12 &&
        Number.isFinite(l.holidayHours) &&
        l.holidayHours >= 1 &&
        l.holidayHours <= l.hours &&
        Number.isFinite(l.ankiWeekday) &&
        l.ankiWeekday >= 0 &&
        l.ankiWeekday <= 90 &&
        Number.isFinite(l.ankiWeekend) &&
        l.ankiWeekend >= 0 &&
        l.ankiWeekend <= 90 &&
        Number.isInteger(l.startHour) &&
        l.startHour >= 5 &&
        l.startHour <= 11 &&
        Number.isInteger(l.resumeHour) &&
        l.resumeHour >= l.startHour + 5 &&
        l.resumeHour <= 18 &&
        ["pending", "A", "notA"].includes(l.result) &&
        ["estoa", "hades"].includes(l.theme)
      );
    }
    function Ge(l) {
      const u = l.ankiWeekday;
      return {
        ...l,
        hours: b(l.hours * 60) / 60,
        holidayHours: b(l.holidayHours * 60) / 60,
        ankiWeekday: u > 0 ? Math.max(F, b(u)) : 0,
      };
    }
    function Ee(l, u) {
      const g = u.reduce((U, I) => U + I, 0),
        h = l / F;
      if (h < u.length) return u.map((U, I) => (I < h ? F : 0));
      let j = 0,
        R = 0;
      return u.map((U, I) => {
        R += U;
        const ee = Math.round((R * h) / g),
          fe = u.length - I - 1,
          ue = Math.min(h - fe, Math.max(j + 1, ee)),
          ae = (ue - j) * F;
        return ((j = ue), ae);
      });
    }
    function T(l) {
      const u = l
          .filter(
            (h) =>
              Array.isArray(h) &&
              h.length === 2 &&
              Number.isFinite(h[0]) &&
              Number.isFinite(h[1]) &&
              h[1] > h[0],
          )
          .map((h) => [Math.max(0, h[0]), h[1]])
          .sort((h, j) => h[0] - j[0]),
        g = [];
      for (const h of u) {
        const j = g.at(-1);
        j && h[0] <= j[1] ? (j[1] = Math.max(j[1], h[1])) : g.push(h.slice());
      }
      return g;
    }
    const ie = (l, u, g) =>
      l?.length
        ? T(l).reduce(
            (h, [j, R]) => h + Math.max(0, Math.min(R, g) - Math.max(j, u)),
            0,
          )
        : 0;
    function oe(l, u, g, h, j) {
      const R = T(l.progress[u] || []);
      ((l.progress[u] = j
        ? T([...R, [g, h]])
        : R.flatMap(([U, I]) => {
            if (I <= g || U >= h) return [[U, I]];
            const ee = [];
            return (U < g && ee.push([U, g]), I > h && ee.push([h, I]), ee);
          })),
        l.progress[u].length || delete l.progress[u]);
    }
    function B(l, u) {
      return l.kind === "course"
        ? ie(u.progress[l.taskId], l.offset, l.offset + l.minutes) >= l.minutes
        : !!u.checks[l.id];
    }
    function se(l, u) {
      return l.kind === "course"
        ? ie(u.progress[l.taskId], l.offset, l.offset + l.minutes)
        : (B(l, u) && l.minutes) || 0;
    }
    function s(l) {
      const u = [l.eq1, l.ed, ...(l.result === "A" ? [] : [l.eq2])],
        g = {},
        h = [];
      for (let j = l.start; j <= l.ed; j = w(j, 1)) {
        const R = j.slice(0, 7);
        (h.includes(R) || h.push(R),
          k(j) === 6 &&
            w(j, 1) <= l.ed &&
            w(j, 1).slice(0, 7) === R &&
            !u.some((U) => Z(U) === Z(j)) &&
            (g[R] = j));
      }
      return h.map((j) => ({
        month: j,
        saturday: g[j] || null,
        sunday: g[j] ? w(g[j], 1) : null,
        id: "spin-" + j,
      }));
    }
    function L(l) {
      const u = new Set(
          [l.eq1, l.ed, ...(l.result === "A" ? [] : [l.eq2])].map(Z),
        ),
        g = Z(l.start),
        h = De(l.ed, l.start),
        j = [];
      for (let R = 4; R <= h; R += 4) {
        const U = w(g, (R - 1) * 7 + 5);
        let I = U;
        for (; I >= w(U, -21) && (u.has(Z(I)) || w(I, 1) > l.ed);) I = w(I, -7);
        if (I < l.start || I < w(U, -21)) continue;
        const ee = R / 4;
        j.push({
          cycle: ee,
          id: "spin-c" + ee,
          saturday: I,
          sunday: w(I, 1),
          plannedWeek: R,
          adjusted: I !== U,
        });
      }
      return j;
    }
    const ve = ["Básico", "Intermediário", "Avançado"],
      ni = [1, 2].map((l) => ({
        version: l,
        levels: ve.map((u, g) => ({
          key: (l === 1 ? "" : "v2-") + "n" + (g + 1),
          name: u,
          number: g + 1,
        })),
      })),
      le = [
        [
          "correct",
          "Corrigir o Spintest",
          "Confira as respostas das duas versões e identifique a causa dos erros.",
        ],
        [
          "ankierrors",
          "Registrar erros no Anki",
          "Crie ou revise cartões dos pontos que precisam de reforço.",
        ],
      ],
      Ue = ni
        .flatMap(({ version: l, levels: u }) =>
          u.map(({ key: g, name: h, number: j }) => [
            g,
            `Versão ${l} · Nível ${j} · ${h}`,
            "Resolver as questões na Discursivas.",
          ]),
        )
        .concat(le);
    function mi(l, u) {
      if (!ti(u.settings)) throw Error("Configurações inválidas");
      const g = Ge(u.settings),
        h = l.catalog,
        j = Object.fromEntries(h.map((E) => [E.id, E])),
        R = {};
      for (const E of h) (R[E.unit] ??= []).push(E);
      const U = {};
      for (const E of c) {
        const M = Object.values(R).filter(($) => $[0].subject === E);
        (M.sort(($, W) => {
          const J = $[0],
            O = W[0];
          return (
            (u.included[J.unit] ? -1 : J.tier) -
              (u.included[O.unit] ? -1 : O.tier) ||
            J.rank - O.rank ||
            Math.min(...$.map((y) => Number(y.id.slice(1)))) -
              Math.min(...W.map((y) => Number(y.id.slice(1))))
          );
        }),
          (U[E] = M.flatMap(($) =>
            $.sort(
              (W, J) =>
                (W.type !== "Aula") - (J.type !== "Aula") ||
                W.id.localeCompare(J.id),
            ),
          )));
      }
      const I = {},
        ee = {},
        fe = [],
        ue = [],
        ae = L(g),
        He = {};
      ae.forEach((E) => {
        de.forEach(([M, $], W) => {
          He[W === 0 ? E.saturday : E.sunday] = {
            cycle: E.cycle,
            cycleId: E.id,
            subject: $,
            id: E.id + "-" + M,
          };
        });
      });
      const _e = {
        [g.eq1]: "1º Exame de Qualificação",
        [g.ed]: "Exame Discursivo",
      };
      g.result !== "A" && (_e[g.eq2] = "2º Exame de Qualificação");
      const Ce = Z(g.start),
        Te = w(Z(g.ed), 6),
        qe = { EQ1: w(g.eq1, -13), EQ2: w(g.eq2, -13), ED: w(g.ed, -13) },
        Ie = new Set(Object.keys(_e).map(Z));
      let pe,
        z = 0,
        ki = 0;
      const me = (E, M, $, W, J, O = "routine") => ({
          id: E,
          kind: O,
          subject: M,
          title: $,
          minutes: W,
          detail: J,
        }),
        Fi = new Map();
      function xi(E, M, $) {
        let W = $,
          J = [];
        const O = U[E];
        let y = Fi.get(E) || 0;
        for (; y < O.length && (I[O[y].id] || 0) >= O[y].minutes;) y++;
        Fi.set(E, y);
        for (let je = y; je < O.length && W; je++) {
          const S = O[je];
          if (
            (M.phase === "EQ1" && S.tier > 0 && !u.included[S.unit]) ||
            (M.phase === "EQ2" &&
              S.tier > 1 &&
              !u.included[S.unit] &&
              !g.includeReserve) ||
            (M.phase === "ED" &&
              !["Biologia", "Química"].includes(S.subject)) ||
            (u.notBefore[S.unit] && M.date < u.notBefore[S.unit])
          )
            continue;
          let _ = I[S.id] || 0,
            te = Math.min(W, S.minutes - _);
          if (te <= 0) continue;
          const ke = {
            id: S.id + "@" + _,
            kind: "course",
            taskId: S.id,
            unit: S.unit,
            subject: E,
            title: S.title,
            detail: S.module,
            type: S.type,
            offset: _,
            minutes: te,
            total: S.minutes,
          };
          ((I[S.id] = _ + te),
            (W -= te),
            J.push(ke),
            (ee[S.id] ??= []).push({ date: M.date, offset: _, minutes: te }));
        }
        return { out: J, left: W };
      }
      function ge(E, M, $, W, J) {
        const O = E.cursor || 0,
          y = O + ($ || 0),
          je = 240,
          S = (ke) =>
            Fe(ke < je ? g.startHour * 60 + ke : g.resumeHour * 60 + ke - je),
          _ = (ke) =>
            Fe(ke <= je ? g.startHour * 60 + ke : g.resumeHour * 60 + ke - je),
          te = $
            ? O < je && y > je
              ? `${S(O)}–${_(je)} / ${Fe(g.resumeHour * 60)}–${_(y)}`
              : `${S(O)}–${_(y)}`
            : "Horário livre";
        (E.blocks.push({
          id: E.date + "-b" + E.blocks.length,
          subject: M,
          minutes: $,
          label: J,
          interval: te,
          start: O,
          end: y,
          tasks: W,
        }),
          $ && (E.cursor = y));
      }
      function li(E, M, $, W, J, O = "routine") {
        ge(E, M, null, [me(J, M, $, null, W, O)], "Prática");
      }
      const Be = {
          Biologia: "Questões e revisão ativa de Biologia",
          Química: "Exercícios e revisão ativa de Química",
          Matemática: "Exercícios graduais e correção de erros",
          Física: "Fundamentos, problemas graduais e correção",
          História: "Revisão temática por questões comentadas",
          Geografia: "Revisão dirigida e questões de mapas/gráficos",
        },
        ze = Object.fromEntries(
          c.map((E) => [
            E,
            l.modules.filter((M) => M.subject === E && M.found > 0),
          ]),
        ),
        bi = new Map();
      function P(E, M) {
        const $ = ze[M] || [];
        if (!$.length) return "";
        const W = E.week,
          J = he(E.date) < 2 ? 0 : 1;
        if (E.phase === "ED") {
          const y = De(w(g.result === "A" ? g.eq1 : g.eq2, 1), g.start);
          return $[(Math.max(0, W - y) * 2 + J) % $.length].name.replace(
            /^\d+\. /,
            "",
          );
        }
        const O = bi.get(M);
        return !E.revision && O && N(E.date, O.date) <= 14
          ? O.module.replace(/^\d+\. /, "")
          : $[(W * 2 + J) % $.length].name.replace(/^\d+\. /, "");
      }
      function Qi(E, M, $) {
        const W = P(E, M),
          J =
            E.phase === "ED"
              ? [
                  "Revisão dirigida",
                  "Questões discursivas",
                  "Revisão dirigida",
                  "Questões discursivas",
                  "Corrigir e consolidar",
                ][Math.min(he(E.date), 4)]
              : E.revision
                ? "Revisão final e questões"
                : Be[M],
          O = W ? `${J} · ${W}` : J;
        return me(
          E.date + "-review-" + M,
          M,
          O,
          $,
          E.revision
            ? "Refazer erros e questões anteriores; sem novas aulas."
            : E.phase === "ED"
              ? "Treine respostas pelo padrão da UERJ e registre erros."
              : "Síntese, correção e prática no bloco disponível.",
        );
      }
      function Si(E, M) {
        const $ = E.date + "-sim-" + (M === "Biologia" ? "bio" : "quim"),
          W =
            E.phase === "ED"
              ? "Responda no formato discursivo e justifique o raciocínio."
              : "Use os temas da semana e priorize o formato objetivo quando houver questões do EQ.",
          J = A.map((O, y) =>
            me(
              $ + "-n" + (y + 1),
              M,
              "Simulado N" + (y + 1) + " · " + O,
              null,
              y === 0
                ? "Comece por este nível e corrija o bloco feito. " + W
                : W,
              "sim",
            ),
          );
        (J.push(
          me(
            $ + "-correct",
            M,
            "Corrigir o que foi feito",
            null,
            "Classifique os erros e escolha o que refazer no próximo treino do banco de questões.",
            "sim",
          ),
        ),
          ge(E, M, null, J, "Simulado semanal"));
      }
      const oi = (E) =>
        String(
          (E.phase === "ED"
            ? g.bookEd
            : E.phase === "EQ2"
              ? g.bookEq2
              : g.bookEq1) || "",
        );
      function Xe(E) {
        const M = g.bookEd.trim();
        ge(
          E,
          "Redação",
          null,
          [
            me(
              E.date + "-essay-write",
              "Redação",
              "Escrever uma redação",
              null,
              M
                ? `Use uma proposta de treino relacionada a ${M}. Se o dia apertar, esboce tese e dois argumentos.`
                : "Escolha uma proposta anterior da UERJ. Se o dia apertar, esboce tese e dois argumentos.",
              "essay",
            ),
            me(
              E.date + "-essay-review",
              "Redação",
              "Revisar a redação",
              null,
              "Confira se respondeu ao tema e conectou os argumentos. Reescreva o trecho mais fraco.",
              "essay",
            ),
          ],
          "Treino de fim de semana",
        );
      }
      for (let E = x(Ce), M = x(Te), $ = 0; E <= M; E += Y, $++) {
        const W = Q(E),
          J = Math.floor($ / 7) + 1,
          O = ne(W, g),
          y = {
            date: W,
            week: J,
            phase: O,
            revision: W >= qe[O],
            outside: W < g.start || W > g.ed,
            holiday: (g.holidayUse && u.holidays[W]) || null,
            weekend: $ % 7 > 4,
            exam: _e[W] || null,
            spin: He[W] || null,
            blocks: [],
            cursor: 0,
          };
        if (y.outside) {
          ue.push(y);
          continue;
        }
        if (y.exam)
          (li(
            y,
            "Prova",
            y.exam,
            "Data provisória; confirme no portal oficial.",
            W + "-exam",
            "exam",
          ),
            ge(
              y,
              "Anki",
              null,
              [
                me(
                  W + "-anki",
                  "Anki",
                  "Revisão espaçada",
                  y.weekend ? g.ankiWeekend : g.ankiWeekday,
                  "Última atividade do dia",
                ),
              ],
              "Anki",
            ));
        else if (y.weekend) {
          if (y.spin) {
            const S = y.spin;
            ge(
              y,
              S.subject,
              null,
              Ue.map(([_, te, ke]) =>
                me(S.id + "-" + _, S.subject, te, null, ke, "spin"),
              ),
              "Spintest",
            );
          } else if (Ie.has(ue[(J - 1) * 7]?.date || W))
            li(
              y,
              "Descanso",
              "Organização e revisão leve",
              "Prepare material e evite carga excessiva no fim de semana da prova.",
              W + "-light",
            );
          else {
            const S = k(W) === 6;
            if ((Si(y, S ? "Biologia" : "Química"), S)) {
              const _ =
                  y.phase === "ED"
                    ? ["Biologia", "Química"][ki++ % 2]
                    : Ae[z++ % Ae.length],
                te = P(y, _),
                Ye = ["Matemática", "Física"].includes(_)
                  ? `${te}. Escolha até 3 questões da aula da semana, com exemplos e sem cronômetro.`
                  : y.phase === "ED"
                    ? `${te}. Refaça 1 ou 2 questões discursivas de assuntos em que errou.`
                    : _ === "Linguagens"
                      ? "Faça 4 a 6 itens de Português e da língua estrangeira. Justifique os distratores."
                      : `${te}. Faça 4 a 6 questões do EQ e corrija com o material oficial.`,
                ai = me(
                  W + "-rodizio",
                  "Banco de questões",
                  _ + " · lista opcional",
                  null,
                  Ye,
                  "bank",
                );
              ((ai.optional = !0),
                ge(y, "Banco de questões", null, [ai], "Rodízio opcional"));
            } else Xe(y);
          }
          ge(
            y,
            "Anki",
            null,
            [
              me(
                W + "-anki",
                "Anki",
                "Anki no final do dia",
                g.ankiWeekend,
                g.ankiWeekend + " min de referência, sem horário fixo",
              ),
            ],
            "Revisão espaçada",
          );
        } else {
          const S = (y.holiday ? g.holidayHours : g.hours) * 60;
          y.capacity = S;
          const _ =
              y.phase === "ED"
                ? [
                    ["Biologia", 210],
                    ["Química", 150],
                  ]
                : C[he(W)],
            te = he(W),
            ke = b(S / 4),
            Ye = Math.min(g.ankiWeekday, ke),
            ai = ke - Ye,
            ci = [0, 2].includes(te) && S >= 120 ? F : 0,
            Ti = S - ai - Ye - ci,
            qi = Ee(
              Ti,
              _.map((ye) => ye[1]),
            );
          _.forEach(([ye], ji) => {
            const ii = qi[ji];
            if (!ii) return;
            const We = y.revision ? 0 : ii,
              { out: Re, left: Qe } = xi(ye, y, We),
              Ve = ii - We + Qe;
            (Ve > 0 && Re.push(Qi(y, ye, Ve)),
              ge(
                y,
                ye,
                ii,
                Re,
                y.revision
                  ? "Revisão final"
                  : Re.some((Di) => Di.kind === "course")
                    ? "Aulas e listas"
                    : "Prática ativa",
              ));
          });
          const ei = y.phase === "ED" ? [re[te]] : D[te],
            vi = Ee(
              ai,
              ei.map((ye) => ye[1]),
            );
          if (
            (ei.forEach(([ye, ji, ii], We) => {
              const Re = ye === "Literatura" && oi(y).trim(),
                Qe = Re ? "Leitura e análise · " + Re : ii,
                Ve =
                  ye === "Literatura" && !Re
                    ? te === 1
                      ? "Revise narrador, ponto de vista e construção do sentido com uma aula de análise literária."
                      : "Use trechos e questões de obras que já apareceram no EQ. Corrija com os comentários da UERJ."
                    : y.phase === "ED"
                      ? "Use questões discursivas já trabalhadas e compare a resposta com o padrão da banca."
                      : "Atividade fora da Discursivas",
                Di =
                  y.phase === "ED"
                    ? W + "-discursive-practice"
                    : W +
                      "-external-" +
                      We +
                      ((ye === "Literatura" && !Re) ||
                      te === 2 ||
                      (te === 4 && We === 0)
                        ? "-pratica"
                        : "");
              vi[We] &&
                ge(y, ye, vi[We], [me(Di, ye, Qe, vi[We], Ve)], "Complementar");
            }),
            ci)
          ) {
            const ye = te === 0 ? "Biologia" : "Química";
            ge(
              y,
              "Banco de questões",
              ci,
              [
                me(
                  W + "-banco",
                  "Banco de questões",
                  ye + " · reforçar conteúdo",
                  ci,
                  "Selecione 2 a 4 objetivas ou 1 discursiva do conteúdo atual. Alterne com questões que errou no simulado e corrija pelo padrão.",
                  "bank",
                ),
              ],
              "Discursivas",
            );
          }
          Ye &&
            ge(
              y,
              "Anki",
              Ye,
              [
                me(
                  W + "-anki",
                  "Anki",
                  "Revisão espaçada",
                  Ye,
                  "Última atividade do dia",
                ),
              ],
              "Anki",
            );
        }
        const je = (u.custom || []).filter((S) => S.date === W);
        (je.length &&
          y.blocks.splice(Math.max(0, y.blocks.length - 1), 0, {
            id: W + "-custom",
            subject: "Extra",
            minutes: null,
            label: "Atividades extras",
            interval: "Flexível",
            tasks: je.map((S) =>
              me(
                S.id,
                S.subject,
                S.title,
                S.minutes || null,
                S.detail || "Tarefa personalizada",
                "custom",
              ),
            ),
          }),
          (y.tasks = y.blocks.flatMap((S) => S.tasks)));
        for (const S of y.blocks)
          for (const _ of S.tasks)
            _.kind === "course" &&
              bi.set(S.subject, { date: W, module: j[_.taskId].module });
        ((y.planned = y.tasks.reduce((S, _) => S + (_.minutes || 0), 0)),
          ue.push(y),
          (pe = y));
      }
      const Ei = De(g.ed, g.start),
        wi = Object.fromEntries(ue.map((E) => [E.date, E]));
      for (let E = 1; E <= Ei; E++) {
        const M = ue.slice((E - 1) * 7, E * 7);
        fe.push({
          number: E,
          start: M[0].date,
          end: M.at(-1).date,
          days: M,
          phase: M.find(($) => !$.outside)?.phase || "ED",
          capacity: M.reduce(($, W) => $ + (W.capacity || 0), 0),
          tasks: M.flatMap(($) => $.tasks || []),
          spintest: M.some(($) => !!$.spin),
          holiday: M.filter(($) => $.holiday).map(($) => $.holiday),
        });
      }
      const Hi = Object.values(I).reduce((E, M) => E + M, 0),
        Ki = h.filter((E) => E.tier === 0 && (I[E.id] || 0) < E.minutes);
      return {
        days: ue,
        weeks: fe,
        byDate: wi,
        assignments: ee,
        allocated: I,
        spin: ae,
        byId: j,
        units: R,
        overflow: Ki,
        plannedMinutes: Hi,
        lastDay: pe,
        totalWeeks: Ei,
      };
    }
    function Ze(l, u) {
      const g = l.tasks || [],
        h = g.filter((j) => B(j, u)).length;
      return {
        done: h,
        total: g.length,
        percent: g.length ? Math.round((h / g.length) * 100) : 0,
        minutes: g.reduce((j, R) => j + se(R, u), 0),
      };
    }
    function gi(l, u, g) {
      const h = De(g, u.settings.start),
        j = Z(u.settings.start),
        R = (ae) => w(j, (ae - 1) * 7),
        U = new Set(),
        I = [],
        ee = new Map(),
        fe = new Map(),
        ue = Object.keys(u.carryDone || {}).length > 0;
      for (const ae of l.weeks) {
        const He = ae.number < h || u.weekChecks[ae.start] === !0;
        if (!He && !ue && ae.start >= g) continue;
        let _e = Math.max(ae.number + 1, h);
        for (; u.weekChecks[R(_e)] === !0;) _e++;
        for (const Ce of ae.days)
          if (!(Ce.outside || (!He && !ue && Ce.date >= g)))
            for (const Te of Ce.blocks)
              for (const qe of Te.tasks) {
                if (qe.kind === "exam") continue;
                const Ie = B(qe, u),
                  pe = u.carryDone?.[qe.id],
                  z =
                    Ie && we(pe) && pe > ae.start
                      ? De(pe, j)
                      : !Ie && He
                        ? _e
                        : !Ie && Ce.date < g
                          ? ae.number
                          : null;
                if (z == null) continue;
                const ki = {
                  task: qe,
                  blockId: Te.id,
                  subject: Te.subject,
                  date: Ce.date,
                  sourceWeek: ae.number,
                  week: z,
                  start: R(z),
                  done: Ie,
                };
                (Ie || I.push(ki),
                  z > ae.number &&
                    (U.add(qe.id),
                    ee.set(qe.id, ki),
                    fe.has(z) || fe.set(z, []),
                    fe.get(z).push(ki)));
              }
      }
      return { pending: I, moved: U, byTask: ee, byWeek: fe };
    }
    const si = new WeakMap();
    function Je(l, u) {
      let g = si.get(l.catalog);
      if (!g) {
        g = new Map();
        for (const h of l.catalog) {
          g.has(h.subject) || g.set(h.subject, new Map());
          const j = g.get(h.subject);
          (j.has(h.module) || j.set(h.module, []), j.get(h.module).push(h));
        }
        si.set(l.catalog, g);
      }
      return g.get(u.subject)?.get(u.name) || [];
    }
    function di(l, u, g) {
      const h = Je(l, g);
      let j = 0,
        R = !1;
      for (const ee of h) {
        const fe = ie(u.progress[ee.id], 0, ee.minutes);
        (fe >= ee.minutes && j++, fe > 0 && (R = !0));
      }
      R = R || j > 0;
      const U = g.expected > g.found,
        I = j === h.length && ((!U && h.length > 0) || !!u.moduleManual[g.id]);
      return {
        rows: h,
        done: j,
        total: h.length,
        started: R,
        missing: U,
        complete: I,
        percent: h.length ? Math.round((j / h.length) * 100) : I ? 100 : 0,
      };
    }
    function $i(l, u, g, h) {
      (Je(l, g).forEach((j) => oe(u, j.id, 0, j.minutes, h)),
        h ? (u.moduleManual[g.id] = !0) : delete u.moduleManual[g.id]);
    }
    G.OlimpoPlanner = {
      defaults: xe,
      validSettings: ti,
      normalizeStudyTiming: Ge,
      isValidDate: we,
      iso: Q,
      addDays: w,
      dow: k,
      weekday: he,
      monday: Z,
      diff: N,
      weekNumber: De,
      strDate: $e,
      monthName: Oe,
      time: Fe,
      duration: V,
      phaseFor: ne,
      spinSchedule: L,
      legacySpinSchedule: s,
      spinStages: Ue,
      spinSubjects: de,
      spinVersions: ni,
      spinReview: le,
      makePlan: mi,
      overdueTasks: gi,
      mergeRanges: T,
      covered: ie,
      setRange: oe,
      isDone: B,
      taskCompletedMinutes: se,
      dayStatus: Ze,
      moduleLessons: Je,
      moduleStatus: di,
      setModule: $i,
      SUBS: c,
    };
  })(globalThis),
  (function (G) {
    "use strict";
    const c = {
        estoa: {
          name: "Geleira",
          description: "Claro · gelo, névoa e colinas em teal",
          light: !0,
        },
        hades: {
          name: "Aurora",
          description: "Escuro · noite teal com aurora em movimento",
          light: !1,
        },
      },
      A = (b) =>
        String(b ?? "")
          .replace(/\\/g, "\\\\")
          .replace(/\r?\n/g, "\\n")
          .replace(/[,;]/g, "\\$&"),
      de = (b) => b.toISOString().replace(/[-:]|\.\d{3}/g, "");
    function Ae(b) {
      const x = new TextEncoder();
      let Q = "",
        w = 0;
      for (const k of b) {
        const Z = x.encode(k).length;
        (w + Z > 75 &&
          ((Q += `\r
 `),
          (w = 1)),
          (Q += k),
          (w += Z));
      }
      return Q;
    }
    function C(b) {
      return b.title
        .replace(/^\d+(?:\.\d+)*\.\s+/, "")
        .replace(/^\((?:Lista-livro|QA|QB)\)\s*/i, "");
    }
    function D(b) {
      return b.kind === "course"
        ? b.type === "Aula"
          ? "Assista ao trecho indicado. Se já conhece o assunto, teste-se com questões antes de rever."
          : "Resolva sem consultar e corrija. Marque as questões que precisa refazer."
        : b.kind === "sim"
          ? b.detail || "Faça o nível indicado e revise os erros."
          : b.detail === "Atividade fora da Discursivas"
            ? "Use provas anteriores ou seu material de apoio."
            : b.detail;
    }
    function re(b) {
      const x =
        b.interval?.matchAll(/(\d{2}):(\d{2})â€“(\d{2}):(\d{2})/g) || [];
      return Array.from(x, ([, Q, w, k, Z]) => {
        const N = +Q * 60 + +w,
          he = +k * 60 + +Z;
        return { start: N, duration: he > N ? he - N : he + 1440 - N };
      });
    }
    function Y(b, x) {
      return de(new Date(Date.parse(b + "T00:00:00Z") + (x + 180) * 6e4));
    }
    function F(
      b,
      {
        time: x,
        notice: Q,
        mode: w,
        planUrl: k,
        isPending: Z,
        now: N = new Date(),
      },
    ) {
      const he = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Olimpo//Planejador UERJ//PT-BR",
        "CALSCALE:GREGORIAN",
        "X-WR-CALNAME:Olimpo Â· Estudos UERJ",
        "X-WR-TIMEZONE:America/Sao_Paulo",
      ];
      let De = 0;
      for (const Se of b) {
        if (Se.outside) continue;
        const Le = Se.blocks
          .map((V) => ({ ...V, tasks: V.tasks.filter(Z) }))
          .filter((V) => V.tasks.length);
        if (!Le.length) continue;
        const $e = (V) => {
            const xe = V.tasks.map(
              (ne, we) =>
                `${we + 1}. ${ne.kind === "course" ? (ne.type === "Aula" ? "Assistir" : "Resolver") + " Â· " : ""}${C(ne)}${ne.kind === "course" ? " (" + ne.minutes + " min)" : ""}${ne.optional ? " (opcional)" : ""}`,
            );
            return `${V.interval || "Flexível"} Â· ${V.subject}
${xe.join(`
`)}`;
          },
          Oe =
            w === "blocks"
              ? Le.flatMap((V) =>
                  re(V).map((xe, ne) => ({
                    id: V.id + "-" + ne,
                    label: V.subject,
                    ...xe,
                    description: $e(V),
                  })),
                )
              : [],
          Fe = w === "blocks" ? Le.filter((V) => !re(V).length) : Le;
        Fe.length &&
          Oe.push({
            id: "digest",
            label: w === "blocks" ? "Tarefas flexíveis" : "Tarefas do dia",
            start: x,
            duration: 15,
            description: Fe.map($e).join(`

`),
          });
        for (const V of Oe) {
          const xe = V.start + V.duration;
          (he.push(
            "BEGIN:VEVENT",
            `UID:${Se.date}-${V.id}@olimpo-uerj`,
            `DTSTAMP:${de(N)}`,
            `DTSTART:${Y(Se.date, V.start)}`,
            `DTEND:${Y(Se.date, xe)}`,
            `SUMMARY:${A("Olimpo Â· " + V.label)}`,
            `DESCRIPTION:${A(
              V.description +
                `

` +
                k,
            )}`,
            "TRANSP:TRANSPARENT",
            "BEGIN:VALARM",
            "ACTION:DISPLAY",
            `TRIGGER:-PT${Q}M`,
            "DESCRIPTION:Estudos UERJ",
            "END:VALARM",
            "END:VEVENT",
          ),
            De++);
        }
      }
      return {
        count: De,
        body:
          he.concat("END:VCALENDAR").map(Ae).join(`\r
`) +
          `\r
`,
      };
    }
    G.OlimpoExtras = { themes: c, taskName: C, instruction: D, calendar: F };
  })(globalThis),
  (function (G) {
    "use strict";
    const c = (D, re) => Array.from({ length: D }, (Y, F) => re(F)).join("");
    function A(D) {
      return `<g class="ink-frond"><path d="M12 101 153 11"/>${c(D, (Y) => {
        const F = (Y + 1) / (D + 1),
          b = 21 + 123 * F,
          x = 95 - 78 * F,
          Q = 32 * Math.sin(Math.PI * F) + 6;
        return [-1, 1]
          .map((w) => {
            const k = b + (w > 0 ? Q : -Q * 0.38),
              Z = x - (w > 0 ? Q * 0.12 : Q);
            return `<path d="M${b} ${x} Q${(b + k) / 2} ${Z - 5} ${k} ${Z} Q${(b + k) / 2 + 3} ${x + 2} ${b} ${x}Z"/>`;
          })
          .join("");
      })}</g>`;
    }
    function de(D) {
      return `<g class="ink-shell">${c(46, (re) => {
        const Y = (re * D) / 46,
          F = 3 + 44 * Math.pow(re / 45, 1.8),
          b = 83 + F * Math.cos(Y),
          x = 56 + F * Math.sin(Y);
        return `<path d="M83 56 Q${b + 15} ${x - 14} ${b} ${x} q-2 5 -5 4"/>`;
      })}</g>`;
    }
    function Ae(D) {
      const re = (F, b) => [
          12 + 139 * F,
          72 - 34 * F + 19 * Math.sin(F * Math.PI * 3 + b),
        ],
        Y = (F) => c(64, (b) => (b ? " L" : "M") + re(b / 63, F).join(" "));
      return `<g class="ink-helix"><path d="${Y(0)}"/><path d="${Y(Math.PI)}"/>${c(
        D,
        (F) => {
          const b = F / (D - 1);
          return `<path d="M${re(b, 0).join(" ")} L${re(b, Math.PI).join(" ")}"/>`;
        },
      )}</g>`;
    }
    const C = new Map();
    G.specimen = function (D) {
      if (C.has(D)) return C.get(D);
      const re = [A, de, Ae],
        Y = Math.abs(D) % 3,
        F = [17 + (D % 6), Math.PI * (3.5 + (D % 5) * 0.23), 23 + (D % 9)][Y],
        b = `<svg class="specimen" viewBox="0 0 166 112" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><g class="ink-register" opacity=".28" stroke-width=".55"><path d="M8 16v-7h7m136 0h7v7M8 96v7h7m136 0h7v-7M6 56h11m132 0h11"/><circle cx="83" cy="56" r="45" stroke-dasharray="1 4"/></g><g stroke-width="1.05">${re[Y](F)}</g></svg>`;
      return (C.set(D, b), b);
    };
  })(globalThis),
  (() => {
    "use strict";
    const G = window.OLIMPO_DATA,
      c = window.OlimpoPlanner,
      A = (e) => document.querySelector(e),
      de = window.OlimpoExtras,
      Ae = "olimpo-uerj-2028-v1",
      C = (e) =>
        String(e ?? "").replace(
          /[&<>"']/g,
          (i) =>
            ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;",
            })[i],
        ),
      D = C;
    let re;
    const Y = (e) =>
        (re ??= new Intl.DateTimeFormat("pt-BR", {
          day: "2-digit",
          month: "long",
          year: "numeric",
          timeZone: "UTC",
        })).format(new Date(e + "T00:00:00Z")),
      F = [
        "Segunda-feira",
        "Terça-feira",
        "Quarta-feira",
        "Quinta-feira",
        "Sexta-feira",
        "Sábado",
        "Domingo",
      ],
      b = (e) => (e ? e.slice(8, 10) + "/" + e.slice(5, 7) : "—"),
      x = () => {
        const e = new Date();
        return [
          e.getFullYear(),
          String(e.getMonth() + 1).padStart(2, "0"),
          String(e.getDate()).padStart(2, "0"),
        ].join("-");
      },
      Q = (e, i) => (i ? Math.round((e / i) * 100) : 0),
      w = {
        temple:
          '<path d="M3 9 12 3l9 6v2H3zM4 21h16M7 11v8m5-8v8m5-8v8M5 19h14"/>',
        owl: '<path d="M4 9V4l5 3a7 7 0 0 1 6 0l5-3v5c2 3 1 9-2 11-3 2-9 2-12 0-3-2-4-8-2-11Z"/><g class="owl-eyes"><circle cx="8" cy="11" r="3"/><circle cx="16" cy="11" r="3"/></g><path d="m10.5 14 1.5 2 1.5-2M8 19h8"/>',
        caduceus:
          '<path d="M12 3v18M10 5 4 4c0 3 2 5 6 5m4-4 6-1c0 3-2 5-6 5M7 11c-3-1-2-4 0-4m10 4c3-1 2-4 0-4M8 12c-5 2-1 5 4 6m4-6c5 2 1 5-4 6m-3-4 6 3"/><circle cx="12" cy="3" r="1.2"/>',
        forge:
          '<path d="M3 6h14l4 3-4 3h-4l-1 4 4 2v2H7v-2l3-2-1-4H5L3 9z"/><path d="M8 3l1 1m4-2v2m5 0-1 1"/>',
        bolt: '<path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" fill="currentColor" stroke="none"/><path d="M3 4 1 6m19 12 3-2"/>',
        compass:
          '<circle cx="12" cy="12" r="9"/><path d="m9 15 3-8 3 8-3-2zM12 1v2m0 18v2M1 12h2m18 0h2"/>',
        scroll:
          '<path d="M6 3h13v14a3 3 0 0 1-3 3H5a2 2 0 0 1 0-4h11M6 3a2 2 0 0 0-2 2v1h12V5a2 2 0 0 1 3-2M8 9h7m-7 4h7"/>',
        trident:
          '<path d="M12 2v20M5 3v7c0 4 2 5 7 5s7-1 7-5V3M2 6l3-3 3 3m1-1 3-3 3 3m1 1 3-3 3 3M8 20h8"/>',
        lyre: '<path d="M5 3c-2 3-2 6 0 9a7 7 0 0 0 14 0c2-3 2-6 0-9M5 3l3 5m11-5-3 5M4 8h16m-11 2v7m3-7v8m3-8v7M7 21h10"/>',
        quill:
          '<path d="M3 21 18 5M6 17c-2-7 3-13 15-14 0 11-5 17-13 15M9 13h6m0-6v5M3 21h10"/>',
        brain:
          '<path d="M9 4a4 4 0 0 0-7 3 4 4 0 0 0 0 6 4 4 0 0 0 4 6c1 3 6 2 6-1V5c0-4-5-4-6-1m9 0a4 4 0 0 1 7 3 4 4 0 0 1 0 6 4 4 0 0 1-4 6c-1 3-6 2-6-1V5c0-4 5-4 6-1M5 8c0 2 1 3 3 3m-3 3c2 0 3 1 3 3m11-9c0 2-1 3-3 3m3 3c-2 0-3 1-3 3"/>',
        laurel:
          '<path d="M12 22C6 18 3 14 3 7M12 22c6-4 9-8 9-15M3 7c-2-2-2-4-1-6 2 2 3 5 1 6Zm2 7c-4 0-4-3-4-5 3 0 4 3 4 5Zm3 4c-4 1-6-1-7-3 3-1 6 1 7 3ZM21 7c2-2 2-4 1-6-2 2-3 5-1 6Zm-2 7c4 0 4-3 4-5-3 0-4 3-4 5Zm-3 4c4 1 6-1 7-3-3-1-6 1-7 3Z"/>',
        calendar:
          '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 2v6m10-6v6M3 10h18M7 14h2m3 0h2m3 0h1m-11 4h2m3 0h2"/>',
        checklist:
          '<rect x="5" y="3" width="15" height="18" rx="3"/><path d="m8 8 1 1 2-2m2 1h4m-9 5 1 1 2-2m2 1h4m-9 5h2m3 0h4"/>',
        chart: '<path d="M3 3v18h18M7 17v-5m5 5V7m5 10v-9"/>',
        trophy:
          '<path d="M7 3h10v7c0 4-2 6-5 6s-5-2-5-6zM7 5H3v3c0 2 2 4 5 4m9-7h4v3c0 2-2 4-5 4m-4 4v5m-4 0h8"/>',
        settings:
          '<circle cx="12" cy="12" r="3"/><path d="m10 2-.6 3-2 .8-2.6-1.7L2 7.9l2.2 2v2.3L2 14.1l2.8 3.8 2.6-1.7 2 .8.6 3h4l.6-3 2-.8 2.6 1.7 2.8-3.8-2.2-1.9V10L22 7.9l-2.8-3.8-2.6 1.7-2-.8L14 2z"/>',
        check: '<path d="m5 12 4 4L19 6"/>',
        clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
        plus: '<path d="M12 5v14M5 12h14"/>',
        left: '<path d="m15 5-7 7 7 7"/>',
        right: '<path d="m9 5 7 7-7 7"/>',
        down: '<path d="m6 9 6 6 6-6"/>',
        close: '<path d="m6 6 12 12M18 6 6 18"/>',
        menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
        spark:
          '<path d="m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" fill="currentColor" stroke="none"/>',
        search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',
        pause: '<path d="M9 5v14m6-14v14" stroke-width="3"/>',
        play: '<path d="m8 4 13 8-13 8z" fill="currentColor" stroke="none"/>',
        refresh: '<path d="M20 9a8 8 0 1 0-2 9m2-14v5h-5"/>',
        download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
        upload: '<path d="M12 17V5m-5 5 5-5 5 5M4 16v5h16v-5"/>',
        moon: '<path d="M21 14a9 9 0 0 1-11-11 9 9 0 1 0 11 11Z"/>',
        sun: '<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
        flag: '<path d="M5 3v18M5 4h14l-3 4 3 4H5"/>',
        info: '<circle cx="12" cy="12" r="9"/><path d="M12 10v6m0-9h.01"/>',
        trash: '<path d="M5 7h14m-12 0 1 14h8l1-14M9 7V4h6v3m-5 4v6m4-6v6"/>',
        book: '<path d="M3 5c4-1 7 0 9 3 2-3 5-4 9-3v15c-4-1-7 0-9 2-2-2-5-3-9-2zM12 8v14"/>',
        move: '<path d="M8 3h11v11M19 3 4 18M4 13v5h5"/>',
        fan: '<path d="M12 20C2 15 1 8 4 5c2-2 5 0 8 7 3-7 6-9 8-7 3 3 2 10-8 15Zm0 0L7 7m5 13 5-13M12 5V3"/>',
        wheat:
          '<path d="M6 21 17 4m-7 10C5 14 4 11 5 8c4 0 6 2 5 6Zm3-4c-4 0-5-3-4-6 4 0 6 2 4 6Zm-3 5c3 1 6 0 8-3-3-2-6-1-8 3Zm4-5c3 1 6 0 8-3-3-2-6-1-8 3Z"/>',
        bow: '<path d="M4 4c10 0 16 6 16 16L4 4Zm0 0 3 12 13 4M7 16 20 3m-6 0h6v6"/>',
        shield:
          '<path d="M12 2 3 6v5c0 5 4 8 9 11 5-3 9-6 9-11V6zM12 6v11M7 11h10"/>',
        shell:
          '<path d="M4 17C-1 10 7 3 12 5c5-2 13 5 8 12l-5 3H9zM12 6v13M7 7l3 12m7-12-3 12"/>',
        wing: '<path d="M4 19c8-1 12-6 14-15C13 4 9 7 7 13l-4 4m3-2 9-6m-5 4 8-1m-6 5 5-1M3 21h5"/>',
        grapes:
          '<circle cx="8" cy="9" r="3"/><circle cx="15" cy="9" r="3"/><circle cx="10" cy="15" r="3"/><circle cx="16" cy="15" r="3"/><circle cx="13" cy="20" r="2.5"/><path d="M11 6c0-3 3-5 6-4"/>',
        flame:
          '<path d="M13 2c3 5-1 5 3 9 0-2 2-3 2-3 3 3 4 8 1 11-4 4-10 4-14-1-3-4 0-8 2-10 0 3 2 4 3 4-1-4 3-7 3-10Z" fill="currentColor" fill-opacity=".25"/><path d="M13 12c4 4 4 8 0 9-4 0-5-4 0-9Z"/>',
      },
      k = (e, i = "") =>
        `<svg class="icon ${i}" aria-hidden="true" viewBox="0 0 24 24">${w[e] || w.spark}</svg>`,
      Z = {
        Biologia: {
          icon: "caduceus",
          color: "#00a888",
          deity: "Asclépio",
          glyph: "Vida e cura",
        },
        Química: {
          icon: "forge",
          color: "#6a4ce2",
          deity: "Hefesto",
          glyph: "Forja da matéria",
        },
        Matemática: {
          icon: "compass",
          color: "#257de0",
          deity: "Atena",
          glyph: "Sabedoria e lógica",
        },
        Física: {
          icon: "bolt",
          color: "#e24d8b",
          deity: "Zeus",
          glyph: "Forças da natureza",
        },
        História: {
          icon: "scroll",
          color: "#d28e05",
          deity: "Clio",
          glyph: "Memória dos tempos",
        },
        Geografia: {
          icon: "trident",
          color: "#0a9a23",
          deity: "Posêidon",
          glyph: "Terra e mares",
        },
        Linguagens: {
          icon: "lyre",
          color: "#f47230",
          deity: "Apolo",
          glyph: "Expressão",
        },
        Inglês: {
          icon: "lyre",
          color: "#d6336c",
          deity: "Hermes",
          glyph: "Comunicação",
        },
        Literatura: {
          icon: "book",
          color: "#c2410c",
          deity: "Apolo",
          glyph: "Histórias",
        },
        Redação: {
          icon: "quill",
          color: "#e64980",
          deity: "Calíope",
          glyph: "Palavras",
        },
        Anki: {
          icon: "owl",
          color: "#1f8a95",
          deity: "Atena",
          glyph: "Memória",
        },
        "Banco de questões": {
          icon: "book",
          color: "#0891b2",
          deity: "Atena",
          glyph: "Prática",
        },
        "Matemática e Física": {
          icon: "bolt",
          color: "#5b5fff",
          deity: "Zeus e Atena",
          glyph: "Raciocínio",
        },
        Prova: {
          icon: "trophy",
          color: "#f59f00",
          deity: "Nike",
          glyph: "Desafio",
        },
        Descanso: {
          icon: "moon",
          color: "#94a3b8",
          deity: "Selene",
          glyph: "Recuperação",
        },
        Extra: {
          icon: "spark",
          color: "#2f6bff",
          deity: "Módulos",
          glyph: "Personalizado",
        },
      },
      N = (e) => Z[e] || Z.Extra,
      he = window.OLIMPO_INCIDENCIA,
      De = window.OLIMPO_INCIDENCIA_EQ;
    function Se(e) {
      if (e.kind !== "course") return null;
      const i = e.unit.slice(e.unit.lastIndexOf(":") + 1),
        t = De[e.subject]?.[i];
      if (t)
        return {
          hits: t.length,
          total: 8,
          phase: "EQ",
          text: `EQ UERJ · ${t.length}/8 provas na amostra 2024–2027 (cobrança direta)`,
        };
      const o = he[e.subject]?.[i];
      if (!o) return null;
      const [a, r, n = 12] = o;
      return {
        hits: a,
        total: n,
        phase: "Discursivo",
        text: `Discursivo UERJ · ${a}/${n} provas consultadas · Sensitiva, p. ${r}`,
      };
    }
    const Le = [
      {
        key: "low",
        label: "Baixa",
        range: "Até 25%",
        path: "M12 4v15m-5-5 5 5 5-5",
      },
      {
        key: "medium",
        label: "Média",
        range: "Acima de 25% e abaixo de 60%",
        path: "M5 12h14",
      },
      {
        key: "high",
        label: "Alta",
        range: "60% ou mais",
        path: "M12 20V5m-5 5 5-5 5 5",
      },
    ];
    function $e(e, i = "") {
      return `<span class="incidence-badge ${e.key}" ${i ? `role="img" aria-label="${D(i)}" title="${D(i)}"` : 'aria-hidden="true"'}><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${e.path}"/></svg></span>`;
    }
    function Oe(e) {
      if (!e) return "";
      const i = e.hits / e.total,
        t = Le[i <= 0.25 ? 0 : i < 0.6 ? 1 : 2];
      return $e(t, `Incidência ${t.label.toLowerCase()} · ${e.text}`);
    }
    const Fe = [
        [
          "Zeus",
          "bolt",
          "#ffe28e",
          "Relâmpagos",
          "lightning",
          '<path d="M7 1 3 7h4l-3 6M28 15l-5 6h5l-5 9"/>',
        ],
        [
          "Hera",
          "fan",
          "#76f4d2",
          "Plumas de pavão",
          "shimmer",
          '<path d="M6 18C1 11 1 6 5 5c4-1 5 5 1 13Zm20 0c5-7 5-12 1-13-4-1-5 5-1 13Z"/><path d="M5 8v3m22-3v3"/>',
        ],
        [
          "Posêidon",
          "trident",
          "#79dcff",
          "Ondas do mar",
          "waves",
          '<path d="M-4 25q4-4 8 0t8 0 8 0 8 0 8 0M-4 29q4-4 8 0t8 0 8 0 8 0 8 0"/>',
        ],
        [
          "Deméter",
          "wheat",
          "#f6ce7e",
          "Espigas e sementes",
          "rising",
          '<path d="M8 20c-4-1-4-5 0-5 2 2 2 4 0 5Zm17-8c-4-1-4-5 0-5 2 2 2 4 0 5Z"/>',
        ],
        [
          "Atena",
          "owl",
          "#ead8ff",
          "Coruja e estrelas",
          "shimmer",
          '<path d="M6 2v6M3 5h6m17 13v8m-4-4h8"/>',
        ],
        [
          "Apolo",
          "lyre",
          "#ffd282",
          "Notas da lira",
          "rising",
          '<path d="M25 13V5l5-2v6m-5 4c-4-2-6 2-3 3 2 0 3-1 3-3ZM7 8V2L3 4"/>',
        ],
        [
          "Ártemis",
          "bow",
          "#bfe8ff",
          "Rastro de flecha",
          "dart",
          '<path d="M4 26 27 3m-8 0h8v8M3 21l3-3"/>',
        ],
        [
          "Ares",
          "shield",
          "#ff9d9a",
          "Impacto no escudo",
          "shimmer",
          '<path d="m6 8-3-3m24 3 3-3M5 22l-4 2m25-2 5 2"/>',
        ],
        [
          "Afrodite",
          "shell",
          "#ffbee6",
          "Reflexos de pérola",
          "shimmer",
          '<circle cx="5" cy="10" r="1.7"/><path d="M25 2v8m-4-4h8m-7 20v4"/>',
        ],
        [
          "Hefesto",
          "forge",
          "#ffac73",
          "Faíscas da forja",
          "rising",
          '<path d="M6 12 3 8m9 1V4m10 8 4-4m-7-4 1-3"/>',
        ],
        [
          "Hermes",
          "wing",
          "#b6deff",
          "Rastro de vento",
          "dart",
          '<path d="M1 18h8m-7 5h11m-5 4h7"/>',
        ],
        [
          "Dioniso",
          "grapes",
          "#ecc2ff",
          "Gavinhas de videira",
          "shimmer",
          '<path d="M8 25c-8 0-7-8-2-6 2 1 0 3-1 2m19-13c8 0 7 8 2 6-2-1 0-3 1-2"/>',
        ],
        [
          "Héstia",
          "flame",
          "#ffbd82",
          "Brasas da lareira",
          "rising",
          '<circle cx="7" cy="11" r="1"/><circle cx="26" cy="7" r="1"/><circle cx="25" cy="17" r=".8"/>',
        ],
      ],
      V = new Map(Fe.map((e) => [e[1], e]));
    function xe(e, i = 0) {
      const [, t, o, , a, r] = e;
      return `<span class="deity-mark" data-deity="${t}" aria-hidden="true" style="--deity-color:${o};--deity-delay:${i * -0.243}s">${k(t, "deity-glyph")}<svg class="icon deity-effect" data-effect="${a}" viewBox="0 0 32 32">${r}</svg></span>`;
    }
    const ne =
        '<path d="M2 5q5-2 10 1 5-3 10-1v14q-5-2-10 1-5-3-10-1zM12 6v14"/><path class="turn" d="M12 7q3-4 8-5v14q-4 0-8 4z"/>',
      we = {
        Biologia:
          '<g class="helix"><path d="M6 2c0 6 12 7 12 12 0 4-7 6-12 8M18 2c0 6-12 7-12 12 0 4 7 6 12 8M7 4h10M9 7h6M8 13h8M7 16h10M10 19h4"/></g>',
        Química:
          '<path d="M9 2h6m-5 0v7L3.5 19q-1 2 2 2h13q3 0 2-2L14 9V2"/><g class="liquid"><path fill="currentColor" fill-opacity=".3" d="M7 16q2-2 5 0t5 0l2 3H5z"/></g><circle class="rise" cx="12" cy="14" r="1"/>',
        Física:
          '<path d="M4 3h16"/><g class="pendulum"><path d="M12 3v13"/><circle cx="12" cy="18" r="3"/></g>',
        Matemática:
          '<path d="M3 3v17h18"/><path class="trace" pathLength="1" d="M5 6q6 22 15-3"/>',
        Geografia:
          '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><ellipse class="meridian" cx="12" cy="12" rx="5" ry="9"/>',
        História:
          '<path d="M5 3h14M5 21h14M7 4q0 5 5 8-5 3-5 8m10-16q0 5-5 8 5 3 5 8"/><path class="sand" d="M12 12v5"/><path d="m9 19 3-2 3 2"/>',
        Redação:
          '<path d="M3 20h17"/><g class="write"><path d="m5 17 1-5L16 2l4 4L10 16z"/></g>',
        Linguagens: ne,
        Literatura: ne,
        Inglês:
          '<path d="M3 4h18v12H10l-5 4v-4H3z"/><g class="speak"><path d="M7 10h1m3 0h1m3 0h1"/></g>',
        Anki: '<path d="M3 7V3h13"/><rect class="turn" x="6" y="6" width="15" height="14" rx="2"/>',
      };
    function ti(e) {
      const i = we[e];
      return i
        ? `<svg class="subject-glyph" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${i}</svg>`
        : k(N(e).icon);
    }
    const Ge = (e, i = "", t = !0) =>
        `<span class="symbol ${i}" style="--tint:${N(e).color}">${ti(e)}</span>`,
      Ee = (e, i) =>
        `<div class="progress" role="progressbar" aria-valuenow="${e}" aria-valuemin="0" aria-valuemax="100" style="--p:${e}%;--tint:${i || "var(--accent)"}"><i></i></div>`,
      T = (e) =>
        ({
          EQ1: "Fase 1 · Qualificação",
          EQ2: "Fase 1 · Contingência",
          ED: "Fase 2 · Discursivas",
        })[e] || e;
    function ie(e) {
      const i = c.defaults(G);
      if (!e || typeof e != "object" || e.version !== 1) return i;
      const t = { ...i.settings, ...e.settings };
      if (
        (Object.hasOwn(de.themes, t.theme) ||
          (t.theme = t.theme === "olimpo" ? "hades" : "estoa"),
        !c.validSettings(t))
      )
        throw Error("Datas ou parâmetros inválidos no backup.");
      for (const r of ["bookEq1", "bookEq2", "bookEd"])
        t[r] = String(t[r] || "").slice(0, 160);
      ((i.settings = c.normalizeStudyTiming(t)),
        (i.weekChecks = Object.fromEntries(
          Object.entries(e.weekChecks || {}).filter(
            ([r, n]) => n === !0 && c.isValidDate(r) && c.weekday(r) === 0,
          ),
        )),
        (i.carryDone = Object.fromEntries(
          Object.entries(e.carryDone || {}).filter(
            ([r, n]) =>
              r !== "__proto__" && c.isValidDate(n) && c.weekday(n) === 0,
          ),
        )));
      for (const r of [
        "progress",
        "checks",
        "scores",
        "notes",
        "moduleManual",
        "included",
        "notBefore",
        "holidays",
      ])
        e[r] &&
          typeof e[r] == "object" &&
          !Array.isArray(e[r]) &&
          (i[r] = Object.fromEntries(
            Object.entries(e[r]).filter(
              ([n]) =>
                n !== "__proto__" && n !== "constructor" && n !== "prototype",
            ),
          ));
      (e.spinPlanVersion !== 2 &&
        c
          .legacySpinSchedule(t)
          .filter((r) => r.saturday)
          .forEach((r, n) => {
            for (const [d] of c.spinSubjects) {
              const m = r.id + "-" + d,
                p = "spin-c" + (n + 1) + "-" + d;
              i.scores[m] && !i.scores[p] && (i.scores[p] = i.scores[m]);
              for (const f of ["solve", "correct", "ankierrors"])
                i.checks[m + "-" + f] && (i.checks[p + "-" + f] = !0);
            }
          }),
        (i.spinPlanVersion = 2),
        i.settings.decorativeMotionVersion ||
          ((i.settings.animations = !0),
          (i.settings.decorativeMotionVersion = 1)));
      const o = new Set(G.catalog.map((r) => r.id)),
        a = new Set(G.catalog.map((r) => r.unit));
      return (
        (i.progress = Object.fromEntries(
          Object.entries(i.progress)
            .filter(([r, n]) => o.has(r) && Array.isArray(n))
            .map(([r, n]) => [
              r,
              c
                .mergeRanges(n)
                .map(([d, m]) => [
                  d,
                  Math.min(m, G.catalog.find((p) => p.id === r).minutes),
                ]),
            ]),
        )),
        (i.notBefore = Object.fromEntries(
          Object.entries(i.notBefore).filter(
            ([r, n]) => a.has(r) && c.isValidDate(n),
          ),
        )),
        (i.included = Object.fromEntries(
          Object.entries(i.included).filter(([r, n]) => a.has(r) && n === !0),
        )),
        (i.holidays = Object.fromEntries(
          Object.entries(i.holidays)
            .filter(([r, n]) => c.isValidDate(r) && typeof n == "string")
            .map(([r, n]) => [r, n.slice(0, 150)]),
        )),
        Array.isArray(e.custom) &&
          (i.custom = e.custom
            .filter(
              (r) =>
                r &&
                typeof r.id == "string" &&
                r.id.startsWith("custom-") &&
                c.isValidDate(r.date) &&
                typeof r.title == "string" &&
                typeof r.subject == "string" &&
                Number.isFinite(r.minutes) &&
                r.minutes >= 0 &&
                r.minutes <= 720,
            )
            .slice(0, 2e3)
            .map((r) => ({
              ...r,
              title: r.title.slice(0, 200),
              detail: String(r.detail || "").slice(0, 400),
            }))),
        e.ui && typeof e.ui == "object" && (i.ui = { ...i.ui, ...e.ui }),
        [
          "dashboard",
          "weeks",
          "overdue",
          "modules",
          "spin",
          "performance",
          "settings",
        ].includes(i.ui.view) || (i.ui.view = "dashboard"),
        i
      );
    }
    const oe = window.matchMedia("(max-width: 1030px)"),
      B = () => s.ui.navHidden ?? oe.matches;
    let se = !1,
      s;
    try {
      s = ie(JSON.parse(localStorage.getItem(Ae) || "null"));
    } catch {
      ((s = c.defaults(G)), (se = !0));
    }
    s.carryDone ??= {};
    let L = c.makePlan(G, s),
      ve,
      ni,
      le =
        s.ui.selected &&
        L.byDate[s.ui.selected] &&
        !L.byDate[s.ui.selected].outside
          ? s.ui.selected
          : L.byDate[x()] && !L.byDate[x()].outside
            ? x()
            : s.settings.start;
    ((s.ui.selected = le), (s.ui.week = c.weekNumber(le, s.settings.start)));
    let Ue = s.ui.subject || "Biologia",
      mi = "",
      Ze = s.ui.subject || "Biologia",
      gi = "all",
      si = null,
      Je = null,
      di = null,
      $i = null,
      l = !1;
    function u(e = !1) {
      e || (l = !1);
      try {
        (localStorage.setItem(Ae, JSON.stringify(s)),
          (se = !1),
          e || window.dispatchEvent(new Event("planner-save")));
      } catch {
        se = !0;
      }
    }
    const g = () =>
        L.weeks[Math.max(0, Math.min(L.weeks.length - 1, s.ui.week - 1))],
      h = () => L.byDate[le] || L.byDate[s.settings.start],
      j = new Map();
    let R = "";
    const U = new Map(),
      I = new Set(),
      ee = (e) => (e || []).filter((i) => !ve.moved.has(i.id)),
      fe = (e) => (s.ui.hideDone ? e.filter((i) => !c.isDone(i, s)) : e),
      ue = (e) => c.dayStatus({ tasks: ee(e.tasks) }, s);
    function ae(e) {
      !L.byDate[e] ||
        L.byDate[e].outside ||
        ((le = e),
        (s.ui.selected = e),
        (s.ui.week = c.weekNumber(e, s.settings.start)));
    }
    function He(e, i = !0) {
      const t = s.ui.week;
      R = "";
      const o =
        L.weeks[Math.max(0, Math.min(L.weeks.length - 1, Number(e) - 1))];
      (ae(o.days.find((a) => !a.outside)?.date || s.settings.start),
        (s.ui.calendarScope = "week"),
        i && (s.ui.view = "dashboard"),
        u(!0),
        X(!0),
        Ie(o.number - t));
    }
    const _e = matchMedia("(prefers-reduced-motion: reduce)"),
      Ce = () => s.settings.animations && !_e.matches;
    let Te;
    function qe() {
      (Te?.cancel(), (Te = null));
    }
    function Ie(e) {
      if ((qe(), !e || !Ce())) return;
      const i = A(".agenda-content")?.animate?.(
        [
          { opacity: 0, transform: `translateX(${e > 0 ? 18 : -18}px)` },
          { opacity: 1, transform: "translateX(0)" },
        ],
        { duration: 340, easing: "cubic-bezier(.16,1,.3,1)" },
      );
      i &&
        (Zi(),
        (Te = i),
        (i.onfinish = () => {
          if (Te !== i) return;
          Te = null;
          const t = A("#planejamento");
          t && (Zi(), ut(t));
        }));
    }
    function pe() {
      ((L = c.makePlan(G, s)),
        (!L.byDate[le] || L.byDate[le].outside) && (le = s.settings.start),
        (s.ui.selected = le),
        (s.ui.week = c.weekNumber(le, s.settings.start)));
    }
    const z = (e, i = "check") => {
        const t = A("#toast");
        ((t.innerHTML = k(i) + `<span>${C(e)}</span>`),
          t.classList.add("show"),
          clearTimeout($i),
          ($i = setTimeout(() => t.classList.remove("show"), 3200)));
      },
      ki = (e) => L.byId[e],
      me = (e) => G.modules.find((i) => i.id === e),
      Fi = (e) => c.covered(s.progress[e.id], 0, e.minutes) >= e.minutes;
    function xi(e) {
      const i = G.catalog.filter((d) => d.subject === e);
      let t = 0,
        o = 0,
        a = 0;
      for (const d of i) {
        const m = c.covered(s.progress[d.id], 0, d.minutes);
        ((o += d.minutes), (a += m), m >= d.minutes && t++);
      }
      const r = G.modules.filter((d) => d.subject === e),
        n = r.filter((d) => c.moduleStatus(G, s, d).complete).length;
      return {
        done: t,
        total: i.length,
        p: Q(t, i.length),
        totalMinutes: o,
        doneMinutes: a,
        mods: r,
        modDone: n,
      };
    }
    let ge = new WeakMap();
    function li(e) {
      const i = ge.get(e);
      if (i) return i;
      const t = [
        ...ee(e.tasks),
        ...(ve.byWeek.get(e.number) || []).map((m) => m.task),
      ];
      let o = 0,
        a = t.length > 0;
      for (const m of t) c.isDone(m, s) ? o++ : m.optional || (a = !1);
      const r = s.weekChecks[e.start] === !0,
        n =
          o > 0 ||
          t.some(
            (m) =>
              m.kind === "course" &&
              s.progress[m.taskId]?.length &&
              c.taskCompletedMinutes(m, s) > 0,
          ),
        d = {
          done: o,
          total: t.length,
          percent: Q(o, t.length),
          started: n,
          allTasksDone: a,
          manual: r,
          complete: r || a,
        };
      return (ge.set(e, d), d);
    }
    const Be = c.spinStages.length,
      ze = (e) => c.spinStages.filter(([i]) => s.checks[e + "-" + i]).length;
    function bi() {
      return (
        L.spin.find(
          (e) =>
            e.sunday >= le &&
            c.spinSubjects.some(([i]) => ze(e.id + "-" + i) < Be),
        ) ||
        L.spin.find((e) => e.sunday >= le) ||
        L.spin.at(-1)
      );
    }
    const P = (e, i, t = "", o = "") =>
        `<button type="button" class="btn ${o}" data-act="${i}" ${t}>${e}</button>`,
      Qi = (e, i, t = "") =>
        `<span class="task-check"><input type="checkbox" data-check="${D(e.id)}" ${t} ${i ? "checked" : ""} aria-label="Marcar ${D(e.title)} como concluído"><span class="checkmark">${k("check")}</span></span>`,
      Si = (e, i, t = "") =>
        `<label class="week-check" title="Finalização manual da semana ${e.number}"><input type="checkbox" data-week-toggle="${e.start}" ${i ? "checked" : ""} aria-label="Finalizar semana ${e.number}"><i aria-hidden="true">${k("check")}</i>${t ? `<span>${t}</span>` : ""}</label>`;
    function oi(e) {
      return `<span class="glass-icon" aria-hidden="true">${e}</span>`;
    }
    function Xe(e, i, t, o = "") {
      return `<button type="button" class="navitem ${s.ui.view === e ? "active" : ""}" data-act="nav" data-view="${e}" aria-current="${s.ui.view === e ? "page" : "false"}">${oi(k(t))}<span>${i}</span>${o ? `<span class="tag">${o}</span>` : ""}</button>`;
    }
    let Ei;
    function wi() {
      const e = B(),
        i = {
          dashboard: "Meu dia",
          weeks: "Trilha anual",
          overdue: "Atrasados",
          modules: "Central de módulos",
          spin: "Spintests",
          performance: "Desempenho",
          settings: "Configurações",
        }[s.ui.view],
        t = [e, se, L.totalWeeks, ve.pending.length, s.settings.result, s.settings.theme];
      if (Ei && t.every((a, r) => a === Ei[r])) {
        const a = s.ui.view;
        for (const n of document.querySelectorAll("#sidebar .navitem")) {
          const d = n.dataset.view === a;
          n.classList.contains("active") !== d &&
            (n.classList.toggle("active", d),
            n.setAttribute("aria-current", d ? "page" : "false"));
        }
        for (const n of document.querySelectorAll("#mobileDock [data-view]")) {
          const d = n.dataset.view === a;
          d !== n.hasAttribute("aria-current") &&
            (d
              ? n.setAttribute("aria-current", "page")
              : n.removeAttribute("aria-current"));
        }
        const r = A("#topbar .breadcrumbs strong");
        r.textContent !== i && (r.textContent = i);
        return;
      }
      ((Ei = t),
        (A("#sideNav").innerHTML =
          `<div class="side-head"><div class="brand"><span class="brand-medal" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M6 23 13 9l5 9 3-5 5 10" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="23" cy="8" r="2.6" fill="currentColor"/></svg></span><div><div class="brand-name">Fallspace</div><small>Medicina · UERJ 2028</small></div></div><button type="button" class="btn iconbtn sidebar-close" data-act="toggle-nav" aria-controls="sidebar" aria-label="Fechar menu">${k("close")}</button></div>
      <div class="menu-label">Estudos</div>${Xe("dashboard", "Meu dia", "calendar")}${Xe("weeks", "Trilha anual", "compass", L.totalWeeks)}${Xe("overdue", "Atrasados", "clock", ve.pending.length)}${Xe("modules", "Módulos", "book")}${Xe("spin", "Spintests", "bolt")}${Xe("performance", "Desempenho", "chart")}
      <div class="menu-label">Ferramentas</div>${Xe("settings", "Configurações", "settings")}<button type="button" class="navitem tool" data-act="calendar-export">${oi(k("calendar"))}<span>Calendário e Alexa</span></button><button type="button" class="navitem tool" data-act="export">${oi(k("download"))}<span>Backup</span></button>`));
      const o = [
        ["dashboard", "Hoje", "calendar"],
        ["weeks", "Trilha", "compass"],
        ["modules", "Módulos", "book"],
        ["performance", "Gráficos", "chart"],
      ];
      ((A("#mobileDock").innerHTML =
        `<div class="dock-inner">` +
        o
          .map(
            ([a, r, n]) =>
              `<button type="button" data-act="nav" data-view="${a}"${a === s.ui.view ? ' aria-current="page"' : ""}>${oi(k(n))}<span>${r}</span></button>`,
          )
          .join("")
          .replace(/(<\/button>)(?=<button[^>]*data-view="modules")/, `$1<button type="button" class="dock-add" data-act="add" aria-label="Nova tarefa">${k("plus")}</button>`) +
        `<button type="button" data-act="toggle-nav" aria-controls="sidebar" aria-label="Abrir menu completo">${oi(k("menu"))}<span>Mais</span></button></div>`),
        (A("#topbar").innerHTML =
          `<div class="breadcrumbs"><button type="button" class="btn iconbtn nav-toggle" aria-controls="sidebar" aria-expanded="${!e}" data-act="toggle-nav" aria-label="${e ? "Mostrar menu" : "Ocultar menu"}">${k("menu")}</button><div class="crumb"><span class="breadcrumb-label">UERJ 2028</span><strong>${i}</strong></div></div>
      <div class="top-actions"><button type="button" class="pill goal ${s.settings.result === "A" ? "green" : ""} wide-screen" data-act="nav" data-view="settings">${k(s.settings.result === "A" ? "laurel" : "flag")}<span>${s.settings.result === "A" ? "Conceito A" : s.settings.result === "notA" ? "Plano EQ2" : "Meta: conceito A"}</span></button>
      <button type="button" class="btn iconbtn theme-toggle" data-act="theme-toggle" aria-label="${s.settings.theme === "hades" ? "Usar tema claro" : "Usar tema escuro"}" title="Alternar tema">${k("sun", "sun")}${k("moon", "moon")}</button>${P(k("calendar") + "<span>Hoje</span>", "today", "", "small outline today-btn")}${P(k("plus") + "<span>Tarefa</span>", "add", "", "primary small add-btn")}</div>`),
        (A("#footer").innerHTML =
          `<span>Fallspace · UERJ 2028 · ${se ? "Armazenamento indisponível. Faça backup." : "Progresso salvo neste navegador"}</span><span><a href="https://www.vestibular.uerj.br/" target="_blank" rel="noopener">Portal UERJ</a> · <a href="https://www.revista.vestibular.uerj.br/questao/" target="_blank" rel="noopener">Questões comentadas</a></span>`));
    }
    const Hi = {
      checklist:
        '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M13 8h4m-4 7h4"/><path class="mark" pathLength="1" d="m6 8 1.4 1.5L10 6"/><path class="mark second" pathLength="1" d="m6 15 1.4 1.5L10 13"/>',
      clock:
        '<circle cx="12" cy="12" r="9"/><path d="M12 12l-4-2"/><path class="minute" d="M12 12V5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
      bolt: '<path d="M4 10V6q0-2 2-2h12q2 0 2 2v12q0 2-2 2H6q-2 0-2-2v-8h16M8 2v4m8-4v4"/><path class="calendar-leaf" d="M6 12h12v3l-4 3H6z" fill="currentColor" fill-opacity=".18"/>',
      laurel:
        '<path d="m3 15 9 5 9-5m-18-4 9 5 9-5"/><path class="module-layer" d="m3 8 9-5 9 5-9 5z" fill="currentColor" fill-opacity=".2"/>',
      daily:
        '<path d="M3 3v17h18"/><g class="chart-scan"><path d="M7 16v-4m5 4V6m5 10V9"/></g>',
    };
    function Ki(e) {
      return `<svg class="panorama-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${Hi[e]}</svg>`;
    }
    const Ot = {
      "#ba9bff": "#4f6bff",
      "#61d5f7": "#0ea5e9",
      "#ffd078": "#f59f00",
      "#65e4b1": "#12b886",
      "#72baff": "#2f6bff",
    };
    function Ke(e, i, t, o, a, r = null, n = !1) {
      a = Ot[a] || a;
      const d = r != null && n;
      return `<div class="metric${d ? " has-ring" : ""}" style="--tint:${a}"><div class="metric-top"><span class="metric-icon">${Pe({ calendar: "calendario", clock: "tempo", bolt: "prova", laurel: "modulos", checklist: "concluido" }[o] || "dados")}</span><span class="label">${e}</span></div><div class="value">${i}</div><div class="subline">${t}</div>${r == null ? "" : d ? `<div class="ring" style="--fraction:${r}%" role="img" aria-label="${r}%"><span>${r}<small>%</small></span></div>` : Ee(r, a)}</div>`;
    }
    function E(e) {
      return e.blocks
        .map((i, t) => ({
          block: i,
          start: i.start ?? e.blocks[t + 1]?.start ?? 240,
        }))
        .filter(({ block: i }) => fe(ee(i.tasks)).length > 0);
    }
    function M(e, i, t) {
      if (!t.length) return "";
      U.set(e, t);
      const o = t.filter((r) => c.isDone(r, s)).length,
        a = o === t.length;
      return `<label class="block-check" title="${a ? "Reabrir" : "Concluir"} bloco de ${D(i)}"><input type="checkbox" data-block-check="${D(e)}" data-partial="${o > 0 && !a}" ${a ? "checked" : ""} aria-label="Concluir bloco de ${D(i)}"><span class="block-checkmark" aria-hidden="true">${k("check")}</span></label>`;
    }
    function $(e) {
      const i = ee(e.tasks),
        t = fe(i),
        o = j.get(e.id) ?? s.ui.calendarTasks,
        a = e.minutes
          ? e.interval
              .split(" / ")
              .map((r) => `<span class="slot-interval">${C(r)}</span>`)
              .join("")
          : C(e.label);
      return `<div class="calendar-block" data-subject="${D(e.subject)}" style="--tint:${N(e.subject).color}"><details class="calendar-slot" data-slot="${D(e.id)}"${o ? " open" : ""}><summary><span class="slot-heading">${oi(ti(e.subject))}<strong>${C(e.subject)}</strong></span><span class="slot-meta"><span>${a}</span>${k("down", "slot-chevron")}</span></summary><div class="slot-tasks"${o ? "" : " data-deferred"}>${o ? t.map((r) => ei(r, "calendar")).join("") : ""}</div></details>${M(e.id, e.subject, i)}</div>`;
    }
    const W = (e) => "";
    function J(e, i = "") {
      const { done: t, total: o } = ue(e),
        a = F[c.weekday(e.date)],
        r = e.outside
          ? "Fora do plano"
          : e.exam
            ? "Dia de prova"
            : e.spin
              ? `Spintest · Ciclo ${e.spin.cycle}`
              : e.holiday
                ? `Carga reduzida${e.capacity ? " · " + c.duration(e.capacity) : ""}`
                : e.weekend
                  ? "Horário flexível"
                  : `${c.duration(e.capacity || 0)} de estudo`,
        n = E(e).filter(({ block: v }) => !i || v.subject === i),
        d = !e.weekend && !e.exam,
        m = d
          ? n.find(({ block: v, start: H }) => H < 240 && v.end > 240)?.block
          : null,
        f = (
          d
            ? [
                {
                  label: "Manhã",
                  icon: "sun",
                  blocks: n.filter((v) => v.start < 240),
                },
                {
                  label: "Tarde",
                  icon: "clock",
                  blocks: n.filter((v) => v.start >= 240),
                  crossing: m,
                },
              ]
            : [{ label: "", blocks: n }]
        )
          .filter((v) => v.blocks.length || v.crossing)
          .map((v) => {
            const H = v.crossing
              ? `<p class="calendar-continue">${c.time(s.settings.resumeHour * 60)} · ${C(v.crossing.subject)} continua</p>`
              : "";
            return `<section class="calendar-band">${v.label ? `<h4>${k(v.icon)} ${v.label}</h4>` : ""}${H}${v.blocks.map(({ block: be }) => $(be)).join("")}</section>`;
          })
          .join(""),
        q = i
          ? "Sem blocos visíveis de " + C(i) + "."
          : o
            ? "Tudo concluído."
            : e.tasks?.some((v) => ve.moved.has(v.id))
              ? "Pendências transferidas."
              : "Sem atividades.";
      return `<article data-selected="${e.date === le}" class="calendar-day${new Date(e.date + "T12:00:00").getDay() === 1 ? " lens-monday" : ""}${e.weekend ? " calendar-weekend" : ""}" aria-labelledby="week-day-${e.date}"><header class="calendar-day-head" style="${W(e.week)}"><h3 id="week-day-${e.date}"><time datetime="${e.date}" title="${b(e.date)}">${e.date.slice(-2)}</time><span>${a.replace("-feira", "")}</span></h3>${e.outside ? "" : P(k("right"), "day", `data-date="${e.date}" aria-label="Ver ${a}, ${b(e.date)}"`, "calendar-open-day small")}<p>${C(r)}</p>${o ? `<div class="calendar-day-progress"><span>${t ? `${t} de ${o} feitas` : `${o} atividades`}</span>${Ee(Q(t, o), "var(--green)")}</div>` : ""}</header><div class="calendar-day-bands">${f || (e.outside ? "" : `<p class="calendar-empty">${q}</p>`)}</div></article>`;
    }
    function O(e, i) {
      const t = new Map();
      for (const o of e)
        (t.has(o.blockId) || t.set(o.blockId, []), t.get(o.blockId).push(o));
      return `<div class="carry-grid">${Array.from(t.values(), (o) => {
        const a = o[0],
          r = o.map((d) => d.task),
          n = a.subject;
        return `<section class="carry-block" style="--tint:${N(n).color}"><header><div><h3>${C(n)}</h3><p title="${Y(a.date)}">Previsto para ${b(a.date)} · Semana ${a.sourceWeek}</p></div>${M(`${i}:${a.blockId}`, n, r)}</header>${r.map((d) => ei(d, "carry")).join("")}</section>`;
      }).join("")}</div>`;
    }
    function y(e) {
      const i = ve.byWeek.get(e.number) || [],
        t = s.ui.hideDone ? i.filter((d) => !d.done) : i,
        o =
          e.number === L.totalWeeks &&
          ve.pending.some((d) => d.week > e.number);
      if (!t.length && !o) return "";
      const a = t.filter((d) => !d.done).length,
        r = a ? `${a} ${a === 1 ? "pendente" : "pendentes"}` : "Concluídas";
      return (
        (t.length
          ? `<details class="week-carry" data-carry-week="${e.start}"${I.has(e.start) ? " open" : ""}><summary>${k("clock")}<strong>Atividades trazidas para esta semana</strong><span>${r}</span>${k("down", "slot-chevron")}</summary>${O(t, `week:${e.number}`)}</details>`
          : "") +
        (o
          ? P(
              k("clock") + " Ver pendências das semanas seguintes",
              "nav",
              'data-view="overdue"',
              "small outline",
            )
          : "")
      );
    }
    function je() {
      const e = new Map();
      for (const t of ve.pending)
        (e.has(t.week) || e.set(t.week, []), e.get(t.week).push(t));
      const i = Array.from(ve.byWeek.values())
        .flat()
        .filter((t) => t.done);
      A("#main").innerHTML =
        ui(
          "Agenda de estudos",
          "Atrasados",
          "As tarefas que ficaram para trás aparecem aqui. Ao fechar uma semana, as pendências passam para a próxima semana aberta.",
          P(
            "Ver planejamento",
            "nav",
            'data-view="dashboard"',
            "small outline",
          ),
        ) +
        (e.size
          ? [...e.entries()]
              .sort(([t], [o]) => t - o)
              .map(
                ([t, o]) =>
                  `<section class="card overdue-week" data-overdue-week="${t}"><div class="section-head"><div><h2>Semana ${t} · ${b(o[0].start)} a ${b(c.addDays(o[0].start, 6))}</h2><p>${o.length} ${o.length === 1 ? "atividade pendente" : "atividades pendentes"}</p></div>${t <= L.totalWeeks ? P("Abrir semana", "open-week", `data-week="${t}"`, "small outline") : ""}</div>${O(o, `overdue:${t}`)}</section>`,
              )
              .join("")
          : '<div class="empty">Você está em dia. As atividades atrasadas aparecerão aqui.</div>') +
        (i.length
          ? `<details class="card overdue-archive"><summary>Atividades recuperadas · ${i.length}</summary>${O(i, "archive")}</details>`
          : "");
    }
    let S = null,
      _;
    function te() {
      (_?.observer.disconnect(), (_ = null));
    }
    function ke(e, i = 0) {
      return;
      const t = Number(e.dataset.week);
      (e.parentElement.setAttribute("style", W(t)),
        e.insertAdjacentHTML("afterbegin", globalThis.specimen(t - 1)),
        i &&
          e.firstElementChild.style.setProperty("--ink-mount-delay", i + "ms"));
    }
    function Ye(e, i) {
      return;
      te();
      const t = new IntersectionObserver(
        (o) => {
          const a = document.timeline.currentTime,
            r = a != null && i != null ? Math.min(0, i - a) : 0;
          for (const n of o) {
            const d = n.target;
            if (d.isConnected) {
              if (!n.isIntersecting) {
                d.firstElementChild?.matches("svg.specimen") &&
                  d.setAttribute("data-week-art-paused", "");
                continue;
              }
              (d.removeAttribute("data-week-art-paused"), ke(d, r));
            }
          }
        },
        { root: e, rootMargin: "0px 440px" },
      );
      _ = { strip: e, observer: t };
      for (const o of S.tabs) t.observe(o);
    }
    const ai = (e, i) =>
        `Semana ${e.number}, ${b(e.start)} a ${b(e.end)}${i.complete ? ", concluída" : ""}`,
      ci = (e, i) =>
        i.complete ? "Concluída" : e.spintest ? "Spintests" : e.phase;
    function Ti(e) {
      const i = "IntersectionObserver" in window;
      if (S?.plan !== L) {
        const o = document.createElement("template");
        o.innerHTML = `<nav class="week-strip" aria-label="Semanas do cronograma">${L.weeks
          .map((r) => {
            const n = li(r),
              d = r === e,
              m = !i || Math.abs(r.number - e.number) <= 4;
            return `<div class="week-tab-wrap"${m ? ` style="${W(r.number)}"` : ""}>
          <button type="button" class="week-tab${d ? " current" : ""}${n.complete ? " complete" : ""}" data-act="strip-week" data-week="${r.number}" aria-pressed="${d}" aria-label="${ai(r, n)}">
            <strong>Semana ${String(r.number).padStart(2, "0")}</strong><span>${b(r.start)}–${b(r.end)}</span><small>${ci(r, n)}</small>
          </button>
          ${Si(r, n.manual)}
        </div>`;
          })
          .join("")}</nav>`;
        const a = o.content.firstElementChild;
        S = {
          node: a,
          plan: L,
          tabs: [...a.querySelectorAll(".week-tab")],
          active: e.number,
          statistics: ge,
        };
        return;
      }
      const t = S;
      if (t.active !== e.number) {
        const o = t.tabs[t.active - 1],
          a = t.tabs[e.number - 1];
        if (
          (o.classList.remove("current"),
          o.setAttribute("aria-pressed", "false"),
          a.classList.add("current"),
          a.setAttribute("aria-pressed", "true"),
          (t.active = e.number),
          i)
        )
          for (const r of t.tabs.slice(Math.max(0, e.number - 5), e.number + 4))
            ke(r);
      }
      if (t.statistics !== ge) {
        for (const [o, a] of L.weeks.entries()) {
          const r = li(a),
            n = t.tabs[o];
          n.classList.contains("complete") !== r.complete &&
            (n.classList.toggle("complete", r.complete),
            (n.lastElementChild.textContent = ci(a, r)),
            n.setAttribute("aria-label", ai(a, r)));
          const d = n.parentElement.querySelector("[data-week-toggle]");
          (d.checked !== r.manual && (d.checked = r.manual),
            d.defaultChecked !== r.manual && (d.defaultChecked = r.manual));
        }
        t.statistics = ge;
      }
    }
    function qi(e, i, t) {
      const o = s.ui.calendarScope !== "day",
        a = [
          ...new Set(e.days.flatMap((p) => p.blocks.map((f) => f.subject))),
        ].sort((p, f) => p.localeCompare(f, "pt-BR")),
        r = a.includes(R) ? R : "",
        n = i.complete
          ? `<span class="pill green week-completed">${k("laurel")} Semana concluída</span>`
          : "",
        d = "<span data-week-strip-slot></span>",
        m = o
          ? ""
          : e.days
              .map((p, f) => {
                const { done: q, total: v } = ue(p),
                  H = !o && p.date === t.date,
                  be = p.outside
                    ? "Fora do plano"
                    : p.exam
                      ? "Prova"
                      : p.spin
                        ? "Spintest"
                        : p.holiday
                          ? "Carga reduzida"
                          : p.weekend
                            ? "Horário livre"
                            : `${c.duration(p.capacity || 0)} de estudo`;
                return `<button type="button" class="agenda-day${p.weekend ? " weekend" : ""}" data-act="day" data-date="${p.date}" ${p.outside ? "disabled" : ""} aria-pressed="${H}" aria-controls="agenda-content"><span class="agenda-day-name">${F[f].replace("-feira", "")}</span><strong class="agenda-day-date">${b(p.date)}${v && q === v ? k("check") : ""}</strong><span class="agenda-day-meta${p.spin || p.exam || p.holiday ? " special" : ""}">${be}</span>${v ? `<span class="day-progress" style="--p:${Q(q, v)}%" role="img" aria-label="${q} de ${v} concluídas"></span>` : ""}</button>`;
              })
              .join("");
      return `<section class="card week-panel weekboard" id="planejamento" aria-label="Cronograma semanal"><div class="week-head" style="${W(e.number)}"><div class="week-heading"><div class="date-title">Cronograma semanal <span class="atlas-week-number">${String(e.number).padStart(2, "0")} / ${L.totalWeeks}</span><small>${c.strDate(e.start)} a ${c.strDate(e.end)} · ${T(e.phase)} · <strong>${c.duration(e.capacity)} úteis</strong></small></div></div>
      <div class="week-actions">${n}${Si(e, i.manual, i.manual ? "Finalizada" : "Finalizar semana")}</div></div>
      <div class="week-strip-shell">${P(k("left"), "prev", (e.number === 1 ? "disabled " : "") + 'aria-label="Semana anterior"', "iconbtn")}${d}${P(k("right"), "next", (e.number === L.totalWeeks ? "disabled " : "") + 'aria-label="Próxima semana"', "iconbtn")}</div>
      <div class="agenda-toolbar"><div class="agenda-scopes" role="group" aria-label="Visualização do cronograma">${P("Semana inteira", "agenda-scope", `data-scope="week" aria-pressed="${o}"`, "small")}${P("Dia selecionado", "agenda-scope", `data-scope="day" aria-pressed="${!o}"`, "small")}</div><div class="calendar-tools">${o ? `<label class="atlas-filter">${k("book")}<select id="atlas-subject" aria-label="Filtrar blocos da semana por matéria"><option value="">Todas as matérias</option>${a.map((p) => `<option value="${D(p)}" ${p === r ? "selected" : ""}>${C(p)}</option>`).join("")}</select></label>` : ""}${o ? P(s.ui.calendarTasks ? "Recolher atividades" : "Mostrar atividades", "calendar-tasks", "", "small outline") : ""}${P(s.ui.hideDone ? "Mostrar tudo" : "Só pendentes", "hide-done", `aria-pressed="${s.ui.hideDone}"`, "small outline")}</div></div>
      ${o ? "" : `<nav class="day-picker" aria-label="Dias da semana">${m}</nav>`}
      <div class="agenda-content" id="agenda-content">${y(e)}${o ? `<div class="week-calendar" aria-label="Sete dias da semana">${e.days.map((p) => J(p, r)).join("")}</div>` : ye(t, !0)}</div>
      <div class="week-footer"><div><div class="statusline board-status"><span>${i.done} de ${i.total} atividades concluídas</span><strong class="${i.allTasksDone ? "completed-text" : ""}">${i.percent}%</strong></div>${Ee(i.percent, i.allTasksDone ? "var(--green)" : void 0)}</div>
      ${P("Legenda de incidência", "incidence-info", "", "legend-btn")}</div></section>`;
    }
    function ei(e, i = "day") {
      const t = c.isDone(e, s),
        o = Se(e),
        a = Oe(o),
        r = i === "calendar",
        n = (i === "day" || r || i === "carry") && e.kind === "course",
        d = n ? de.taskName(e) : e.title,
        m = e.type === "Aula" ? "Assistir aula" : "Resolver lista",
        f =
          e.kind === "course" && e.total !== e.minutes
            ? `${e.type === "Aula" ? "Minutos" : "Trecho"} ${e.offset}–${e.offset + e.minutes} de ${e.total}`
            : "",
        q = i === "day" ? de.instruction(e) : "",
        v =
          e.kind === "course"
            ? `<span class="typechip">${m}</span>${n ? "" : `<span>${C(e.detail)}</span>`}${f ? `<span>${f}</span>` : ""}${o ? `<span title="${D(o.text)}">${C(n ? `${o.phase} ${o.hits}/${o.total}` : o.text)}</span>` : ""}${q ? `<small class="task-guide">${C(q)}</small>` : ""}`
            : !r && e.detail !== "Atividade fora da Discursivas"
              ? `<span>${C(e.detail)}</span>`
              : "",
        H =
          e.kind === "course"
            ? `data-task="${e.taskId}" data-start="${e.offset}" data-end="${e.offset + e.minutes}"`
            : "",
        be =
          e.kind === "course" && i === "day"
            ? `<button type="button" class="action-mini" data-act="defer" data-unit="${D(e.unit)}" title="Remanejar aula e lista" aria-label="Remanejar ${D(e.title)}">${k("move")}</button>`
            : !r && e.kind === "custom"
              ? `<button type="button" class="action-mini" data-act="delete-custom" data-id="${D(e.id)}" title="Remover tarefa personalizada">${k("trash")}</button>`
              : "";
      return `<div class="taskrow ${t ? "done" : ""}" style="--tint:${N(e.subject).color}"><label class="task-main">${Qi(e, t, H)}<span class="task-text"><strong class="${a ? "rated-title" : ""}">${a}<span>${C(d)}</span></strong>${v ? `<span class="detail">${v}</span>` : ""}</span></label>${!r && e.minutes != null ? `<span class="task-time">${c.duration(e.minutes)}</span>` : ""}${be}</div>`;
    }
    function vi(e, i) {
      const t = ee(e.tasks),
        o = fe(t);
      if (!o.length) return "";
      const a =
        e.label === "Spintest"
          ? P(
              k("bolt") + " Abrir Spintest",
              "spin-open",
              `data-cycle="${D(i.spin?.cycleId)}"`,
              "small gold-btn",
            )
          : e.subject === "Banco de questões"
            ? `<a class="btn small outline" href="https://app.discursivas.com.br/" target="_blank" rel="noopener">${k("book")} Abrir Discursivas</a>`
            : ["Literatura", "Redação"].includes(e.subject)
              ? `<a class="btn small outline" href="https://www.revista.vestibular.uerj.br/questao/" target="_blank" rel="noopener">${k("book")} Provas anteriores</a>`
              : "";
      return `<section class="block" data-subject="${D(e.subject)}" style="--tint:${N(e.subject).color}"><div class="block-head">${Ge(e.subject, "small")}<div class="block-title"><h3>${C(e.subject)}</h3><div class="minor">${C(e.label)}</div></div>${e.minutes ? `<span class="block-meta">${k("clock")} ${C(e.interval.replace(" / ", " e "))}</span>` : ""}${M(e.id, e.subject, t)}</div><div class="task-list">${o.map((r) => ei(r)).join("")}</div>${a ? `<div class="block-link">${a}</div>` : ""}</section>`;
    }
    function ye(e, i) {
      const t = ue(e),
        o = s.settings,
        a = `${F[c.weekday(e.date)]}, ${c.strDate(e.date)}`,
        r = e.exam
          ? "Dia de prova"
          : e.weekend
            ? "Horário flexível"
            : `${c.duration(e.capacity || 0)} de estudo planejado`,
        n = e.spin
          ? `Spintest de ${e.spin.subject} · Ciclo ${e.spin.cycle}`
          : e.holiday
            ? e.holiday
            : e.revision
              ? "Revisão final"
              : null,
        d = E(e),
        m = o.startHour * 60,
        p = o.resumeHour * 60,
        f = m + Math.min(e.capacity || 0, 240),
        q = p + Math.max(0, (e.capacity || 0) - 240),
        v = c.time(p),
        H =
          e.weekend || e.exam
            ? []
            : [
                {
                  title: "Manhã",
                  icon: "sun",
                  time: c.time(m) + "–" + c.time(f),
                  blocks: d.filter((K) => K.start < 240),
                },
                {
                  title: "Tarde",
                  icon: "clock",
                  time: v + "–" + c.time(q),
                  blocks: d.filter((K) => K.start >= 240),
                },
              ],
        be = H.length
          ? d.find(({ block: K, start: Ne }) => Ne < 240 && K.end > 240)?.block
          : null,
        Me = H.filter((K) => K.blocks.length || (K.title === "Tarde" && be))
          .map((K) => {
            const Ne =
              K.title === "Tarde" && be
                ? `<div class="agenda-continuation">${C(be.subject)} continua às ${v}. O checklist está no bloco da manhã.</div>`
                : "";
            return `<section class="agenda-period"><header class="period-heading"><h3>${k(K.icon)} ${K.title}</h3><span>${K.time}</span></header>${Ne}<div class="agenda-blocks">${K.blocks.map(({ block: Gt }) => vi(Gt, e)).join("")}</div></section>`;
          })
          .join(""),
        hi = d.length
          ? H.length
            ? Me
            : d.map(({ block: K }) => vi(K, e)).join("")
          : `<div class="empty agenda-empty">${t.total ? "Todas as atividades do dia estão concluídas." : e.tasks?.some((K) => ve.moved.has(K.id)) ? "As pendências deste dia foram transferidas para outra semana." : "Nenhuma atividade planejada para este dia."}</div>`,
        pi = i
          ? `<details class="agenda-note"><summary>${k("quill")} Notas do dia</summary><textarea id="dailyNote" placeholder="O que aprendi hoje? Quais dúvidas devo revisar?" aria-label="Anotações do dia">${C(s.notes[e.date] || "")}</textarea></details>`
          : "",
        Ai = e.tasks?.some((K) => K.kind === "sim")
          ? `<p class="agenda-tip">${c.weekday(e.date) === 6 ? "Com pouco tempo, faça o nível 1, corrija e esboce a redação." : "Com pouco tempo, faça o nível 1 e corrija. A lista extra é opcional."}</p>`
          : "";
      return `<section class="agenda-panel" aria-labelledby="agenda-${e.date}"><header class="agenda-date"><div><h2 id="agenda-${e.date}">${a}</h2><p>${r}${n ? ` · ${C(n)}` : ""}</p></div><div class="agenda-date-actions"><span class="day-count">${t.done} de ${t.total} concluídas</span>${i ? P("Concluir dia", "complete-day", t.done === t.total ? "disabled" : "", "small outline") : ""}</div></header>${Ai}<div class="schedule agenda-schedule${H.length && Me ? " with-periods" : ""}">${hi}</div>${pi}</section>`;
    }
    function ji(e, i, t, o, ct0, vz) {
      const a = ue(i),
        r = ee(i.tasks).find((v) => !c.isDone(v, s)),
        n = L.spin.find(
          (v) =>
            v.sunday >= i.date &&
            c.spinSubjects.some(([H]) => ze(v.id + "-" + H) < Be),
        ),
        d = e.days.flatMap((v) =>
          (v.blocks || [])
            .filter((H) => H.label === "Simulado semanal")
            .map((H) => ({ date: v.date, subject: H.subject })),
        ),
        m = e.days.map((v) => (v.outside ? { done: 0, total: 0 } : ue(v))),
        p = Math.max(1, ...m.map((v) => v.total)),
        f = e.days
          .map((v, H) => {
            const { done: be, total: Me } = m[H],
              hi =
                F[H] +
                ", " +
                b(v.date) +
                ": " +
                be +
                " de " +
                Me +
                " atividades concluídas";
            return `<button type="button" class="hist-day calendar-open-day" data-act="day" data-date="${v.date}" ${v.outside ? "disabled" : ""} aria-label="${D(hi)}" data-tip-v="${be} de ${Me} feitas" data-tip-l="${D(F[H] + ", " + b(v.date))}" style="--d:${H}">
        <span class="hist-num">${Me}</span><span class="hist-well"><i style="height:${(100 * Me) / p}%"><b style="height:${Me ? (100 * be) / Me : 0}%"></b></i></span><span>${F[H].slice(0, 3)}</span></button>`;
          })
          .join(""),
        q = (v, H) =>
          `<button class="atlas-exam calendar-open-day" data-act="day" data-date="${v}"><time>${b(v)}</time><span>${C(H)}</span>${k("right")}</button>`;
      const hr = new Date().getHours(),
        sd = hr < 5 ? "Boa noite" : hr < 12 ? "Bom dia" : hr < 18 ? "Boa tarde" : "Boa noite",
        cd = ct0 || { days: 0, label: "EQ1", date: s.settings.eq1 },
        pend = a.total - a.done;
      return `<section class="atlas-front" aria-label="Painel de estudos"><header class="mica-cover hero">
      <div class="hero-art" aria-hidden="true"></div>
      <div class="mica-copy"><span class="mica-course"><i class="live-dot" aria-hidden="true"></i>Semana ${String(e.number).padStart(2, "0")} de ${L.totalWeeks} · ${T(e.phase)}</span><h1>${sd}, <span class="hero-name">Pedro</span></h1>
      <p><strong>${c.strDate(e.start)} a ${c.strDate(e.end)}</strong><span>${t.done} de ${t.total} atividades da semana concluídas</span></p>
      <div class="hero-actions"><a class="btn primary" href="#planejamento">${k("calendar")} Ver cronograma</a><button type="button" class="btn glass" data-act="add">${k("plus")} Nova tarefa</button></div></div>
      <div class="hero-count" role="img" aria-label="${cd.days} dias até o ${cd.label}"><span class="count-num" data-count="${cd.days}">${cd.days}</span><span class="count-unit">dias até o ${cd.label}</span><small>${b(cd.date)} · data de referência</small></div></header>
      <div class="atlas-instruments" role="region" aria-label="Indicadores da agenda">
      <button class="atlas-tile atlas-next calendar-open-day spot" data-act="day" data-date="${i.date}">
      <span class="tile-name">${Pe("calendario")} ${i.date === x() ? "Hoje" : "Dia selecionado"} <b class="tile-go">${k("right")}</b></span><strong class="next-day">${F[c.weekday(i.date)]}</strong>
      <span class="next-date">${b(i.date)} · ${a.total ? `${a.total} atividades` : "sem atividades"}</span>
      <span class="daily-load" aria-hidden="true"><i style="--p:${Q(a.done, a.total)}%"></i></span>
      <span class="daily-counts"><span><b>${a.done}</b> feitas</span><span><b>${pend}</b> ${pend === 1 ? "pendente" : "pendentes"}</span></span><small class="next-up">${r ? `<em>A seguir</em>${C(de.taskName(r))}` : a.total ? "<em>Pronto</em>Dia concluído" : "<em>Livre</em>Dia sem atividades"}</small></button>
      <div class="notch-wrap atlas-progress"><i class="notch-shadow" aria-hidden="true"><i></i></i><section class="atlas-tile notch spot"><h2 class="tile-name">${Pe("dados")} Progresso semanal</h2>
      <div class="dial-line"><div class="atlas-dial ring big" style="--fraction:${t.percent}%"><span><strong>${t.percent}</strong><small>%</small></span></div>
      <div class="dial-legend"><span class="lg done"><b>${t.done}</b> feitas</span><span class="lg todo"><b>${t.total - t.done}</b> restantes</span>${t.complete ? `<span class="pill green">${k("laurel")} Semana concluída</span>` : ""}</div></div></section><button type="button" class="notch-go" data-act="nav" data-view="weeks" aria-label="Abrir trilha anual">${k("right")}</button></div>
      <div class="notch-wrap top atlas-trend"><i class="notch-shadow" aria-hidden="true"><i></i></i><section class="atlas-tile notch spot"><h2 class="tile-name">${Pe("dados")} Ritmo do ano <small class="tile-sub">% concluída por semana</small></h2>${vz?.trend || ""}</section><button type="button" class="notch-go" data-act="nav" data-view="performance" aria-label="Ver desempenho completo">${k("right")}</button></div>
      <section class="atlas-tile atlas-mix spot"><h2 class="tile-name">${Pe("tempo")} Carga da semana</h2>${vz?.donut || ""}</section>
      <section class="atlas-tile atlas-volume spot"><h2 class="tile-name">${Pe("dados")} Atividades por dia</h2>
      <div class="atlas-hist">${f}</div><small class="hist-legend"><i class="lg-all"></i>Planejadas <i class="lg-done"></i>Feitas</small></section>
      <section class="atlas-tile atlas-tests spot"><h2 class="tile-name">${Pe("prova")} Simulados da semana</h2>
      <div class="tests-list">${d.map((v) => q(v.date, v.subject)).join("") || `<p class="tests-empty">${e.spintest ? "Semana de Spintest" : "Sem simulado previsto"}</p>`}</div>
      ${n ? `<button class="atlas-spin" data-act="spin-open" data-cycle="${D(n.id)}">${k("bolt")}<span>Spintest · ${b(n.saturday)} e ${b(n.sunday)}</span>${k("right")}</button>` : ""}</section>
      ${o}</div><nav class="study-shortcuts" aria-label="Atalhos de estudo">
      <button type="button" data-act="nav" data-view="overdue">${oi(k("clock"))}<span>Pendências</span>${k("right")}</button>
      <button type="button" data-act="nav" data-view="performance">${oi(k("chart"))}<span>Desempenho</span>${k("right")}</button>
      <button type="button" data-act="calendar-export">${oi(k("calendar"))}<span>Calendário</span>${k("right")}</button>
      </nav></section>`;
    }
    let ii = null,
      We = null;
    function Re(e) {
      const i = S.node,
        t = i.querySelector(".week-tab.current"),
        o = e.querySelector(".day-picker"),
        a = o?.querySelector('[aria-pressed="true"]'),
        n =
          (S.centeredWeek !== S.active || S.centeredWidth !== i.clientWidth) &&
          t
            ? t.parentElement.offsetLeft - (i.clientWidth - t.clientWidth) / 2
            : null,
        d = a ? a.offsetLeft - (o.clientWidth - a.clientWidth) / 2 : null;
      (n !== null &&
        ((S.centeredWeek = S.active),
        (S.centeredWidth = i.clientWidth),
        (i.scrollLeft = n)),
        d !== null && (o.scrollLeft = d));
    }
    function Qe(e, i) {
      e.isEqualNode(i) || e.replaceWith(i);
    }
    function Ve(e, i) {
      if (!e.isEqualNode(i)) {
        if (e.nodeType === Node.TEXT_NODE && i.nodeType === Node.TEXT_NODE) {
          e.data = i.data;
          return;
        }
        if (
          e.nodeType !== Node.ELEMENT_NODE ||
          e.nodeName !== i.nodeName ||
          e.childNodes.length !== i.childNodes.length
        ) {
          e.replaceWith(i);
          return;
        }
        for (const t of e.getAttributeNames())
          t !== "data-card-hover" &&
            t !== "data-light-active" &&
            !i.hasAttribute(t) &&
            e.removeAttribute(t);
        for (const { name: t, value: o } of i.attributes)
          e.getAttribute(t) !== o && e.setAttribute(t, o);
        for (let t = e.childNodes.length - 1; t >= 0; t--)
          Ve(e.childNodes[t], i.childNodes[t]);
      }
    }
    function Di(e, i) {
      const t = e.firstElementChild,
        o = i.firstElementChild;
      if (
        e.dataset.subject !== i.dataset.subject ||
        t.open !== o.open ||
        t.hasAttribute("data-expanding") ||
        e.children.length !== i.children.length
      ) {
        Qe(e, i);
        return;
      }
      if (
        (t.dataset.slot !== o.dataset.slot && (t.dataset.slot = o.dataset.slot),
        Qe(t.firstElementChild, o.firstElementChild),
        Qe(t.lastElementChild, o.lastElementChild),
        e.children.length > 1)
      ) {
        const a = e.lastElementChild,
          r = i.lastElementChild;
        Ve(a, r);
        const n = a.querySelector("input");
        ((n.checked = n.defaultChecked),
          (n.indeterminate = n.dataset.partial === "true"));
      }
    }
    function gt(e, i) {
      if (e.children.length !== i.children.length) {
        Qe(e, i);
        return;
      }
      for (const [t, o] of [...i.children].entries()) {
        const a = e.children[t];
        if (
          !a.matches(".calendar-band") ||
          !o.matches(".calendar-band") ||
          a.children.length !== o.children.length
        ) {
          Qe(a, o);
          continue;
        }
        for (const [r, n] of [...o.children].entries()) {
          const d = a.children[r];
          d.matches(".calendar-block") && n.matches(".calendar-block")
            ? Di(d, n)
            : Qe(d, n);
        }
      }
    }
    function kt(e, i) {
      if (e.isEqualNode(i)) return;
      const t = e.lastElementChild,
        o = i.lastElementChild;
      if (
        !t.matches(".week-calendar") ||
        !o.matches(".week-calendar") ||
        e.children.length !== i.children.length
      ) {
        e.replaceChildren(...i.childNodes);
        return;
      }
      const a = [...i.children].slice(0, -1);
      for (const [r, n] of a.entries()) Qe(e.children[r], n);
      for (const [r, n] of [...t.children].entries()) {
        const d = o.children[r];
        for (const m of ["class", "data-selected", "aria-labelledby"]) {
          const p = d.getAttribute(m);
          n.getAttribute(m) !== p && n.setAttribute(m, p);
        }
        (Ve(n.firstElementChild, d.firstElementChild),
          gt(n.lastElementChild, d.lastElementChild));
      }
    }
    function bt(e, i, t, o) {
      const a = document.createElement("template");
      a.innerHTML = t + o;
      const [r, n] = a.content.children;
      (Ve(e.querySelector(".mica-copy"), r.querySelector(".mica-copy")),
        Ve(e.querySelector(".hero-count"), r.querySelector(".hero-count")));
      const d = e.querySelector(".atlas-instruments").children,
        m = [...r.querySelector(".atlas-instruments").children];
      for (let v = d.length - 1; v >= 0; v--) Ve(d[v], m[v]);
      for (const v of [".week-head", ".agenda-toolbar", ".week-footer"])
        Qe(i.querySelector(v), n.querySelector(v));
      kt(
        i.querySelector(".agenda-content"),
        n.querySelector(".agenda-content"),
      );
      for (const v of ["prev", "next"]) {
        const H = `[data-act="${v}"]`,
          be = i.querySelector(H),
          Me = n.querySelector(H).disabled;
        be.disabled !== Me && (be.disabled = Me);
      }
      const p = i.querySelector(".day-picker"),
        f = n.querySelector(".day-picker");
      p && f
        ? Qe(p, f)
        : p
          ? p.remove()
          : f && i.querySelector(".agenda-content").before(f);
      const q = i.querySelector(".week-strip");
      q !== S.node && q.replaceWith(S.node);
    }
    function Vt() {
      const td = x();
      let cur = 1;
      const wk = L.weeks.map((w) => {
        const all = w.tasks || [],
          dn = all.filter((q) => c.isDone(q, s)).length,
          fut = w.start > td;
        fut || (cur = w.number);
        return { n: w.number, pct: Q(dn, all.length), done: dn, total: all.length, range: b(w.start) + " a " + b(w.end), future: fut };
      });
      return { wk, cur };
    }
    function Vz(t) {
      const FC = window.FallCharts;
      if (!FC) return null;
      const { wk, cur } = Vt();
      return {
        trend: FC.trend(wk, cur, { id: "d" }),
        donut: FC.donut(ee(t.days.flatMap((d) => d.tasks || [])).map((q) => ({ subject: q.subject, minutes: q.minutes }))),
      };
    }
    function Et(e) {
      const i = h(),
        t = g(),
        o = li(t),
        a = s.settings,
        r = G.modules.filter((K) => c.moduleStatus(G, s, K).complete).length,
        n = t.days.flatMap((K) =>
          K.blocks.filter((Ne) => Ne.minutes > 0).flatMap((Ne) => Ne.tasks),
        ),
        d = ee(n).reduce((K, Ne) => K + c.taskCompletedMinutes(Ne, s), 0),
        m =
          i.date <= a.eq1
            ? ["EQ1", a.eq1]
            : i.date <= a.eq2 && a.result !== "A"
              ? ["EQ2", a.eq2]
              : ["Discursivo", a.ed],
        p = Math.max(0, c.diff(m[1], i.date)),
        f = `${Ke("Atividades da semana", o.done + "<span>/" + o.total + "</span>", o.percent + "% realizadas", "checklist", "#ba9bff", o.percent, !0)}${Ke("Carga dos dias úteis", c.duration(t.capacity), c.duration(d) + " concluídas na grade", "clock", "#61d5f7", Q(d, t.capacity), !0)}${Ke("Pendências", ve.pending.length + "<span> atividades</span>", ve.pending.length ? "Para recuperar" : "Tudo em dia", "bolt", "#ffd078", null, !0)}${Ke("Módulos concluídos", r + "<span>/" + G.modules.length + "</span>", "Do catálogo completo", "laurel", "#65e4b1", Q(r, G.modules.length), !0)}`;
      Ti(t);
      const q = A("#main"),
        v = ji(t, i, o, f, { days: p, label: m[0], date: m[1] }, Vz(t)),
        H = qi(t, o, i),
        be = q.lastElementChild;
      (be?.id === "planejamento"
        ? bt(q.firstElementChild, be, v, H)
        : e &&
            We?.markup === H &&
            We.strip === S.node &&
            !We.node.querySelector("[data-expanding]")
          ? ((q.innerHTML = v), q.append(We.node))
          : ((q.innerHTML = v + H),
            q.querySelector("[data-week-strip-slot]").replaceWith(S.node)),
        (We = { node: q.lastElementChild, markup: H, strip: S.node }));
      const Me = S.node,
        hi = document.timeline.currentTime,
        pi = Me.closest("#planejamento");
      if ((ut(pi), !("IntersectionObserver" in window))) {
        Re(pi);
        return;
      }
      const Ai = new IntersectionObserver(
        (K) => {
          K.some((Ne) => Ne.isIntersecting) &&
            (Ai.disconnect(), pi.isConnected && (Re(pi), Ye(Me, hi)));
        },
        { rootMargin: "240px 0px" },
      );
      ((ii = Ai), Ai.observe(pi.querySelector(".week-strip-shell")));
    }
    function Yi(e) {
      return e
        .map((i) => {
          const t = c.moduleStatus(G, s, i);
          return `<div class="module-mini-row"><button type="button" class="tiny-check ${t.complete ? "checked" : ""}" data-act="module-check" data-id="${D(i.id)}" aria-pressed="${t.complete}" aria-label="Concluir módulo ${D(i.name)}">${k("check")}</button><button type="button" data-act="module-detail" data-id="${D(i.id)}">${C(i.name)}</button><span class="mini-status">${t.missing ? "*" : t.done + "/" + t.total}</span></div>`;
        })
        .join("");
    }
    let et, it;
    function vt(e) {
      it = e?.id;
      const i = e && e.saturday,
        t = `<section class="card rail-box"><div class="rail-title">${Pe("modulos")}<div><h2>Central de módulos</h2><p>Seu conhecimento, em evolução</p></div></div><div class="greek-key"></div>
      ${c.SUBS.map((a) => {
        const r = xi(a),
          n = Ue === a;
        return `<div class="subject-card" style="--tint:${N(a).color}"><button type="button" class="subject-toggle" data-act="rail-sub" data-sub="${a}" aria-expanded="${n}">${Ge(a, "small")}<span class="subject-title"><strong>${a}</strong><small>${r.modDone}/${r.mods.length} módulos</small></span><span class="pct">${r.p}%</span>${k("right", "chev")}</button>${Ee(r.p, N(a).color)}
        <div class="module-fold"${n ? "" : " inert"}><div class="module-clip"><div class="module-mini">${n ? Yi(r.mods) : ""}</div></div></div></div>`;
      }).join("")}
      ${P(k("book") + " Ver todos os módulos", "nav", 'data-view="modules"', "small outline")}</section>
      <section class="card rail-box next-test"><div class="eyebrow">${k("bolt")} A cada quatro semanas</div><h3>${Pe("prova")}${e ? "Spintests · Ciclo " + e.cycle : "Spintests"}</h3><p>${i ? b(e.saturday) + " e " + b(e.sunday) + " · um por matéria" : "Nenhum ciclo completo no período."}</p>${e ? `<div class="mini-tests">${c.spinSubjects.map(([a, r]) => `<div class="mini-test">${Ge(r, "small")}<div><strong>${r === "Biologia" ? "Bio" : r}</strong><span>${ze(e.id + "-" + a)}/${Be} etapas</span></div></div>`).join("")}</div>` : ""}${P("Ver Spintests", "spin-open", `data-cycle="${e?.id || ""}"`, "gold-btn small")}</section>`,
        o = A("#rail");
      t !== et && ((o.innerHTML = t), (et = t));
    }
    const tt = {
      weeks: "calendario",
      modules: "modulos",
      overdue: "tempo",
      spin: "prova",
      performance: "dados",
      settings: "ajustes",
    };
    function Pe(e) {
      const i = {
        calendario: "calendar",
        dados: "chart",
        prova: "bolt",
        modulos: "book",
        concluido: "check",
        tempo: "clock",
        ajustes: "settings",
      }[e];
      return `<span class="study-mini" data-mini="${e}" aria-hidden="true">${k(i || "spark")}</span>`;
    }
    function ui(e, i, t, o = "") {
      return `<div class="page-title">${Pe(tt[s.ui.view])}<div><div class="eyebrow">${e}</div><h1>${i}</h1><p>${t}</p></div>${o}</div>`;
    }
    const fi = { weeks: "all", modules: "all" };
    function ri(e) {
      return e.complete ? "done" : e.started || e.done ? "started" : "new";
    }
    function Ii(e, i) {
      return e === "done"
        ? i === "weeks"
          ? "Concluída"
          : "Concluído"
        : e === "started"
          ? "Em andamento"
          : "A começar";
    }
    const Gi = '<i class="progress-mark" aria-hidden="true"></i>';
    function Ci(e, i) {
      const t = ri(e);
      return `<span class="study-state" data-state="${t}">${Gi}${Ii(t, i)}</span>`;
    }
    function Ri(e, i, t) {
      const o = [
          ["all", e === "weeks" ? "Todas" : "Todos"],
          ["new", "A começar"],
          ["started", "Em andamento"],
          ["done", e === "weeks" ? "Concluídas" : "Concluídos"],
        ],
        a = { all: i.length, new: 0, started: 0, done: 0 };
      let r = 0;
      for (const d of i) (a[ri(d)]++, (r += d.total));
      const n = o.map(([d, m]) => {
        const p = a[d],
          f =
            d === "all"
              ? r +
                (e === "modules"
                  ? " atividades catalogadas"
                  : " atividades planejadas")
              : `${Q(p, i.length)}% dos itens nesta seleção`;
        return {
          id: d,
          label: m,
          count: p,
          detail: f,
          pressed: String(fi[e] === d),
        };
      });
      if (t) {
        for (const [d, { count: m, detail: p, pressed: f }] of n.entries()) {
          const q = t.children[d],
            v = q.querySelector("strong"),
            H = q.querySelector("small");
          (v.textContent !== String(m) && (v.textContent = m),
            H.textContent !== p && (H.textContent = p),
            q.getAttribute("aria-pressed") !== f &&
              q.setAttribute("aria-pressed", f));
        }
        return;
      }
      return `<div class="progress-index" role="group" aria-label="Filtrar por progresso">${n
        .map(({ id: d, label: m, count: p, detail: f, pressed: q }) => {
          const v = {
              all: tt[e],
              new: "calendario",
              started: "tempo",
              done: "concluido",
            }[d],
            H = e === "weeks" ? "semanas" : "módulos";
          return `<button data-act="status-filter" data-view="${e}" data-filter="${d}" data-state="${d}" aria-pressed="${q}">${Pe(v)}<strong>${p}</strong><span>${d === "all" ? (e === "weeks" ? "Todas as " : "Todos os ") + H : Gi + m}</span><small>${f}</small></button>`;
        })
        .join("")}</div>`;
    }
    function ft(e) {
      const i = e
        .map(({ w: t, z: o }) => {
          const a = t.number === s.ui.week,
            r = `Semana ${t.number}, ${b(t.start)} a ${b(t.end)}, ${o.done} de ${o.total} tarefas feitas · ${Ii(ri(o), "weeks")}`;
          return `<button type="button" data-act="open-week" data-week="${t.number}" data-state="${ri(o)}" aria-current="${a ? "step" : "false"}" aria-label="${D(r)}" title="${D(r)}">${Gi}${String(t.number).padStart(2, "0")}</button>`;
        })
        .join("");
      return `<section class="annual-map" aria-label="Mapa das semanas"><header><h2>Mapa das semanas</h2><div class="map-key">${["new", "started", "done"].map((t) => `<span data-state="${t}">${Gi}${Ii(t, "weeks")}</span>`).join("")}</div></header><div class="map-cells">${i}</div></section>`;
    }
    function Pi() {
      const e = L.weeks.map((o) => ({ w: o, z: li(o) })),
        i = e.filter(({ w: o }) => gi === "all" || o.phase === gi),
        t = [
          ["all", "Todas as semanas"],
          ["EQ1", "EQ1"],
          ["EQ2", "EQ2 / contingência"],
          ["ED", "Discursivo"],
        ];
      A("#main").innerHTML =
        ui(
          "Planejamento",
          "Trilha anual",
          "Escolha qualquer semana, acompanhe os seus marcos e abra o checklist do dia.",
          P(
            k("calendar") + " Ir ao meu dia",
            "nav",
            'data-view="dashboard"',
            "primary small",
          ),
        ) +
        `${ft(e)}<section class="card section-card"><h2>Marcos da jornada</h2><div class="phase-roadmap"><div class="milestone"><strong>1º EQ</strong><div class="date">${Y(s.settings.eq1)}</div><p>Conceito A · meta de 47–50 acertos</p></div><div class="milestone"><strong>2º EQ</strong><div class="date">${s.settings.result === "A" ? "Dispensado" : Y(s.settings.eq2)}</div><p>${s.settings.result === "A" ? "Foco integral no Discursivo" : "Apenas se ainda não houver A"}</p></div><div class="milestone"><strong>Discursivo</strong><div class="date">${Y(s.settings.ed)}</div><p>Bio · Química · Redação</p></div></div><p class="muted">Datas provisórias editáveis em Configurações. As duas semanas finais de cada fase são para revisão.</p></section>
      <div class="filters"><div class="filter-tabs">${t.map(([o, a]) => `<button class="filter-tab ${gi === o ? "active" : ""}" data-act="week-filter" data-filter="${o}">${a}</button>`).join("")}</div></div>
      ${Ri(
        "weeks",
        i.map((o) => o.z),
      )}<div class="week-grid">${
        i
          .filter(({ z: o }) => fi.weeks === "all" || ri(o) === fi.weeks)
          .map(
            ({ w: o, z: a }) =>
              `<article class="week-card" data-state="${ri(a)}"><button type="button" class="week-cell ${o.number === s.ui.week ? "focused" : ""}" data-act="open-week" data-week="${o.number}"><div class="upper">${Pe("calendario")}<strong>Semana ${String(o.number).padStart(2, "0")}</strong></div>${Ci(a, "weeks")}<span class="range">${b(o.start)} – ${b(o.end)} · ${o.spintest ? "Spintests" : o.phase}</span><span class="little">${a.done} feitas · ${a.total - a.done} pendentes</span>${Ee(a.percent, "var(--state-accent)")}<div class="statusline"><span>${o.holiday.length ? "Feriado • carga reduzida" : o.days.some((r) => r.exam) ? "Semana de prova" : "Progresso"}</span><strong>${a.percent}%</strong></div></button>${Si(o, a.manual)}</article>`,
          )
          .join("") || '<p class="empty">Nenhuma semana nesta seleção.</p>'
      }</div>`;
    }
    const ot = new WeakMap(),
      at = (e) =>
        e
          .normalize("NFD")
          .replace(/\p{Diacritic}/gu, "")
          .toLocaleLowerCase("pt-BR");
    function yt(e, i) {
      if (!i) return !0;
      let t = ot.get(e);
      return (
        t ||
          ((t = [e.name, ...c.moduleLessons(G, e).map((o) => o.title)].map(at)),
          ot.set(e, t)),
        t.some((o) => o.includes(i))
      );
    }
    function ht(e) {
      const i = [0, 0, 0];
      let t = 0;
      for (const o of e)
        (o.tier >= 0 && o.tier <= 2 && i[o.tier]++, (t += o.minutes));
      return { pre: i[0], post: i[1], reserve: i[2], minutes: t };
    }
    const rt = new WeakMap();
    function Bi() {
      const e = at(mi.trim()),
        i = G.modules.filter(
          (d) => (Ze === "Todas" || d.subject === Ze) && yt(d, e),
        ),
        t = i.map((d) => c.moduleStatus(G, s, d)),
        o = A("#main");
      if (o.querySelector("#moduleSearch")) {
        const d = o.querySelector(".filters .pill"),
          m = `${i.length} módulos`;
        d.textContent !== m && (d.textContent = m);
        for (const p of o.querySelectorAll("[data-act=module-filter]"))
          p.classList.toggle("active", p.dataset.sub === Ze);
        Ri("modules", t, o.querySelector(".progress-index"));
      } else {
        const d = ["Todas", ...c.SUBS];
        o.innerHTML =
          ui(
            "Conteúdos",
            "Central de módulos",
            "Aulas e listas reais da Discursivas. Marque cada atividade ou conclua o módulo inteiro.",
          ) +
          `<div class="notice">${k("info")}<div><strong>93 módulos catalogados · 766 atividades coletadas</strong><p>Existem 26 aulas previstas que não apareciam no DayByDay salvo. Os módulos afetados são sinalizados; os títulos não foram inventados.</p></div></div><div class="filters"><input type="search" id="moduleSearch" value="${D(mi)}" placeholder="Buscar módulo ou nome de aula…" aria-label="Buscar módulos"><span class="pill">${i.length} módulos</span></div>
      <div class="filter-tabs" style="margin-bottom:13px">${d.map((m) => `<button class="filter-tab ${Ze === m ? "active" : ""}" style="--tint:${N(m).color}" data-act="module-filter" data-sub="${m}">${m !== "Todas" ? k(N(m).icon) : ""}${m}</button>`).join("")}</div>${Ri("modules", t)}<div class="module-grid"></div>`;
      }
      let a = 0;
      const r =
          i
            .map((d, m) => {
              const p = t[m];
              if (fi.modules !== "all" && ri(p) !== fi.modules) return "";
              a++;
              const f = ht(p.rows);
              return `<article class="card modulecard${p.missing ? " has-note" : ""}" data-state="${ri(p)}" style="--tint:${N(d.subject).color}"><div class="modulehead">${Ge(d.subject)}<div><small>${C(d.subject)} · Conteúdo</small><h3>${C(d.name)}</h3>${Ci(p, "modules")}</div></div><div class="module-stat"><span>${p.done}/${p.total} atividades${p.missing ? " catalogadas" : ""}</span><small>${c.duration(f.minutes)}</small></div>${Ee(p.percent, "var(--state-accent)")}<div class="planned-label">EQ1: ${f.pre} · depois: ${f.post} · reserva: ${f.reserve}</div>${p.missing ? `<span class="pill gold">${d.expected - d.found} aula(s) não coletada(s)</span>` : ""}<div class="moduleactions">${P("Ver aulas", "module-detail", `data-id="${D(d.id)}"`, "small outline")}${P(k("check") + (p.complete ? " Desmarcar" : " Concluir"), "module-check", `data-id="${D(d.id)}"`, p.complete ? "small" : "small primary")}</div></article>`;
            })
            .join("") || '<div class="empty">Nenhum módulo encontrado.</div>',
        n = o.querySelector(".module-grid");
      (n.classList.toggle("long-grid", a >= 24),
        rt.get(n) !== r && ((n.innerHTML = r), rt.set(n, r)));
    }
    function Ni(e, i) {
      const t = s.scores[e];
      return t && typeof t == "object" ? (t[i] ?? "") : "";
    }
    function Oi(e) {
      const i = s.scores[e] || {};
      return (
        Math.max(0, Number(i.seconds) || 0) +
        (Number.isFinite(i.runningSince)
          ? Math.max(0, Math.floor((Date.now() - i.runningSince) / 1e3))
          : 0)
      );
    }
    const nt = (e) =>
      String(Math.floor(e / 3600)).padStart(2, "0") +
      ":" +
      String(Math.floor(e / 60) % 60).padStart(2, "0") +
      ":" +
      String(e % 60).padStart(2, "0");
    function St(e, i) {
      const t = c.spinVersions
          .map(({ version: a, levels: r }) => {
            const n = r.filter(({ key: d }) => s.checks[e + "-" + d]).length;
            return `<th scope="col">Versão ${a}<small>${n}/${r.length} níveis</small></th>`;
          })
          .join(""),
        o = c.spinVersions[0].levels
          .map(({ number: a, name: r }, n) => {
            const d = c.spinVersions
              .map(({ version: m, levels: p }) => {
                const f = e + "-" + p[n].key,
                  q = !!s.checks[f];
                return `<td><label class="level-check"><input type="checkbox" data-check="${D(f)}" aria-label="${i}, versão ${m}, nível ${a}: ${r}" ${q ? "checked" : ""}><span>${q ? "Feito" : "Pendente"}</span></label></td>`;
              })
              .join("");
            return `<tr><th scope="row"><small>Nível ${a}</small>${r}</th>${d}</tr>`;
          })
          .join("");
      return `<table class="spin-matrix" aria-label="Progresso de ${i} por versão e nível"><thead><tr><th scope="col">Dificuldade</th>${t}</tr></thead><tbody>${o}</tbody></table>`;
    }
    function jt(e, i) {
      const t = c.spinSubjects.map(([r, n]) => ({
          label: n,
          done: ze(e.id + "-" + r),
        })),
        o = t.reduce((r, n) => r + n.done, 0),
        a = { done: o, complete: o === Be * t.length };
      return `<button type="button" class="month-button" data-act="spin-cycle" data-cycle="${e.id}" aria-pressed="${e.id === i}">${Pe("prova")}<strong>Ciclo ${e.cycle}</strong>${Ci(a, "spin")}${t.map((r) => `<small>${r.label} <b>${r.done}/${Be}</b></small>`).join("")}</button>`;
    }
    function Dt(e, i, t) {
      const o = e.id + "-" + t,
        a = t === "bio" ? e.saturday : e.sunday,
        r = s.scores[o] || {},
        n = ze(o);
      return `<section class="card spin-card" data-subject="${t}" style="--tint:${N(i).color}"><div class="spin-top">${Ge(i, "large")}<div><h2>${i}</h2><div class="spin-date">${F[c.weekday(a)]}, ${b(a)}</div></div></div>
      <div class="spin-summary">${Ci({ done: n, complete: n === Be }, "spin")}<strong>${n}/${Be} etapas</strong></div>${Ee(Q(n, Be), N(i).color)}
      ${St(o, i)}${s.checks[o + "-solve"] ? '<p class="dim">Resolução anterior registrada sem identificação de nível.</p>' : ""}
      <div class="task-list">${c.spinReview.map(([d, m, p]) => ei({ id: o + "-" + d, kind: "spin", subject: i, title: m, detail: p, minutes: null }, "spin")).join("")}</div>
      <div class="timerbox"><div><div class="dim" style="font-size:12px">Cronômetro opcional</div><div class="timer-display" data-timer-id="${o}">${nt(Oi(o))}</div></div>${P(k(r.runningSince ? "pause" : "play") + (r.runningSince ? " Pausar" : " Iniciar"), "timer", `data-id="${o}"`, "small")}</div>
      <a class="btn outline" href="https://app.discursivas.com.br/painel/disciplinas/${i === "Biologia" ? "biologia" : "quimica"}" target="_blank" rel="noopener">${k("book")} Abrir na Discursivas</a>
      <div class="fields"><label class="field"><span>Acertos</span><input type="number" min="0" max="999" step="1" data-score="${o}" data-field="correct" value="${D(Ni(o, "correct"))}" placeholder="—"></label><label class="field"><span>Total de questões</span><input type="number" min="1" max="999" step="1" data-score="${o}" data-field="total" value="${D(Ni(o, "total"))}" placeholder="—"></label></div><p class="dim" data-score-pct="${o}" style="font-size:14px;margin:7px 0">${Number(r.total) > 0 && r.correct !== void 0 && r.correct !== "" ? Q(r.correct, r.total) + "% de acertos" : "Registre o resultado após a correção."}</p><label class="field"><span>Erros e observações</span><textarea data-score="${o}" data-field="notes" placeholder="Principais dúvidas, conteúdos para revisar…">${C(Ni(o, "notes"))}</textarea></label></section>`;
    }
    function zi() {
      const e = L.spin.find((o) => o.id === si) || bi();
      if (!e) {
        A("#main").innerHTML = ui(
          "Simulados",
          "Spintests",
          "O plano atual ainda não tem um ciclo completo de quatro semanas.",
        );
        return;
      }
      ((si = e.id),
        (A("#main").innerHTML =
          ui(
            "Avaliações",
            "Spintests",
            "A cada quatro semanas: Biologia no sábado e Química no domingo. Cada matéria tem duas versões com três níveis.",
          ) +
          `<div class="notice">${k("bolt")}<div><strong>Fim de semana reservado ao ciclo</strong><p>Faça os três níveis de cada versão na Discursivas, corrija e faça ${s.settings.ankiWeekend} min de Anki no fim de cada dia.</p></div></div>
      <div class="spin-months">${L.spin.map((o) => jt(o, e.id)).join("")}</div>
      <div class="section-head"><div><h2>Ciclo ${e.cycle}</h2><p>${Y(e.saturday)} e ${b(e.sunday)}${e.adjusted ? " · antecipado por conflito no calendário" : ""}</p></div>${P(k("calendar") + " Ver semana", "open-week", `data-week="${c.weekNumber(e.saturday, s.settings.start)}"`, "outline small")}</div>
      <div class="spin-grid">${c.spinSubjects.map(([o, a]) => Dt(e, a, o)).join("")}</div>`));
      const i = document.querySelector(".spin-months"),
        t = i.querySelector('[aria-pressed="true"]');
      t &&
        (i.scrollLeft =
          t.offsetLeft - i.offsetLeft - (i.clientWidth - t.offsetWidth) / 2);
    }
    function Lt() {
      const e = G.catalog.filter((n) => L.assignments[n.id]?.length),
        i = e.filter(Fi),
        t = e.reduce(
          (n, d) => n + c.covered(s.progress[d.id], 0, d.minutes),
          0,
        ),
        o = G.modules.filter((n) => c.moduleStatus(G, s, n).complete).length,
        a = L.spin.reduce(
          (n, d) =>
            n +
            c.spinSubjects.filter(([m]) => ze(d.id + "-" + m) === Be).length,
          0,
        ),
        r = L.days.filter(
          (n) => n.tasks?.length && n.tasks.some((d) => c.isDone(d, s)),
        ).length;
      A("#main").innerHTML =
        ui(
          "Estatísticas",
          "Desempenho",
          "Acompanhe as horas feitas, os módulos dominados e a evolução dos Spintests.",
        ) +
        `<div class="metric-grid">${Ke("Dias com estudo", r, "Com ao menos uma atividade feita", "calendar", "#72baff")}${Ke("Conteúdos completos", i.length + "<span>/" + e.length + "</span>", "Trilha ativa", "checklist", "#ba9bff", Q(i.length, e.length))}${Ke("Horas de conteúdo", c.duration(t), "Aulas e listas concluídas", "clock", "#65e4b1")}${Ke("Spintests", a + "<span>/" + L.spin.length * 2 + "</span>", "Três níveis, correção e Anki", "bolt", "#ffd078", Q(a, L.spin.length * 2))}</div>
      <section class="card section-card perf-charts"><div class="perf-trend"><h2>Ritmo semana a semana</h2><p class="muted">Passe o cursor ou use as setas; clique para abrir a semana.</p>${window.FallCharts ? FallCharts.trend(Vt().wk, Vt().cur, { id: "p", big: !0 }) : ""}</div><div class="perf-mix"><h2>Horas concluídas por matéria</h2><p class="muted">Todo o plano até hoje</p>${window.FallCharts ? FallCharts.donut(L.days.flatMap((n) => ee(n.tasks || [])).map((n) => ({ subject: n.subject, minutes: c.taskCompletedMinutes(n, s) })), { caption: "concluídas", empty: "Nenhuma hora concluída ainda." }) : ""}</div></section>
      <section class="card section-card"><h2>Progresso por matéria</h2><p class="muted">${o}/${G.modules.length} módulos completos · catálogo coletado</p>${c.SUBS.map(
        (n) => {
          const d = xi(n);
          return `<div class="subject-progress-row"><span class="name">${Ge(n, "small")}${n}</span>${Ee(d.p, N(n).color)}<span class="count">${d.p}%<br>${d.done}/${d.total}</span></div>`;
        },
      ).join("")}</section>
      <section class="card section-card"><h2>Qualificação · conceito A</h2><div class="phase-roadmap"><div class="milestone"><strong>Recente</strong><div class="date">41 · 40 · 41</div><p>Histórico informado</p></div><div class="milestone"><strong>Meta</strong><div class="date">47–50 acertos</div><p>Margem de segurança para o A</p></div><div class="milestone"><strong>Resultado EQ1</strong><div class="date">${s.settings.result === "A" ? "Conceito A" : s.settings.result === "notA" ? "Sem A" : "Aguardando"}</div><p>Define a rotina posterior</p></div></div><div class="form-actions">${P(k("settings") + " Informar resultado", "nav", 'data-view="settings"', "small primary")}</div></section>
      <section class="card section-card"><h2>Resultado dos Spintests</h2><div class="statusline"><span>${a} de ${L.spin.length * 2} testes concluídos</span><strong>${Q(a, L.spin.length * 2)}%</strong></div>${Ee(Q(a, L.spin.length * 2), "var(--gold)")}
        ${L.spin
          .map(
            (n) =>
              `<div style="padding:10px 0;border-bottom:1px solid var(--line)"><div class="statusline" style="margin-bottom:7px"><strong>Ciclo ${n.cycle} · ${b(n.saturday)}–${b(n.sunday)}</strong>${P("Detalhes", "spin-open", `data-cycle="${n.id}"`, "small outline")}</div>${c.spinSubjects
                .map(([d, m]) => {
                  const p = n.id + "-" + d,
                    f = s.scores[p] || {},
                    q =
                      Number(f.total) > 0 &&
                      f.correct !== void 0 &&
                      f.correct !== ""
                        ? Q(f.correct, f.total)
                        : null;
                  return `<div class="subject-progress-row" style="padding:5px 0;grid-template-columns:120px 1fr 62px"><span class="dim" style="font-size:13px">${m}</span>${Ee(q ?? Q(ze(p), Be), N(m).color)}<span class="count">${q !== null ? q + "%" : ze(p) + "/" + Be + " etapas"}</span></div>`;
                })
                .join("")}</div>`,
          )
          .join("")}</section>`;
    }
    function ce(e, i, t, o, a = "") {
      return `<label class="field"><span>${e}</span><input type="${t}" name="${i}" value="${D(o)}" ${a}></label>`;
    }
    function Wt() {
      const e = s.settings;
      ((di = e.theme),
        (A("#main").innerHTML =
          ui(
            "Preferências",
            "Personalizar sua jornada",
            "Altere datas, carga, resultado e aparência. O plano será redistribuído sem apagar os conteúdos marcados.",
          ) +
          `<form id="settingsForm"><section class="card section-card"><h2>Datas e fase do vestibular</h2><div class="settings-grid">
        ${ce("Início", "start", "date", e.start, "required")}${ce("1º EQ · provisório", "eq1", "date", e.eq1, "required")}${ce("2º EQ · provisório", "eq2", "date", e.eq2, "required")}${ce("Exame Discursivo · provisório", "ed", "date", e.ed, "required")}
        <label class="field wide"><span>Resultado oficial do primeiro EQ</span><select name="result"><option value="pending" ${e.result === "pending" ? "selected" : ""}>Aguardando resultado (cenário EQ2 provisório)</option><option value="A" ${e.result === "A" ? "selected" : ""}>Conceito A — somente Bio, Química e Redação depois do EQ1</option><option value="notA" ${e.result === "notA" ? "selected" : ""}>Sem A — continuar até o EQ2</option></select></label></div>
        <p class="muted">As datas são referências de planejamento. Consulte o edital oficial quando publicado.</p></section>
      <section class="card section-card"><h2>Obras obrigatórias</h2><p class="muted">Enquanto aguarda os títulos, use aulas de análise literária e questões antigas. Quando houver divulgação oficial, cadastre as obras para incluí-las no planejamento.</p><div class="settings-grid">${ce("Obra do EQ1", "bookEq1", "text", e.bookEq1, 'placeholder="A confirmar" maxlength="160"')}${ce("Obra do EQ2", "bookEq2", "text", e.bookEq2, 'placeholder="A confirmar" maxlength="160"')}${ce("Obra de Redação", "bookEd", "text", e.bookEd, 'placeholder="A confirmar" maxlength="160"')}</div></section>
      <section class="card section-card"><h2>Tempo de estudo</h2><div class="settings-grid">${ce("Horas líquidas úteis", "hours", "number", e.hours, 'min="4" max="12" step="0.25" required')}${ce("Horas em feriados úteis", "holidayHours", "number", e.holidayHours, 'min="1" max="12" step="0.25" required')}${ce("Início da manhã (hora)", "startHour", "number", e.startHour, 'min="5" max="11" step="1" required')}${ce("Retorno à tarde (hora)", "resumeHour", "number", e.resumeHour, 'min="10" max="18" step="1" required')}${ce("Anki nos dias úteis (min)", "ankiWeekday", "number", e.ankiWeekday, 'min="0" max="90" step="15" required')}${ce("Anki no fim de semana (min)", "ankiWeekend", "number", e.ankiWeekend, 'min="0" max="90" step="5" required')}</div><p class="muted">A grade dos dias úteis usa intervalos de 15 minutos, com até 4 horas na manhã. O restante é estudado à tarde. O fim de semana tem horário flexível.</p>
      <label class="checktoggle"><input type="checkbox" name="holidayUse" ${e.holidayUse ? "checked" : ""}> Reduzir carga nos feriados cadastrados</label><label class="checktoggle"><input type="checkbox" name="includeReserve" ${e.includeReserve ? "checked" : ""}> Se houver EQ2, preencher sobras com conteúdos em reserva</label></section>
      <section class="card section-card"><h2>Identidade visual</h2><div class="theme-options">${st(e.theme, "theme")}</div><label class="checktoggle"><input type="checkbox" name="animations" ${e.animations ? "checked" : ""}> Animações decorativas e reflexos</label></section><div class="form-actions" style="margin-bottom:18px"><button class="btn primary" type="submit">${k("refresh")} Salvar e recalcular</button></div></form>
      <section class="card section-card"><h2>Feriados de referência · Rio de Janeiro</h2><p class="muted">Cadastre dias reduzidos, inclusive pontos facultativos. O plano recalcula respeitando as datas.</p><div class="holiday-list">${Object.entries(
        s.holidays,
      )
        .sort()
        .map(
          ([i, t]) =>
            `<div class="holiday-row"><strong>${b(i)}</strong><span>${C(t)} · ${i.slice(0, 4)}</span><button class="btn iconbtn small" data-act="holiday-remove" data-date="${i}" title="Retirar dia reduzido">${k("close")}</button></div>`,
        )
        .join("")}</div>
      <form id="holidayForm" class="form-inline">${ce("Data", "date", "date", "", "required")}${ce("Nome", "name", "text", "", 'required maxlength="150"')}<button class="btn small primary" type="submit">${k("plus")} Adicionar</button></form><div class="form-actions">${P("Restaurar feriados de referência", "holiday-reset", "", "outline small")}</div></section>
      <section class="card section-card"><h2>Dados e backup</h2><p class="muted">Seu progresso é persistido localmente no navegador deste dispositivo. Para abrir em outro navegador, exporte o backup e importe-o lá.</p><div class="form-actions" style="justify-content:flex-start">${P(k("download") + " Exportar backup", "export", "", "primary")}${P(k("upload") + " Importar backup", "import", "", "outline")}</div></section>
      ${L.overflow.length ? `<div class="notice">${k("info")}<div><strong>${L.overflow.length} atividades prioritárias não couberam integralmente</strong><p>Ajuste a carga ou as datas, ou revise de maneira dirigida. Aulas não são duplicadas para preencher o prazo.</p></div></div>` : ""}
      <section class="card section-card"><h3>Base de dados</h3><p class="muted">Fonte: ${C(G.meta.source)}. ${G.meta.days} dias, ${G.meta.lessons} aulas, ${G.meta.lists} listas, ${G.meta.hours.toFixed(1).replace(".", ",")} horas. A programação é uma proposta pedagógica, com reserva de consulta.</p></section>`));
    }
    function X(e = !1) {
      (Zi(),
        ii?.disconnect(),
        s.ui.view !== "dashboard" && te(),
        (s.ui.view !== "dashboard" || !Ce()) && qe());
      const i = x(),
        t = e === !0 && l && i === ni;
      ((ni = i),
        t || ((ve = c.overdueTasks(L, s, ni)), (ge = new WeakMap())),
        U.clear(),
        document.documentElement.dataset.theme !== s.settings.theme &&
          (document.documentElement.dataset.theme = s.settings.theme),
        document.documentElement.classList.toggle(
          "no-motion",
          !s.settings.animations,
        ));
      const o = B();
      document.body.classList.toggle("nav-hidden", o);
      const a = A("#sidebar");
      a.inert !== o && (a.inert = o);
      const r = A(".layout"),
        n = A("#rail"),
        d = s.ui.view === "dashboard",
        m = oe.matches ? 0 : n.scrollTop;
      (wi(),
        n.parentElement !== r && r.append(n),
        r.classList.toggle("dashboard-layout", d),
        d && Et(t),
        s.ui.view === "weeks" && Pi(),
        s.ui.view === "overdue" && je(),
        s.ui.view === "modules" && Bi(),
        s.ui.view === "spin" && zi(),
        s.ui.view === "performance" && Lt(),
        s.ui.view === "settings" && Wt());
      const p = bi();
      ((!t || p?.id !== it) && vt(p),
        (l = !0),
        m && (n.scrollTop = m),
        document
          .querySelectorAll('[data-block-check][data-partial="true"]')
          .forEach((f) => {
            f.indeterminate = !0;
          }),
        Je?.kind === "module" && A("#modal").open && dt(Je.id, !0));
    }
    function yi(e, i, t, o) {
      const a = A("#modal");
      ((Je = { kind: t, id: o }),
        (a.innerHTML = `<div class="modal-head"><h2>${C(e)}</h2><button class="btn iconbtn outline" data-act="close-modal" aria-label="Fechar">${k("close")}</button></div><div class="modal-body">${i}</div>`),
        a.open ||
          (a.showModal(),
          Ce() &&
            a.animate(
              [
                { opacity: 0, translate: "0 24px", scale: ".96" },
                { opacity: 1, translate: "0 0", scale: "1" },
              ],
              { duration: 420, easing: "cubic-bezier(.16,1,.3,1)" },
            )));
    }
    function st(e, i) {
      return Object.entries(de.themes)
        .map(
          ([t, o]) =>
            `<button type="button" class="theme-option ${e === t ? "selected" : ""}" data-act="${i}" data-theme-choice="${t}" aria-pressed="${e === t}"><span class="theme-preview" aria-hidden="true"></span><strong>${o.name}</strong><span class="dim">${o.description}</span></button>`,
        )
        .join("");
    }
    function Mt() {
      yi(
        "Calendário e Alexa",
        `<form id="calendarForm" class="calendar-form">
      <p>Exporte a agenda com o conteúdo de cada dia, no horário de Brasília. Prefira uma agenda separada no Google para poder substituir a exportação quando mudar o plano.</p>
      <div class="calendar-fields">
        <label>Período <select name="period"><option value="week">Semana selecionada</option><option value="remaining">Da semana selecionada até o fim</option></select></label>
        <label>Eventos <select name="mode"><option value="daily">Um resumo por dia</option><option value="blocks">Blocos com horário + resumo flexível</option></select></label>
        <label>Horário do resumo <input name="time" type="time" value="${c.time(s.settings.startHour * 60)}" required></label>
        <label>Aviso antes <select name="notice"><option value="0">No horário</option><option value="10" selected>10 minutos</option><option value="30">30 minutos</option><option value="60">1 hora</option></select></label>
      </div>
      <button class="btn primary" type="submit">${k("download")} Baixar agenda (.ics)</button>
      <p><a href="https://calendar.google.com/calendar/u/0/r/settings/import" target="_blank" rel="noopener">Abrir importação do Google Agenda</a>. Configure as notificações na agenda importada. As mudanças no Olimpo exigem uma nova exportação.</p>
      <details><summary>Ouvir na Alexa</summary><p>No app Alexa, abra <b>Mais → Configurações → Calendário</b>, vincule a conta Google e selecione a agenda de estudos. Para ouvir, diga “Alexa, o que tem na minha agenda hoje?”. Para aviso falado em horário fixo, crie uma rotina com a ação de calendário se ela estiver disponível no seu app.</p></details>
    </form>`,
        "calendar",
      );
    }
    function Li() {
      const e = A("#modal");
      (e.open && e.close(), (Je = null));
    }
    function dt(e, i = !1) {
      const t = me(e);
      if (!t) return;
      const o = c.moduleStatus(G, s, t),
        a = i ? A("#modal").scrollTop : 0,
        r = [...o.rows].sort(
          (m, p) =>
            Number(m.code) - Number(p.code) ||
            (m.type !== "Aula") - (p.type !== "Aula"),
        ),
        n = r.length > 0 && r.every((m) => s.included[m.unit]);
      let d = `<div class="rail-title">${Ge(t.subject, "large")}<div><h2 style="font-family:var(--display);margin:0">${C(t.subject)}</h2><p>Conteúdo · ${o.done}/${o.total} atividades completas</p></div></div>${Ee(o.percent, N(t.subject).color)}<p style="margin-top:10px">${t.expected} aulas previstas, ${t.found} aulas e ${t.lists} listas coletadas. ${o.missing ? "Há conteúdo ausente da página salva; consulte a plataforma para completar." : ""}</p>
      <div class="form-actions" style="justify-content:flex-start;margin:8px 0 13px">${P(k("check") + (o.complete ? " Desmarcar módulo" : " Concluir módulo"), "module-check", `data-id="${D(e)}"`, "small primary")}${r.length ? P(k("flag") + (n ? " Remover prioridade" : " Priorizar módulo"), "include-module", `data-id="${D(e)}"`, "small outline") : ""}</div><div class="task-list">`;
      ((d +=
        r
          .map((m) => {
            const p = L.assignments[m.id],
              f = p?.length
                ? "S" +
                  c.weekNumber(p[0].date, s.settings.start) +
                  "–" +
                  c.weekNumber(p.at(-1).date, s.settings.start) +
                  " · " +
                  b(p[0].date) +
                  " a " +
                  b(p.at(-1).date)
                : "Reserva / sem alocação";
            return ei(
              {
                id: m.id + "-all",
                kind: "course",
                taskId: m.id,
                unit: m.unit,
                subject: m.subject,
                title: m.title,
                detail: f,
                type: m.type,
                offset: 0,
                minutes: m.minutes,
                total: m.minutes,
              },
              "module",
            );
          })
          .join("") ||
        '<div class="empty">Nenhum título coletado. Você pode marcar o módulo após estudá-lo externamente.</div>'),
        yi(t.name, d + "</div>", "module", e),
        (A("#modal").scrollTop = a));
    }
    function At() {
      yi(
        "Nova missão",
        `<form id="customForm"><div class="settings-grid">${ce("Data", "date", "date", le, `required min="${s.settings.start}" max="${s.settings.ed}"`)}<label class="field"><span>Disciplina</span><select name="subject">${[...c.SUBS, "Linguagens", "Inglês", "Literatura", "Redação", "Anki", "Extra"].map((e) => `<option>${e}</option>`).join("")}</select></label>${ce("Título", "title", "text", "", 'required maxlength="200"')}${ce("Duração em minutos (0 = flexível)", "minutes", "number", 0, 'min="0" max="720" required')}<label class="field wide"><span>Observações</span><textarea name="detail" maxlength="400" placeholder="Ex.: páginas da leitura, lista externa…"></textarea></label></div><p style="margin-top:12px">Tarefa acrescentada ao dia, fora da carga original. O Anki permanece como última atividade.</p><div class="form-actions"><button class="btn primary" type="submit">${k("plus")} Criar tarefa</button></div></form>`,
        "custom",
      );
    }
    function $t(e) {
      const i = L.units[e] || [],
        t = i.find((o) => o.type === "Aula");
      t &&
        yi(
          "Remanejar conteúdo",
          `<p>${C(t.title)}. Aula e lista serão realocadas a partir da data escolhida, respeitando a capacidade e o limite da fase. O progresso permanece salvo.</p><form id="deferForm" data-unit="${D(e)}">${ce("Nova data mínima", "date", "date", s.notBefore[e] || c.addDays(le, 1), `required min="${s.settings.start}" max="${s.settings.ed}"`)}<div class="form-actions">${P("Remover adiamento", "clear-defer", `data-unit="${D(e)}"`, "outline small")}<button class="btn primary" type="submit">Remanejar</button></div></form>`,
          "defer",
          e,
        );
    }
    function Vi(e, i) {
      e.kind === "course"
        ? c.setRange(s, e.taskId, e.offset, e.offset + e.minutes, i)
        : i
          ? (s.checks[e.id] = !0)
          : delete s.checks[e.id];
      const t = ve.byTask.get(e.id);
      (i && t && (s.carryDone[e.id] = t.start), i || delete s.carryDone[e.id]);
    }
    function Ft() {
      const e = { ...s, exportedAt: new Date().toISOString() },
        i = URL.createObjectURL(
          new Blob([JSON.stringify(e, null, 2)], { type: "application/json" }),
        ),
        t = document.createElement("a");
      ((t.href = i),
        (t.download = "olimpo-backup-" + x() + ".json"),
        document.body.append(t),
        t.click(),
        t.remove(),
        setTimeout(() => URL.revokeObjectURL(i), 500),
        z("Backup exportado."));
    }
    function lt(e) {
      const i = () => {
        (window.scrollY !== 0 && window.scrollTo({ top: 0, behavior: "auto" }),
          (s.ui.view = e),
          oe.matches && (s.ui.navHidden = !0),
          e === "modules" && (Ze = Ue || Ze),
          u(!0),
          X(!0));
      };
      e !== s.ui.view && Ce() && window.FallMotion
        ? window.FallMotion.view(i)
        : i();
    }
    function Fx() {
      const e = ue(h()),
        i = li(g());
      return { day: e.total > 0 && e.done === e.total, week: i.complete };
    }
    function Fy(e, i) {
      const t = window.FallMotion;
      if (!t || !Ce()) return;
      const o = Fx();
      (i && t.pop(i),
        o.week && !e.week
          ? t.celebrate("week")
          : o.day && !e.day && t.celebrate("day"));
    }
    function ct() {
      ((s.ui.navHidden = !B()),
        u(!0),
        X(!0),
        A(oe.matches && !B() ? ".sidebar-close" : ".nav-toggle").focus());
    }
    (oe.addEventListener("change", X),
      document.addEventListener("keydown", (e) => {
        e.key === "Escape" && oe.matches && !B() && !A("#modal").open && ct();
      }));
    const Wi = new WeakMap();
    let Ui, Mi;
    function Zi() {
      (clearTimeout(Ui),
        Mi !== void 0 && window.cancelIdleCallback(Mi),
        (Mi = void 0));
    }
    function ut(e) {
      Ui = setTimeout(() => {
        const i = e.querySelectorAll(".slot-tasks[data-deferred]");
        let t = 0;
        function o() {
          if (((Mi = void 0), !e.isConnected || t >= i.length)) return;
          const r = i[t++];
          (r.isConnected && Ji(r.parentElement), t < i.length && a());
        }
        function a() {
          window.requestIdleCallback
            ? (Mi = window.requestIdleCallback(o, { timeout: 500 }))
            : (Ui = setTimeout(o, 32));
        }
        a();
      }, 400);
    }
    function Ji(e) {
      const i = e.lastElementChild;
      if (!i?.hasAttribute("data-deferred")) return;
      const t = U.get(e.dataset.slot) || [];
      ((i.innerHTML = fe(t)
        .map((o) => ei(o, "calendar"))
        .join("")),
        i.removeAttribute("data-deferred"));
    }
    document.addEventListener(
      "toggle",
      (e) => {
        e.target.open && e.target.matches(".calendar-slot") && Ji(e.target);
      },
      !0,
    );
    function xt(e) {
      const i = Wi.get(e),
        t = !(i?.expanded ?? e.open);
      t && e.matches(".calendar-slot") && Ji(e);
      const o = Ce(),
        a = o ? e.getBoundingClientRect().height : 0;
      (i?.animation.cancel(), Wi.delete(e), (e.open = t));
      const r = o ? e.getBoundingClientRect().height : 0;
      if (a === r) return (delete e.dataset.expanding, t);
      ((e.open = !0), (e.dataset.expanding = String(t)));
      const n = e.animate([{ height: a + "px" }, { height: r + "px" }], {
        duration: 260,
        easing: "cubic-bezier(.16,1,.3,1)",
      });
      return (
        Wi.set(e, { animation: n, expanded: t }),
        (n.onfinish = () => {
          Wi.get(e)?.animation === n &&
            ((e.open = t), delete e.dataset.expanding, Wi.delete(e));
        }),
        t
      );
    }
    (document.addEventListener("click", (e) => {
      const i = e.target.closest("summary");
      if (i?.parentElement.matches("details")) {
        e.preventDefault();
        const a = i.parentElement,
          r = xt(a);
        (a.matches(".calendar-slot") && j.set(a.dataset.slot, r),
          a.matches(".week-carry") &&
            (r ? I.add(a.dataset.carryWeek) : I.delete(a.dataset.carryWeek)));
        return;
      }
      const t = e.target.closest("[data-act]");
      if (!t || t.disabled) return;
      const o = t.dataset.act;
      if (
        (o === "nav" && lt(t.dataset.view),
        o === "prev" && He(s.ui.week - 1),
        o === "next" && He(s.ui.week + 1),
        o === "open-week" &&
          (He(+t.dataset.week), window.scrollTo({ top: 0, behavior: "auto" })),
        o === "strip-week" &&
          (He(+t.dataset.week),
          A(".week-tab.current")?.focus({ preventScroll: !0 })),
        o === "today")
      ) {
        const a = x();
        (ae(
          L.byDate[a] && !L.byDate[a].outside
            ? a
            : a < s.settings.start
              ? s.settings.start
              : s.settings.ed,
        ),
          (s.ui.view = "dashboard"),
          (s.ui.calendarScope = "day"),
          u(!0),
          X(!0),
          A("#planejamento").scrollIntoView({
            block: "start",
            behavior: "auto",
          }));
      }
      if (o === "day") {
        const a = le,
          r = t.dataset.date;
        (ae(r),
          (s.ui.calendarScope = "day"),
          u(!0),
          X(!0),
          A(`.agenda-day[data-date="${r}"]`)?.focus({ preventScroll: !0 }),
          t.classList.contains("calendar-open-day") &&
            A("#planejamento").scrollIntoView({
              block: "start",
              behavior: "auto",
            }),
          Ie(c.diff(r, a)));
      }
      if (o === "agenda-scope" && t.getAttribute("aria-pressed") === "false") {
        const a = t.dataset.scope;
        ((s.ui.calendarScope = a),
          u(!0),
          X(!0),
          A(`[data-act="agenda-scope"][data-scope="${a}"]`)?.focus({
            preventScroll: !0,
          }),
          Ie(a === "week" ? 1 : -1));
      }
      if (
        (o === "calendar-tasks" &&
          ((s.ui.calendarTasks = !s.ui.calendarTasks),
          j.clear(),
          u(!0),
          X(!0),
          A('[data-act="calendar-tasks"]')?.focus({ preventScroll: !0 })),
        o === "hide-done" && ((s.ui.hideDone = !s.ui.hideDone), u(!0), X(!0)),
        o === "complete-day" &&
          confirm("Marcar todas as atividades deste dia como concluídas?") &&
          ((window.__fpv = Fx()),
          ee(h().tasks).forEach((a) => Vi(a, !0)),
          u(),
          X(),
          z("Dia concluído. Muito bem!"),
          Fy(window.__fpv)),
        o === "rail-sub")
      ) {
        ((Ue = Ue === t.dataset.sub ? "" : t.dataset.sub),
          (s.ui.subject = Ue || s.ui.subject),
          u(!0));
        for (const a of document.querySelectorAll("#rail .subject-toggle")) {
          const r = a.dataset.sub === Ue;
          a.setAttribute("aria-expanded", String(r));
          const n = a.closest(".subject-card").querySelector(".module-fold");
          if (n.inert === !r) continue;
          const d = Ce(),
            m = d ? n.getBoundingClientRect().height : 0;
          if (
            (n.getAnimations().forEach((p) => p.cancel()),
            n.toggleAttribute("data-closing", !r),
            r)
          ) {
            const p = G.modules.filter((f) => f.subject === a.dataset.sub);
            n.querySelector(".module-mini").innerHTML = Yi(p);
          }
          if (((n.inert = !r), d)) {
            const p = r ? n.querySelector(".module-mini").offsetHeight : 0,
              f = n.animate([{ height: m + "px" }, { height: p + "px" }], {
                duration: 380,
                easing: "cubic-bezier(.16,1,.3,1)",
              });
            f.onfinish = () => n.removeAttribute("data-closing");
          } else n.removeAttribute("data-closing");
        }
      }
      if ((o === "module-detail" && dt(t.dataset.id), o === "status-filter")) {
        const a = t.dataset.view;
        ((fi[a] = t.dataset.filter),
          a === "weeks" ? Pi() : Bi(),
          document
            .querySelector('[data-act="status-filter"][aria-pressed="true"]')
            ?.focus({ preventScroll: !0 }));
      }
      if (
        (o === "module-filter" && ((Ze = t.dataset.sub), Bi()),
        o === "week-filter" && ((gi = t.dataset.filter), Pi()),
        o === "module-check")
      ) {
        const a = me(t.dataset.id),
          r = c.moduleStatus(G, s, a);
        confirm(
          r.complete
            ? "Desmarcar todo o módulo e suas atividades?"
            : a.expected > a.found
              ? "Concluir o módulo, inclusive conteúdos ausentes que você estudou por fora?"
              : "Marcar todas as aulas e listas deste módulo como concluídas?",
        ) &&
          (c.setModule(G, s, a, !r.complete),
          u(),
          X(),
          z(r.complete ? "Módulo desmarcado." : "Módulo concluído!"));
      }
      if (o === "include-module") {
        const a = me(t.dataset.id),
          r = G.catalog.filter(
            (d) => d.subject === a.subject && d.module === a.name,
          ),
          n = r.every((d) => s.included[d.unit]);
        (r.forEach((d) => {
          n ? delete s.included[d.unit] : (s.included[d.unit] = !0);
        }),
          pe(),
          u(),
          X(),
          z(
            n
              ? "Prioridade manual removida."
              : "Módulo priorizado dentro da capacidade da fase.",
          ));
      }
      if (
        (o === "spin-open" && ((si = t.dataset.cycle || bi()?.id), lt("spin")),
        o === "spin-cycle" &&
          ((si = t.dataset.cycle),
          zi(),
          document
            .querySelector('.month-button[aria-pressed="true"]')
            ?.focus({ preventScroll: !0 })),
        o === "incidence-info" &&
          yi(
            "Incidência em provas",
            `<p>Os ícones mostram em quantas provas da amostra o conteúdo apareceu. Ao lado do tipo da atividade, veja a fase e a contagem de provas.</p><ul class="incidence-key">${Le.map((a) => `<li>${$e(a)}<strong>${a.label}</strong><span>${a.range}</span></li>`).join("")}</ul><p><strong>Discursivo</strong> · Contagens de dez ou doze provas discursivas entre 2012 e 2026 para aulas de Biologia e Química no levantamento Discursivas Sensitiva.</p><p><strong>EQ</strong> · Oito exames das edições de 2024 a 2027 para tópicos selecionados de Matemática e Física.</p><p>Os indicadores aparecem nos conteúdos com dados no levantamento.</p><p><a href="https://www.revista.vestibular.uerj.br/questao/" target="_blank" rel="noopener">Consultar provas comentadas da UERJ</a></p>`,
            "incidence",
          ),
        o === "timer")
      ) {
        const a = t.dataset.id,
          r = (s.scores[a] ??= {});
        (Number.isFinite(r.runningSince)
          ? ((r.seconds = Oi(a)), delete r.runningSince)
          : ((r.seconds = Number(r.seconds) || 0),
            (r.runningSince = Date.now())),
          u(),
          zi());
      }
      (o === "add" && At(),
        o === "close-modal" && Li(),
        o === "defer" && $t(t.dataset.unit),
        o === "clear-defer" &&
          (delete s.notBefore[t.dataset.unit],
          pe(),
          u(),
          Li(),
          X(),
          z("Adiamento removido.")),
        o === "delete-custom" &&
          confirm("Remover esta tarefa personalizada?") &&
          ((s.custom = s.custom.filter((a) => a.id !== t.dataset.id)),
          delete s.checks[t.dataset.id],
          pe(),
          u(),
          X()),
        o === "theme" &&
          ((di = t.dataset.themeChoice),
          (document.documentElement.dataset.theme = di),
          document
            .querySelectorAll(".theme-option")
            .forEach((a) =>
              a.classList.toggle("selected", a.dataset.themeChoice === di),
            )),
        o === "theme-toggle" &&
          ((s.settings.theme = s.settings.theme === "hades" ? "estoa" : "hades"),
          u(),
          window.FallMotion?.themeSwap
            ? window.FallMotion.themeSwap(() => X())
            : X(),
          A('[data-act="theme-toggle"]')?.focus({ preventScroll: !0 })),
        o === "theme-picker" &&
          yi(
            "Escolher tema",
            `<div class="theme-options">${st(s.settings.theme, "apply-theme")}</div>`,
            "theme",
          ),
        o === "apply-theme" &&
          ((s.settings.theme = t.dataset.themeChoice),
          u(),
          Li(),
          X(),
          A('[data-act="theme-picker"]')?.focus()),
        o === "calendar-export" && Mt(),
        o === "holiday-remove" &&
          (delete s.holidays[t.dataset.date],
          pe(),
          u(),
          X(),
          z("Dia reduzido removido.")),
        o === "holiday-reset" &&
          confirm("Restaurar a lista de feriados de referência?") &&
          ((s.holidays = c.defaults(G).holidays),
          pe(),
          u(),
          X(),
          z("Feriados restaurados.")),
        o === "export" && Ft(),
        o === "import" && A("#backupFile").click(),
        o === "toggle-nav" && ct());
    }),
      document.addEventListener("change", (e) => {
        if (e.target.id === "atlas-subject") {
          ((R = e.target.value),
            X(!0),
            A("#atlas-subject")?.focus({ preventScroll: !0 }));
          return;
        }
        const i = e.target;
        if (i.matches("[data-block-check]")) {
          const t = i.dataset.blockCheck,
            o = U.get(t),
            a = i.checked;
          if (!o) return;
          const pv = Fx();
          (o.forEach((n) => Vi(n, a)), u(), X());
          const nb = Array.from(
            document.querySelectorAll("[data-block-check]"),
          ).find((n) => n.dataset.blockCheck === t);
          (nb?.focus({ preventScroll: !0 }),
            z(a ? "Bloco concluído." : "Bloco reaberto."),
            a && Fy(pv, nb));
          return;
        }
        if (i.matches("[data-week-toggle]")) {
          const t = i.dataset.weekToggle,
            o = i.checked,
            a = i.closest(".week-strip")?.scrollLeft,
            r = L.weeks.find((m) => m.start === t);
          if (!r) return;
          (o ? (s.weekChecks[t] = !0) : delete s.weekChecks[t],
            u(),
            X(),
            o && Ce() && window.FallMotion?.celebrate("week"));
          const n =
            a !== void 0
              ? ".week-strip"
              : s.ui.view === "weeks"
                ? ".week-grid"
                : ".week-actions";
          (a !== void 0 && (A(n).scrollLeft = a),
            A(`${n} [data-week-toggle="${t}"]`)?.focus({ preventScroll: !0 }));
          const d = ve.pending.some(
            (m) => m.sourceWeek === r.number && m.week > r.number,
          );
          z(
            o
              ? `Semana ${r.number} finalizada.${d ? " Pendências encaminhadas." : ""}`
              : `Finalização manual da semana ${r.number} removida.`,
          );
          return;
        }
        if (i.matches("[data-check]")) {
          const t = i.dataset.check,
            o = i.checked,
            a = i.dataset.task
              ? {
                  id: t,
                  kind: "course",
                  taskId: i.dataset.task,
                  offset: +i.dataset.start,
                  minutes: +i.dataset.end - Number(i.dataset.start),
                }
              : { id: t };
          const pv = Fx();
          (Vi(a, o), u(), X());
          const r = Array.from(document.querySelectorAll("[data-check]")).find(
            (n) => n.dataset.check === t,
          );
          (r && r.focus({ preventScroll: !0 }),
            o && (z("Atividade concluída."), Fy(pv, r)));
        }
        if (
          (i.id === "dailyNote" &&
            ((s.notes[le] = i.value.slice(0, 5e3)), u(), z("Anotação salva.")),
          i.matches("[data-score]"))
        ) {
          const t = i.dataset.score,
            o = i.dataset.field,
            a = (s.scores[t] ??= {});
          if (o === "notes") a.notes = i.value.slice(0, 4e3);
          else if (i.value === "") delete a[o];
          else {
            const n = Number(i.value);
            if (
              !Number.isInteger(n) ||
              n < 0 ||
              n > 999 ||
              (o === "total" && n < 1) ||
              (o === "correct" && a.total != null && n > a.total) ||
              (o === "total" && a.correct != null && n < a.correct)
            ) {
              ((i.value = a[o] ?? ""),
                z("Confira os acertos e o total de questões.", "info"));
              return;
            }
            a[o] = n;
          }
          u();
          const r = Array.from(
            document.querySelectorAll("[data-score-pct]"),
          ).find((n) => n.dataset.scorePct === t);
          (r &&
            (r.textContent =
              Number(a.total) > 0 && a.correct !== void 0 && a.correct !== ""
                ? Q(a.correct, a.total) + "% de acertos"
                : "Registre o resultado após a correção."),
            z("Registro salvo."));
        }
      }));
    let _i = 0;
    function pt(e) {
      const i = e.target;
      i.id !== "moduleSearch" ||
        e.isComposing ||
        i.value === mi ||
        ((mi = i.value),
        _i ||
          (_i = requestAnimationFrame(() => {
            ((_i = 0), s.ui.view === "modules" && Bi());
          })));
    }
    (document.addEventListener("input", pt),
      document.addEventListener("compositionend", pt),
      document.addEventListener("submit", (e) => {
        const i = e.target;
        if (
          ![
            "settingsForm",
            "holidayForm",
            "customForm",
            "deferForm",
            "calendarForm",
          ].includes(i.id)
        )
          return;
        e.preventDefault();
        const t = new FormData(i);
        if (i.id === "calendarForm") {
          const o =
              t.get("period") === "week"
                ? g().days
                : L.days.filter((f) => f.date >= g().days[0].date),
            [a, r] = String(t.get("time")).split(":").map(Number),
            n = o.map((f) => {
              if (f.outside) return f;
              const q = L.weeks[c.weekNumber(f.date, s.settings.start) - 1];
              if (q?.days.find((H) => !H.outside)?.date !== f.date) return f;
              const v = ve.byWeek.get(q.number) || [];
              return v.length
                ? {
                    ...f,
                    blocks: [
                      ...f.blocks,
                      {
                        id: f.date + "-carry",
                        subject: "Atrasados",
                        interval: "Flexível",
                        tasks: v.map((H) => ({ ...H.task, carry: !0 })),
                      },
                    ],
                  }
                : f;
            }),
            d = de.calendar(n, {
              time: a * 60 + r,
              notice: Number(t.get("notice")),
              mode: t.get("mode"),
              planUrl: location.href.split("#")[0],
              isPending: (f) =>
                (f.carry || !ve.moved.has(f.id)) && !c.isDone(f, s),
            });
          if (!d.count) {
            z("Não há tarefas pendentes no período.", "info");
            return;
          }
          const m = URL.createObjectURL(
              new Blob([d.body], { type: "text/calendar;charset=utf-8" }),
            ),
            p = document.createElement("a");
          ((p.href = m),
            (p.download = "Olimpo-" + o[0].date + ".ics"),
            p.click(),
            setTimeout(() => URL.revokeObjectURL(m), 1e3),
            z(`Agenda exportada · ${d.count} eventos.`));
        }
        if (i.id === "settingsForm") {
          const o = { ...s.settings };
          for (const a of ["start", "eq1", "eq2", "ed", "result"])
            o[a] = String(t.get(a));
          for (const a of ["bookEq1", "bookEq2", "bookEd"])
            o[a] = String(t.get(a) || "")
              .trim()
              .slice(0, 160);
          for (const a of [
            "hours",
            "holidayHours",
            "startHour",
            "resumeHour",
            "ankiWeekday",
            "ankiWeekend",
          ])
            o[a] = Number(t.get(a));
          for (const a of ["holidayUse", "includeReserve", "animations"])
            o[a] = t.has(a);
          if (
            ((o.theme = di || o.theme),
            Object.hasOwn(de.themes, o.theme) ||
              (o.theme = o.theme === "olimpo" ? "hades" : "estoa"),
            !c.validSettings(o))
          ) {
            z(
              "Confira a ordem das provas, carga e horários. Intervalo mínimo de 1h após 4h de manhã.",
              "info",
            );
            return;
          }
          ((s.settings = c.normalizeStudyTiming(o)),
            pe(),
            u(),
            X(),
            z("Planejamento recalculado. Seu progresso foi preservado."));
        }
        if (i.id === "holidayForm") {
          const o = String(t.get("date")),
            a = String(t.get("name")).trim();
          if (!c.isValidDate(o) || !a) return;
          ((s.holidays[o] = a.slice(0, 150)),
            pe(),
            u(),
            X(),
            z("Dia reduzido adicionado."));
        }
        if (i.id === "customForm") {
          const o = String(t.get("date")),
            a = String(t.get("title")).trim(),
            r = Number(t.get("minutes"));
          if (
            !c.isValidDate(o) ||
            o < s.settings.start ||
            o > s.settings.ed ||
            !a ||
            !Number.isFinite(r) ||
            r < 0 ||
            r > 720
          )
            return;
          const n =
            "custom-" +
            (crypto.randomUUID
              ? crypto.randomUUID()
              : Date.now() + "-" + Math.random().toString(36).slice(2));
          (s.custom.push({
            id: n,
            date: o,
            title: a.slice(0, 200),
            subject: String(t.get("subject")),
            minutes: Math.round(r),
            detail: String(t.get("detail")).slice(0, 400),
          }),
            pe(),
            ae(o),
            (s.ui.view = "dashboard"),
            u(),
            Li(),
            X(),
            z("Nova tarefa adicionada."));
        }
        if (i.id === "deferForm") {
          const o = String(t.get("date"));
          if (!c.isValidDate(o) || o < s.settings.start || o > s.settings.ed)
            return;
          const a = i.dataset.unit;
          ((s.notBefore[a] = o), pe(), u(), Li(), X());
          const r = (L.units[a] || []).some((n) => L.assignments[n.id]?.length);
          z(
            r
              ? "Aula e lista remanejadas conforme a capacidade."
              : "Conteúdo sem espaço na fase selecionada; consulte a reserva.",
            "info",
          );
        }
      }),
      A("#modal").addEventListener("close", () => {
        Je = null;
      }),
      A("#backupFile").addEventListener("change", async (e) => {
        const i = e.target.files?.[0];
        if (((e.target.value = ""), !!i))
          try {
            if (i.size > 5 * 1024 * 1024)
              throw Error("Arquivo maior que 5 MB.");
            const t = JSON.parse(await i.text());
            if (t.version !== 1 || !t.settings || !t.progress || !t.checks)
              throw Error("Não é um backup do Olimpo.");
            const o = ie(t);
            if (
              !confirm(
                "Restaurar este backup? O progresso atual será substituído.",
              )
            )
              return;
            ((s = o), pe(), u(), X(), z("Backup restaurado com sucesso."));
          } catch (t) {
            z("Não foi possível importar: " + t.message, "info");
          }
      }));
    function mt() {
      document.hidden ||
        document.querySelectorAll("[data-timer-id]").forEach((e) => {
          const i = nt(Oi(e.dataset.timerId));
          e.textContent !== i && (e.textContent = i);
        });
    }
    (setInterval(mt, 1e3), document.addEventListener("visibilitychange", mt));
    function Xi() {
      x() !== ni && X();
    }
    (document.addEventListener("visibilitychange", () => {
      document.hidden || Xi();
    }),
      window.addEventListener("focus", Xi),
      setInterval(Xi, 6e4),
      (window.plannerCloud = {
        read() {
          const { ui: e, ...i } = s;
          return JSON.parse(JSON.stringify(i));
        },
        apply(e) {
          ((s = ie({ ...e, ui: s.ui })), pe(), u(), X());
        },
      }),
      u(),
      X());
  })(),
  0);
