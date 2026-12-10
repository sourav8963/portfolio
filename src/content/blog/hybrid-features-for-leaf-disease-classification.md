---
title: "Why I combined a CNN with handcrafted features to classify leaf diseases"
description: "Notes from a multi-plant leaf disease classifier: EfficientNetB0 plus HOG, GLCM and LBP features across corn, guava and rice."
date: "2026-08-03"
category: "Machine Learning"
tags: ["PyTorch", "Computer Vision", "EfficientNet", "OpenCV"]
---

This project classifies leaf images from three crops — corn, guava and rice — into 13 disease and healthy classes. The original dataset had 10,979 images, and the best model, EfficientNetB0, reached **95.69% test accuracy**.

The interesting part wasn't picking a network. It was deciding what else the model should see.

## Deep features are strong, but not the whole picture

A pretrained EfficientNetB0, fine-tuned with transfer learning in PyTorch, learns rich visual features with relatively few parameters. That's why it's a good fit for a dataset of this size.

But several diseases look very similar at a glance. What separates them is often texture and fine structure — the pattern of spots, the shape of lesion edges — which classic computer-vision descriptors capture explicitly.

## The handcrafted side

Alongside the CNN, I extracted three families of features:

- **HOG (Histogram of Oriented Gradients)** — edge directions, good at describing lesion shape and leaf veins.
- **GLCM (Gray-Level Co-occurrence Matrix)** — texture statistics such as contrast and homogeneity.
- **LBP (Local Binary Patterns)** — local micro-patterns that stay stable under lighting changes.

## Putting them together

The hybrid approach combines the CNN's learned features with these handcrafted descriptors, so the classifier gets both a learned, high-level view and explicit texture and shape cues. Evaluation used scikit-learn's metrics across all 13 classes.

## Takeaways

1. Transfer learning with a compact network like EfficientNetB0 goes a long way on a dataset of ~11k images.
2. Classic descriptors are still useful when classes differ mainly in texture.
3. Report the numbers you can defend: test accuracy on held-out data, per class, not training accuracy.
