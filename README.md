# Ecossistema Fitness CW1

Portal web integrado voltado para rotina fitness, reunindo gestão de treinos, calistenia, receitas, agenda nutricional, mapa de locais saudáveis e guia de alongamentos. Desenvolvido para a disciplina **Construção de Páginas Web (CW1)** — expandido na **N2** com **Bootstrap 5.3.9**.

**Acesso online (GitHub Pages):** https://cauadan.github.io/Ecosistema-fitness-CW1/

## Módulos do Sistema

- **Acesso e Conta (`login.html`):** tela de entrada e cadastro com validação de dados e sessão compartilhada entre todas as páginas via `localStorage`.
- **GymTrack (`site_caua/`):** gestor de treinos de musculação com rotinas, registro de séries e criação de novas fichas.
- **FitChef (`guia-fitness/`):** catálogo de receitas fitness (pré-treino, pós-treino e lanches) com macros e ferramentas de apoio.
- **FitMap (`fitmap-site/`):** mapa interativo para localizar academias e restaurantes saudáveis com filtros e favoritos.
- **Calistenia (`calistenia/`):** módulo em Bootstrap 5 com movimentos com peso corporal, carrossel de fundamentos, checklist semanal com barra de progresso, filtros e montagem de circuito.
- **CronoFit (`cronofit/`):** módulo em Bootstrap 5 para agenda semanal de refeições pré e pós-treino integrado ao acervo do FitChef.
- **FitStretch (`alongamentos/`):** módulo em Bootstrap 5 com biblioteca de alongamentos, mobilidade por região corporal e cronômetro interativo.

## Tecnologias Utilizadas

- HTML5, CSS3 e JavaScript (Vanilla)
- **Bootstrap 5.3.9** (local em `bootstrap/`)
- Menu sanduíche unificado (`menu/`) e banner compartilhado (`propaganda/`)
- Persistência local no navegador com `localStorage`

## Como executar localmente

Abra o arquivo `login.html` (ou `index.html`) diretamente no navegador ou sirva a pasta com um servidor estático, por exemplo:

```bash
python -m http.server 8000
```

## Autores

- **Cauã Danilo Domingos Farrapo**
- **Eduardo Araujo Amaro**
- **Villeneive Dias de Andrade**
- *2º Período — Construção de Páginas Web (CW1)*
