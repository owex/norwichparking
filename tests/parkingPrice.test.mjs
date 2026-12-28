import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const load = path => import('data:text/javascript;base64,' + Buffer.from(fs.readFileSync(new URL(path, import.meta.url))).toString('base64'))
const {priceForStay} = await load('../src/resources/utils/parkingPrice.js')
const {carParks} = await load('../src/resources/data/carParks.js')
const park = id => carParks.find(p=>p.id===id)
test('Eaton Park four-hour band and six-hour boundary are correctly compared',()=>{
 for (const h of [1,2,3,4]) assert.equal(priceForStay(park('eaton-park'),h),2)
 assert.equal(priceForStay(park('eaton-park'),5),5)
 assert.equal(priceForStay(park('eaton-park'),6),6)
})
test('longer council stays use over-five-hour rate; private six-hour band is preserved',()=>{
 assert.equal(priceForStay(park('barn-road'),6),7.8)
 assert.equal(priceForStay(park('chantry-place'),6),11.1)
 assert.equal(priceForStay(park('castle-quarter-1'),6),11)
})
test('NR1 cheapest result changes with duration',()=>{
 const nr1=carParks.filter(p=>p.address.includes('NR1'))
 for (const [hours,id] of [[1,'castle-quarter-1'],[2,'rouen-road'],[4,'rouen-road']]) {
  assert.equal([...nr1].sort((a,b)=>priceForStay(a,hours)-priceForStay(b,hours))[0].id,id)
 }
})
test('unsupported durations are rejected and all selectable prices are valid',()=>{
 assert.throws(()=>priceForStay(park('barn-road'),7),RangeError)
 for(const p of carParks) for(let h=1;h<=6;h++) assert.ok(Number.isFinite(priceForStay(p,h)))
})
