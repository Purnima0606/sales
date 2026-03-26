const tf = require("@tensorflow/tfjs");

const MONTH_ORDER = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

function normalize(data, min, max) {
  return data.map((v) => (v - min) / (max - min));
}

function denormalize(value, min, max) {
  return value * (max - min) + min;
}

function getNextMonth(month, year) {
  const idx = MONTH_ORDER.indexOf(month);
  if (idx === 11) return { month: "Jan", year: year + 1 };
  return { month: MONTH_ORDER[idx + 1], year };
}

// Sort data by year then month
function sortData(data) {
  return [...data].sort((a, b) => {
    if (a.year !== b.year) return a.year - b.year;
    return MONTH_ORDER.indexOf(a.month) - MONTH_ORDER.indexOf(b.month);
  });
}

function createSequences(data, windowSize) {
  const xs = [], ys = [];
  for (let i = 0; i < data.length - windowSize; i++) {
    xs.push(data.slice(i, i + windowSize));
    ys.push(data[i + windowSize]);
  }
  return { xs, ys };
}

async function trainModel(salesValues, windowSize) {
  const min = Math.min(...salesValues);
  const max = Math.max(...salesValues);
  const normalized = normalize(salesValues, min, max);
  const { xs, ys } = createSequences(normalized, windowSize);

  if (xs.length === 0) return null;

  const model = tf.sequential();
  model.add(tf.layers.lstm({ units: 64, inputShape: [windowSize, 1], returnSequences: false }));
  model.add(tf.layers.dropout({ rate: 0.2 }));
  model.add(tf.layers.dense({ units: 32, activation: "relu" }));
  model.add(tf.layers.dense({ units: 1, activation: "linear" }));
  model.compile({ optimizer: tf.train.adam(0.005), loss: "meanSquaredError" });

  const xsTensor = tf.tensor3d(xs.map((s) => s.map((v) => [v])), [xs.length, windowSize, 1]);
  const ysTensor = tf.tensor2d(ys.map((v) => [v]), [ys.length, 1]);

  await model.fit(xsTensor, ysTensor, {
    epochs: 150,
    batchSize: 8,
    shuffle: true,
    verbose: 0,
  });

  // Predict next value
  const lastWindow = normalized.slice(-windowSize);
  const inputTensor = tf.tensor3d([lastWindow.map((v) => [v])], [1, windowSize, 1]);
  const predNormalized = model.predict(inputTensor).dataSync()[0];
  const predicted = Math.round(denormalize(predNormalized, min, max));

  // R² accuracy
  const predictions = model.predict(xsTensor).dataSync();
  const yMean = ys.reduce((a, b) => a + b, 0) / ys.length;
  const ssTot = ys.reduce((sum, y) => sum + Math.pow(y - yMean, 2), 0);
  const ssRes = ys.reduce((sum, y, i) => sum + Math.pow(y - predictions[i], 2), 0);
  const r2 = Math.max(0, 1 - ssRes / ssTot);

  xsTensor.dispose();
  ysTensor.dispose();
  inputTensor.dispose();
  model.dispose();

  return { predicted, accuracy: r2, min, max };
}

async function forecastSales(salesData) {
  if (!salesData || salesData.length < 6) {
    return {
      history: salesData || [],
      predicted: 0,
      accuracy: "0%",
      trend: "unknown",
      byProduct: {},
      error: "Need at least 6 months of data",
    };
  }

  const sorted = sortData(salesData);
  const WINDOW_SIZE = 4;

  // --- Overall forecast (all products combined) ---
  const monthlyMap = {};
  sorted.forEach((item) => {
    const key = `${item.year}-${item.month}`;
    if (!monthlyMap[key]) monthlyMap[key] = { month: item.month, year: item.year, sales: 0 };
    monthlyMap[key].sales += item.sales;
  });
  const overall = Object.values(monthlyMap);
  const overallValues = overall.map((d) => d.sales);

  const overallResult = await trainModel(overallValues, WINDOW_SIZE);
  const lastEntry = overall[overall.length - 1];
  const next = getNextMonth(lastEntry.month, lastEntry.year);
  const recentAvg = overallValues.slice(-3).reduce((a, b) => a + b, 0) / 3;

  // --- Per-product forecast ---
  const products = [...new Set(salesData.map((d) => d.product))];
  const byProduct = {};

  for (const product of products) {
    const productData = sorted.filter((d) => d.product === product);
    const productValues = productData.map((d) => d.sales);

    if (productValues.length < 6) continue;

    const result = await trainModel(productValues, WINDOW_SIZE);
    if (!result) continue;

    const lastProductEntry = productData[productData.length - 1];
    const productNext = getNextMonth(lastProductEntry.month, lastProductEntry.year);
    const productRecent = productValues.slice(-3).reduce((a, b) => a + b, 0) / 3;

    byProduct[product] = {
      predicted: result.predicted,
      accuracy: (result.accuracy * 100).toFixed(2) + "%",
      trend: result.predicted > productRecent ? "upward" : "downward",
      nextMonth: `${productNext.month} ${productNext.year}`,
      history: productData,
    };
  }

  return {
    history: overall,
    predicted: overallResult?.predicted || 0,
    accuracy: ((overallResult?.accuracy || 0) * 100).toFixed(2) + "%",
    trend: (overallResult?.predicted || 0) > recentAvg ? "upward" : "downward",
    nextMonth: `${next.month} ${next.year}`,
    products,
    byProduct,
  };
}

module.exports = forecastSales;