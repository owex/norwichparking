import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const {distanceKm, distanceLabel} = await import('data:text/javascript;base64,' + Buffer.from(fs.readFileSync(new URL('../src/resources/utils/nearest.js', import.meta.url))).toString('base64'))
const coordinates = JSON.parse(fs.readFileSync(new URL('../src/resources/data/coordinates.json', import.meta.url)))
test('all 32 council pins are numeric coordinates within Norwich', () => {
  assert.equal(Object.keys(coordinates).length, 32)
  for (const point of Object.values(coordinates)) {
    assert.ok(point.latitude > 52.5 && point.latitude < 52.8)
    assert.ok(point.longitude > 1.1 && point.longitude < 1.5)
    assert.ok(point.source.startsWith('https://www.norwich.gov.uk/'))
  }
})
test('Haversine distance handles coincident points, symmetry and known distances', () => {
  const a = {latitude:0, longitude:0}, b = {latitude:0, longitude:1}
  assert.equal(distanceKm(a,a),0)
  assert.ok(Math.abs(distanceKm(a,b) - 111.195) < .01)
  assert.equal(distanceKm(a,b),distanceKm(b,a))
})
test('a visitor at Rose Lane is ranked closest to Rose Lane', () => {
  const pins = Object.entries(coordinates).filter(([,point]) => point.source.endsWith('car-park') || point.source.endsWith('car-parks'))
  assert.equal(pins.length,14)
  pins.sort((a,b) => distanceKm(coordinates['rose-lane'],a[1])-distanceKm(coordinates['rose-lane'],b[1]))
  assert.equal(pins[0][0],'rose-lane')
})
test('distance labels use metres nearby and kilometres further away', () => {
  assert.equal(distanceLabel(.234),'230 m')
  assert.equal(distanceLabel(1.234),'1.2 km')
})
