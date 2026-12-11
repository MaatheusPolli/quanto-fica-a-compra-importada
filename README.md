# Quanto fica a compra importada

Abra `dist/index.html`, mantendo os arquivos de `dist` juntos. Informe produto, frete e seguro, câmbio, alíquota de importação, eventual desconto e ICMS.

A simulação converte a base para reais, aplica o imposto informado e calcula o ICMS por dentro sobre base e imposto. É um modelo simplificado: alíquotas, câmbio, descontos e outras cobranças não são obtidos automaticamente. Confirme os parâmetros e o valor efetivo com fontes oficiais e com a loja.

Página estática em HTML, CSS e JavaScript.

Execute `node --test tests/*.test.js` para verificar a simulação. Integrações de câmbio e regras atualizadas estão pendentes.
