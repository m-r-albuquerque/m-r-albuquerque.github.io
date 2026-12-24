---
layout: frente
title: 'Scoring: modelo próprio × implantação'
description: 'Duas histórias separadas com honestidade: construir um scoring e implantar o modelo de um
  fornecedor.'
permalink: /frentes/scoring-modelo-proprio-x-implantacao/
code: FRENTE // 07
period: 2010; 2013–2015
tagline: 'Duas histórias separadas com honestidade: construir um scoring e implantar o modelo de um fornecedor.'
metricas:
- label: registros históricos rotulados no modelo próprio de 2010
  num: '8.712'
- label: de AUC do modelo próprio, dentro da amostra e recalculado
  num: ~0,642
- label: de grupo controle sem visão do score na implantação
  num: 20%
problema: 'Antecipar já na seleção quem tem maior propensão a faltar ou a sair cedo, para compor melhor
  as turmas sem transformar score em barreira cega. São dois episódios distintos: um modelo próprio de
  absenteísmo, em 2010, e a implantação de um modelo de fornecedor de propensão a turnover, em 2013–2015.'
metodo: No episódio próprio, arquitetura aditiva de pontos por categoria, com modelo geral e modelos por
  segmento implementados operacionalmente em planilha. No episódio de implantação, o papel foi avaliar,
  implantar, dimensionar coleta, desenhar o uso em seleção e validar localmente um modelo de autoria do
  fornecedor, com grupo controle de 20% sem visão do score para validar sem contaminar a decisão.
decisao: 'Usar score para compor mistura e priorizar, não como verdade individual, mantendo grupo controle
  para aprender. E separar na narrativa autoria, implantação e economia: cada episódio com o seu mérito
  e o seu limite.'
resultado: Segmentação de risco em escala já em 2010 e, depois, implantação validada de modelo preditivo
  em seleção com desenho quase-experimental. A economia de US$ 500–600 mil por ano é estimativa potencial
  da época, ligada à implantação do modelo de turnover — não autoria do modelo, nem economia realizada
  auditada.
limite: O modelo de 2010 não teve validação fora da amostra e usava variáveis que hoje não se sustentam
  como preditores diretos em seleção. Nenhum dos dois episódios sustenta redução de turnover ou de absenteísmo
  como fato realizado.
prova_hoje: 'Prova as duas competências que o mercado costuma fundir: modelar e implantar com governança.
  O grupo controle de 20% virou desenho permanente no laboratório público, agora com auditoria de viés
  e score como acompanhamento, nunca veto.'
volta_anchor: caderno
volta_label: Caderno de trabalhos — 19 frentes
todos_label: Todas as frentes
group: workforce
---

<!-- Conteúdo público aprovado. Para editar, altere os campos acima
     (problema, método, decisão, resultado, limite, prova_hoje).
     Números só defensáveis; ressalva sempre colada no número. -->
