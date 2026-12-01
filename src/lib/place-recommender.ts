import { placeTypes, type Place } from "./data";

export type PlacePreferenceModel = {
  weights: number[];
  intercept: number;
};

const typeIds = Object.keys(placeTypes) as (keyof typeof placeTypes)[];

export function placeFeatureVector(place: Place): number[] {
  const typeFeatures = typeIds.map((type) => (place.type === type ? 1 : 0));
  return [
    place.score.energy / 25,
    place.score.waste / 25,
    place.score.local / 25,
    place.score.cert / 25,
    ...typeFeatures,
  ];
}

export function placeEcoFeatures(place: Place): number[] {
  return placeFeatureVector(place);
}

export function trainPlacePreferenceModel(places: Place[], positivePlaceIds: Set<string>): PlacePreferenceModel {
  const weights = placeFeatureVector(places[0]).map(() => 0);
  let intercept = 0;

  if (positivePlaceIds.size === 0) {
    return { weights: [0.25, 0.25, 0.25, 0.25, ...weights.slice(4).map(() => 0)], intercept: 0 };
  }

  const positive = places.filter((place) => positivePlaceIds.has(place.id));
  const negative = places.filter((place) => !positivePlaceIds.has(place.id));
  const records = [
    ...positive.flatMap((place) => Array.from({ length: 4 }, () => ({ features: placeFeatureVector(place), label: 1 }))),
    ...negative.map((place) => ({ features: placeFeatureVector(place), label: 0 })),
  ];

  const learningRate = 0.08;
  for (let epoch = 0; epoch < 900; epoch += 1) {
    let interceptGradient = 0;
    const weightGradients = weights.map(() => 0);

    for (const record of records) {
      const logit = intercept + record.features.reduce((sum, value, index) => sum + weights[index] * value, 0);
      const probability = 1 / (1 + Math.exp(-Math.max(-30, Math.min(30, logit))));
      const error = probability - record.label;
      interceptGradient += error;
      record.features.forEach((value, index) => {
        weightGradients[index] += error * value;
      });
    }

    const scale = learningRate / records.length;
    intercept -= scale * interceptGradient;
    weights.forEach((_, index) => {
      weights[index] -= scale * weightGradients[index];
    });
  }

  return { weights, intercept };
}

export function placePreferenceProbability(model: PlacePreferenceModel, place: Place): number {
  const logit = model.intercept + placeFeatureVector(place).reduce(
    (sum, value, index) => sum + (model.weights[index] ?? 0) * value,
    0,
  );
  return 1 / (1 + Math.exp(-Math.max(-30, Math.min(30, logit))));
}

