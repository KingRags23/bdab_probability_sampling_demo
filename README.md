# Marble Bag Probability Sampling Demo

An interactive web-based demonstration for teaching probability concepts to high school students.

## Features

1. **Adjustable Sample Space** - Use sliders to set the number of marbles for each color (red, blue, green, yellow)
2. **Sampling Methods** - Toggle between sampling with or without replacement
3. **Live Probability Display** - See probabilities update in real-time as marbles are drawn
4. **Visual Feedback** - Animated marble bag with drawn marbles displayed separately

## How to Use

1. Open `index.html` in a web browser
2. Adjust the sliders to set up your marble bag
3. Choose sampling method (with/without replacement)
4. Click "Draw a Marble!" to sample
5. Observe how probabilities change!

## Teaching Points

- **With Replacement**: Probabilities stay constant (independent events)
- **Without Replacement**: Probabilities change after each draw (dependent events)
- **Law of Large Numbers**: Observed frequencies approach theoretical probabilities over many draws

## Running Locally

Simply open the `index.html` file in any modern web browser. No server required!

```bash
# Or use a simple server if needed:
python -m http.server 8000
# Then visit http://localhost:8000
```
