# 🎸 tuner-test

Um MVP simples de **afinador de instrumentos em navegador**, feito com React + Vite + TypeScript, utilizando a **Web Audio API** para capturar áudio do microfone e detectar a frequência fundamental em tempo real.

> Projeto experimental para validar detecção de pitch antes de evoluir para uma versão mais robusta (com melhorias algorítmicas e possível uso de WebAssembly).

---

## 🚀 Funcionalidades

* 🎤 Captura áudio do microfone
* 🎵 Detecta frequência fundamental via autocorrelation
* 🎼 Converte frequência para nota musical (A4 = 440Hz)
* 📏 Exibe desvio em cents
* 📉 Filtro básico de ruído (RMS threshold)
* 🔁 Suavização exponencial da frequência

---

## 🧱 Stack utilizada

* React
* Vite
* TypeScript
* Web Audio API (nativa do navegador)
* Algoritmo simples de autocorrelation

Não há backend. Tudo roda 100% no cliente.

---

## 📦 Como rodar o projeto

```bash
npm create vite@latest tuner-test
cd tuner-test
npm install
npm run dev
```

Depois:

* Acesse `http://localhost:5173`

---

## ⚠️ Permissões

O navegador solicitará acesso ao microfone.

* Funciona normalmente em `localhost`
* Para usar em celular, é necessário HTTPS

---

## 🧠 Como funciona

### 1️⃣ Captura de áudio

Utiliza:

```ts
navigator.mediaDevices.getUserMedia({ audio: true })
```

O stream é conectado a um `AnalyserNode` da Web Audio API.

---

### 2️⃣ Detecção de frequência

O processo é:

1. Coleta do sinal no domínio do tempo
2. Cálculo do RMS para filtrar silêncio
3. Autocorrelation para estimar período
4. Conversão período → frequência

Fórmula:

```
freq = sampleRate / bestOffset
```

---

### 3️⃣ Conversão frequência → nota

Baseado no padrão MIDI:

```
noteNumber = 12 * log2(f / 440) + 69
```

* 440 Hz = A4
* 69 = número MIDI do A4

Depois:

* Arredonda para nota mais próxima
* Calcula diferença em cents

---

## 📉 Redução de ruído implementada

O MVP inclui:

* Filtro de volume mínimo (RMS threshold)
* Correlação multiplicativa
* Suavização exponencial:

```ts
smoothed = prev * 0.8 + current * 0.2
```

Isso reduz oscilações bruscas.

---

## 🔬 Limitações do MVP

* Algoritmo simples (não usa YIN)
* Pode oscilar em ambientes muito ruidosos
* Não há calibragem alternativa (A4 fixo em 440Hz)
* Sem interface gráfica de ponteiro

---

## 📚 Conceitos utilizados

* Web Audio API
* Processamento digital de sinais (DSP)
* Autocorrelation
* Escala temperada
* Conversão frequência ↔ nota

---

## 🧑‍💻 Objetivo do projeto

Este projeto serve como:

* Prova de conceito de afinador web
* Base para experimentos com DSP no navegador
