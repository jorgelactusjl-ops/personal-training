# Personal Training

PWA pessoal de treino, em português do Brasil, feito com HTML, CSS e JavaScript puro. Funciona offline após a primeira visita servida por HTTP/HTTPS e guarda registros apenas no armazenamento local do navegador.

## Executar localmente

Na pasta do projeto, use Python (já incluído na maioria das instalações):

```powershell
python -m http.server 8000
```

Abra `http://localhost:8000`. O modo `file://` não habilita módulos JavaScript nem service worker em navegadores modernos; use servidor local para todas as funções e para validar offline. Para GitHub Pages, publique o conteúdo da raiz do repositório; caminhos relativos permitem hospedagem em subdiretório.

## Funcionalidades

- Dashboard com treino do dia, frequência semanal, último peso, checklist e ciclo de 12 semanas.
- Ficha de sete dias com instruções, grupos musculares e registro de carga/repetições por série.
- Cronômetro ajustável, pausa/reinício e aviso ao concluir.
- Histórico, gráficos SVG de peso, abdômen e cargas, e registro de medidas.
- Perfil editável, inventário de anilhas configurável e montagem simétrica respeitando unidades em pares.
- Pesos das barras explícitos, backup JSON validado na importação e armazenamento local.
- Manifest, service worker de cache e ícone SVG local.

## Segurança e limites

Sugestões de carga são referências ajustáveis. Inclua aquecimento de 5 minutos, mantenha 1–3 repetições em reserva e use 90–120 s de intervalo nos compostos e 45–60 s nos isolados. Verifique presilhas, condição dos elásticos e segurança das ancoragens. A calculadora não presume capacidade máxima da barra: confira o limite do fabricante. O aplicativo não substitui orientação profissional nem promete resultados físicos. Os dados não são enviados a servidor; guarde uma cópia JSON antes de limpar o navegador ou trocar de dispositivo.

## Testes

Execute `node tests/run.cjs` com Node.js. Os testes cobrem cálculo de anilhas, validação de backup e artefatos PWA. O runner síncrono funciona sem dependências adicionais.
