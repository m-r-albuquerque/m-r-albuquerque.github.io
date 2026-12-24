---
layout: frente
title: Scoring de absenteísmo
description: 'Modelo geral e sete segmentos em planilha operacional: sinal para segmentação, classificador
  individual modesto.'
permalink: /frentes/scoring-de-absenteismo/
code: FRENTE // 12
period: '2010'
tagline: 'Modelo geral e sete segmentos em planilha operacional: sinal para segmentação, classificador
  individual modesto.'
metricas:
- label: registros históricos rotulados na base do modelo
  num: '8.712'
- label: de AUC dentro da amostra, recalculado a partir da base
  num: ~0,642
- label: de prevalência do desfecho de absenteísmo anual de pelo menos 4%
  num: 42,2%
problema: 'Absenteísmo era custo, problema de escala e problema de qualidade. A ideia era transformar
  histórico em perfil de risco: quais combinações de características apareciam associadas a absenteísmo
  alto, para apoiar recrutamento, seleção e operações.'
metodo: Modelo geral e sete modelos por segmento operacional, com score como soma de contribuições por
  categoria obtidas por tabelas de consulta e probabilidade como função crescente e limitada desse score.
  O sistema foi implementado em planilha operacional com centenas de milhares de fórmulas, e o material
  executivo traduzia o modelo em perfis extremos por segmento. A arquitetura é compatível com modelo probabilístico
  aditivo, sem cravar técnica além do que o arquivo sustenta.
decisao: A proposta era usar o scoring para auxiliar o processo seletivo e apoiar operações, com atualização
  trimestral pretendida. Era instrumento pensado para uso, não exercício descritivo.
resultado: 'Recalculando agregados da própria base histórica, o modelo geral tinha AUC de aproximadamente
  0,642 dentro da amostra, com ordenação monotônica por faixa prevista e calibração global razoável. Em
  linguagem direta: sinal real para segmentação agregada, poder modesto para classificar pessoas individualmente.'
limite: Sem validação fora da amostra, o desempenho real provavelmente era menor que o recalculado. Variáveis
  como sexo, estado civil, dependentes e idade como preditores diretos em seleção não se sustentam hoje
  e exigiriam redesenho com auditoria de impacto desigual.
prova_hoje: 'Prova construção de scoring probabilístico operacional em escala, já em 2010. A reconstrução
  atual no laboratório público mantém o raciocínio e corrige o desenho: validação temporal, variáveis
  admissíveis e score como acompanhamento, nunca veto.'
volta_anchor: caderno
volta_label: Caderno de trabalhos — 19 frentes
todos_label: Todas as frentes
group: localidades
---

<!-- Conteúdo público aprovado. Para editar, altere os campos acima
     (problema, método, decisão, resultado, limite, prova_hoje).
     Números só defensáveis; ressalva sempre colada no número. -->
