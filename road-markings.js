import tags from './road-marking-tags.json' with {type: 'json'};

export const priorityNodes = tags.nodes;
export const roadTags = road => tags.ways[road.dataId ?? road.id] ?? {};
export const express = road => /^(motorway|trunk)(?:_link)?$/.test(road.kind);
// Surveyed blocks with visible kerb restrictions. Side signs follow way direction.
const surveyedKerbs = {
  26581674: {right: 'double'},
  492876801: {right: 'double'},
  152073812: {left: 'double'},
};
const rural = /^(Peak|Magazine Gap|Stubbs|Tai Tam|Shek O|Cape D['’]Aguilar|Deep Water Bay|Repulse Bay|Island|Big Wave Bay|Cape Collinson|South Bay|Victoria) Road$/;
export const hillRoad = road => rural.test(road.en) && !road.one;

export function laneLayout(road) {
  if (roadTags(road).lane_markings === 'no') return {lanes: 1, forward: 1};
  const lanes = Math.min(Math.max(road.lanes || (road.one ? 1 : 2), 1), Math.max(1, Math.round(road.w / 2.35)));
  const t = roadTags(road);
  const directional = Number(t['lanes:forward']) || (lanes - Number(t['lanes:backward']));
  const forward = road.one ? lanes : Math.max(1, Math.min(lanes - 1, directional || Math.ceil(lanes / 2)));
  return {lanes, forward};
}

export function laneBoundaries(road, curve = false) {
  const t = roadTags(road);
  const {lanes, forward} = laneLayout(road);
  const pitch = road.w / lanes;
  const changes = (t['change:lanes'] || t.change || '').split('|');
  const result = [];
  for (let i = 1; i < lanes; i++) {
    const offset = i * pitch - road.w / 2;
    const center = !road.one && i === forward;
    if (center) {
      const f = (t['overtaking:forward'] ?? t.overtaking) === 'no';
      const b = (t['overtaking:backward'] ?? t.overtaking) === 'no';
      if (f !== b) {
        result.push({offset: offset - .13, style: f ? 'solid' : 'long'});
        result.push({offset: offset + .13, style: b ? 'solid' : 'long'});
        continue;
      }
      const style = f || t.change === 'no' || hillRoad(road) || curve || road.deck ? 'double' : 'long';
      result.push({offset, style});
      continue;
    }
    const forwardLane = i < forward || road.one;
    const directional = t[forwardLane ? 'change:forward' : 'change:backward'];
    const travelIndex = forwardLane ? i : lanes - i;
    const blockRight = value => value === 'no' || value === 'not_right' || value === 'only_left';
    const blockLeft = value => value === 'no' || value === 'not_left' || value === 'only_right';
    const blocked = changes.length === lanes && road.one
      ? blockRight(changes[travelIndex - 1]) || blockLeft(changes[travelIndex])
      : changes[0] === 'no' || directional === 'no';
    const rampDivider = express(road) && road.one && lanes > 1 && road.kind.endsWith('_link') && i === lanes - 1;
    result.push({offset, style: blocked || rampDivider ? 'solid' : express(road) ? 'fast' : 'dash'});
  }
  return result;
}

export function edgeMarking(road, side) {
  const t = roadTags(road);
  const bank = side < 0 ? 'left' : 'right';
  const tag = t['marking:' + bank] ?? t['marking:both'];
  const colour = (t['marking:' + bank + ':colour'] ?? t['marking:both:colour']) === 'yellow' ? 'yellow' : 'white';
  if (tag === 'no' || tag === 'gore' || t.lane_markings === 'no') return null;
  if (tag === 'double_solid_line') return {colour, style: 'double'};
  if (tag === 'solid_line') return {colour, style: 'solid'};
  if (tag === 'dashed_line' || tag === 'dash_line') return {colour, style: 'edge'};
  const parking = t['parking:' + bank] ?? t['parking:both'];
  const restriction = t['parking:' + bank + ':restriction'] ?? t['parking:both:restriction'] ?? t['parking:restriction'];
  const schedule = t['parking:' + bank + ':restriction:conditional'] ?? t['parking:both:restriction:conditional'];
  if (/^(lane|street_side|separate|parallel|perpendicular)$/.test(parking)) return null;
  if (restriction === 'no_stopping') return {colour: 'yellow', style: 'double'};
  if (schedule?.includes('no_stopping') || restriction?.includes('no_stopping @')) return {colour: 'yellow', style: 'solid'};
  const surveyed = surveyedKerbs[road.dataId ?? road.id]?.[bank] ??
    (/^(Shek Pai Wan|Aberdeen Main|Hoi Wang|Shing Tai) Road$/.test(road.en) ? 'double' : null) ??
    (/^Shau Kei Wan (Road|Main Street East)$/.test(road.en) ? 'solid' : null);
  if (surveyed && !road.auto && !express(road)) return {colour: 'yellow', style: surveyed};
  if (parking === 'no' && !road.deck && !express(road) && !hillRoad(road) && road.w >= 5.6) {
    return {colour: 'yellow', style: 'solid'};
  }
  if (express(road) || road.deck) return {colour: 'white', style: 'solid'};
  if (hillRoad(road) && road.w >= 6.2) return {colour: 'white', style: road.en === 'Stubbs Road' ? 'edge' : 'solid'};
  return null;
}

const patterns = {dash: [6, 2.5], long: [9, 5.5], edge: [3.7, 1.9], fast: [12, 5]};
export function* markedIntervals(start, end, style, phase = 0) {
  const pattern = patterns[style];
  if (!pattern) {
    if (end > start) yield [start, end];
    return;
  }
  const [period, length] = pattern;
  for (let s = Math.floor((start + phase) / period) * period - phase; s < end; s += period) {
    const from = Math.max(start, s), to = Math.min(end, s + length);
    if (from + .015 < to) yield [from, to];
  }
}

export const pairedOffsets = style => style === 'double' ? [-.14, .14] : [0];
