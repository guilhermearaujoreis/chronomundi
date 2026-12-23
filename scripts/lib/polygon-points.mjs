import * as d3 from 'd3-geo';

function round4(n) {
  return Number(n.toFixed(4));
}

function normLng(lng) {
  let x = lng;
  while (x > 180) x -= 360;
  while (x < -180) x += 360;
  return x;
}

export function sampleInteriorCandidates(feature, secondaryFeature = null) {
  const isInside = (pt) => {
    if (!d3.geoContains(feature, pt)) return false;
    if (secondaryFeature && !d3.geoContains(secondaryFeature, pt)) return false;
    return true;
  };

  const polys =
    feature.geometry.type === 'Polygon'
      ? [feature.geometry.coordinates]
      : feature.geometry.coordinates;

  const polyFeatures = polys
    .map((coords) => ({
      type: 'Feature',
      properties: {},
      geometry: { type: 'Polygon', coordinates: coords },
    }))
    .sort((a, b) => d3.geoArea(b) - d3.geoArea(a));

  const trySample = (maxPolys, steps, includeVertices) => {
    const found = [];
    for (const pf of polyFeatures.slice(0, maxPolys)) {
      const [cLng, cLat] = d3.geoCentroid(pf);
      const ring = pf.geometry.coordinates[0];
      let minDx = Infinity,
        maxDx = -Infinity,
        minLat = Infinity,
        maxLat = -Infinity;
      for (const [lng, lat] of ring) {
        const dx = normLng(lng - cLng);
        if (dx < minDx) minDx = dx;
        if (dx > maxDx) maxDx = dx;
        if (lat < minLat) minLat = lat;
        if (lat > maxLat) maxLat = lat;
      }
      const spanX = Math.max(maxDx - minDx, 1e-4);
      const spanY = Math.max(maxLat - minLat, 1e-4);

      if (isInside([cLng, cLat])) {
        found.push({ pt: [cLng, cLat], spanX, spanY });
      }

      for (let ix = 1; ix < steps; ix++) {
        for (let iy = 1; iy < steps; iy++) {
          const lng = normLng(cLng + minDx + (spanX * ix) / steps);
          const lat = minLat + (spanY * iy) / steps;
          if (isInside([lng, lat])) {
            found.push({ pt: [lng, lat], spanX, spanY });
          }
        }
      }

      if (includeVertices) {
        for (let i = 0; i < ring.length - 1; i++) {
          const a = ring[i];
          const b = ring[(i + Math.max(2, Math.floor(ring.length / 5))) % (ring.length - 1)];
          const midLng = normLng(cLng + (normLng(a[0] - cLng) + normLng(b[0] - cLng)) / 3);
          const midLat = (a[1] + b[1] + cLat) / 3;
          if (isInside([midLng, midLat])) {
            found.push({ pt: [midLng, midLat], spanX, spanY });
          }
        }
      }
    }
    return found;
  };

  let raw = trySample(6, 7, false);
  if (raw.length < 10) {
    raw = trySample(12, 13, true);
  }
  if (raw.length === 0) {
    throw new Error(`No interior points found for feature ${feature.id}`);
  }

  return raw.map((c) => c.pt);
}

export function computeDistractorPoints(feature, capitalCoords, secondaryFeature = null) {
  const candidates = sampleInteriorCandidates(feature, secondaryFeature);
  const [centerLng] = d3.geoCentroid(feature);
  const projection = d3
    .geoMercator()
    .rotate([-centerLng, 0])
    .fitExtent(
      [
        [18, 18],
        [282, 282],
      ],
      feature
    );

  const capLngLat = [capitalCoords[1], capitalCoords[0]];
  const capPx = projection(capLngLat) || [150, 150];

  const projected = candidates
    .map((lngLat) => ({
      lngLat,
      px: projection(lngLat),
    }))
    .filter((item) => item.px && Number.isFinite(item.px[0]) && Number.isFinite(item.px[1]));

  const chosenPx = [capPx];
  const chosenLngLat = [];

  for (let k = 0; k < 3; k++) {
    let best = null;
    let bestScore = -Infinity;
    for (const cand of projected) {
      if (
        chosenLngLat.some(
          (prev) =>
            Math.abs(prev[0] - cand.lngLat[0]) < 1e-4 &&
            Math.abs(prev[1] - cand.lngLat[1]) < 1e-4
        )
      ) {
        continue;
      }
      let minDist = Infinity;
      for (const p of chosenPx) {
        const d = Math.hypot(cand.px[0] - p[0], cand.px[1] - p[1]);
        if (d < minDist) minDist = d;
      }
      const distCenter = Math.hypot(cand.px[0] - 150, cand.px[1] - 150);
      const score = minDist - distCenter * 0.08;
      if (score > bestScore) {
        bestScore = score;
        best = cand;
      }
    }
    if (!best) {
      throw new Error(`Could not find 3 distinct interior distractor points for ${feature.id}`);
    }
    chosenPx.push(best.px);
    chosenLngLat.push(best.lngLat);
  }

  return chosenLngLat.map(([lng, lat]) => {
    const pt = [round4(lat), round4(lng)];
    if (
      d3.geoContains(feature, [pt[1], pt[0]]) &&
      (!secondaryFeature || d3.geoContains(secondaryFeature, [pt[1], pt[0]]))
    ) {
      return pt;
    }
    return [Number(lat.toFixed(6)), Number(lng.toFixed(6))];
  });
}

export function computeSafeCentroid(feature) {
  const [cLng, cLat] = d3.geoCentroid(feature);
  return [round4(cLat), round4(cLng)];
}
