# Proyecto 1

**Enlace al video:** https://youtu.be/sYwjc3bGPPY 

## Descripcion general

Este proyecto implementa, desde cero y con tensores PyTorch puros, dos arquitecturas Transformer sobre el corpus SST-2:

1. **Transformer Encoder** para clasificación de sentimientos (positivo/negativo), usando un token especial `[CLS]` cuya representación final se usa para clasificar.
2. **Mini-GPT decoder-only** para modelado de lenguaje, que reutiliza los mismos bloques del encoder pero con mascara causal, para generar texto palabra por palabra.

Ambos modelos comparten la misma arquitectura base (multi-head self-attention, positional encoding sinusoidal, layer normalization, feed-forward network), y la diferencia central entre ellos es únicamente que se enmascara antes del softmax de atención: padding en el encoder, posiciones futuras (mascara causal) en el GPT.

## Como re-generar los pesos

Si el notebook se vuelve a entrenar, los archivos JSON deben regenerarse corriendo la celda de exportacion de pesos en la Parte 3 del notebook, para que el artifact refleje el modelo más reciente.

## Limitaciones conocidas

Ambos modelos se entrenan con un corpus muy pequeño (300 oraciones para clasificación, 400 para el Mini-GPT) y una sola capa de encoder/decoder, por lo que:
- El encoder puede clasificar incorrectamente oraciones con vocabulario poco frecuente o construcciones sutiles, incluso con alta confianza.
- El Mini-GPT genera texto con palabras válidas del vocabulario pero sin coherencia gramatical sostenida más alla de 2-3 palabras.