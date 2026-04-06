# PEND1 - Lista 2: Criação Escalável de Componentes React

Projeto completo da atividade com os 10 desafios implementados em React, incluindo:

- Componentes base
- Props com desestruturação
- useState
- Input controlado
- Renderização condicional com operador ternário
- Bateria extensa de testes automatizados

## Tecnologias

- React 19
- Vite 8
- ESLint 9
- Vitest
- React Testing Library
- User Event

## Componentes Entregues

1. BotaoVerde
2. CabecalhoLoja
3. BotaoUniversal
4. CrachaVisitante
5. AvisoSistema
6. ContadorLikes
7. Disjuntor
8. CampoDigitacao
9. AcessoBancario
10. SenhaSecreta

Todos foram organizados em `src/components` com nome de arquivo e função em PascalCase, conforme as
regras da atividade.

## Estrutura

```text
src/
	__tests__/
		componentes.test.jsx
	components/
		AcessoBancario.jsx
		AvisoSistema.jsx
		BotaoUniversal.jsx
		BotaoVerde.jsx
		CabecalhoLoja.jsx
		CampoDigitacao.jsx
		ContadorLikes.jsx
		CrachaVisitante.jsx
		Disjuntor.jsx
		SenhaSecreta.jsx
	test/
		setup.js
	App.jsx
	App.css
	index.css
```

## Como Rodar

Instalar dependencias:

```bash
npm install
```

Rodar em desenvolvimento:

```bash
npm run dev
```

## Scripts

```bash
npm run dev         # servidor local
npm run build       # build de producao
npm run preview     # preview da build
npm run lint        # analise estatica
npm run test        # bateria completa de testes
npm run test:watch  # testes em modo observacao
```

## Bateria de Testes e Confirmacoes

A suite valida de forma automatica:

- Renderizacao correta dos 10 componentes
- Textos obrigatorios
- Props recebidas e exibidas corretamente
- Estilos inline exigidos pela atividade
- Fluxos de interacao com clique e digitacao
- Comportamento do useState
- Mudancas por operador ternario
- Integracao no App com os 10 cards exibidos

Arquivo principal dos testes:

- `src/__tests__/componentes.test.jsx`

## Resultado

Atividade finalizada com:

- Implementacao completa dos 10 exercicios
- Layout visual responsivo para caber todos os componentes
- README de documentacao completo
- Validacao por lint, testes e build
