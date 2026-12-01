import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const root=new URL('../',import.meta.url);
const read=async path=>JSON.parse(await readFile(new URL(path,root),'utf8'));
const [published,summary,coverage,inventory]=await Promise.all(['lib/published-laws.json','lib/publication-summary.json','lib/coverage-audit.json','research/SOURCE_INVENTORY.json'].map(read));
const ids=new Set();const fields=['summary','scope','rights','obligations','exemptions','deadlines','authority','penalties','enacted','effective','amendments'];
const unresolved=/\b(?:TBD|TODO|placeholder|unverified|unconfirmed|not established|not confirmed|pending verification|remain(?:s)? (?:outstanding|unresolved))\b/i;
for(const record of published){
 assert(!ids.has(record.id),`Duplicate published record: ${record.id}`);ids.add(record.id);
 assert(!('researchNotes' in record),`Internal working notes entered publication: ${record.id}`);
 for(const field of fields){assert(typeof record[field]==='string'&&record[field].trim(),`Missing ${field}: ${record.id}`);assert(!unresolved.test(record[field]),`Unresolved ${field}: ${record.id}`);}
 if(record.legalStatus)assert(!unresolved.test(record.legalStatus),`Unresolved legal status: ${record.id}`);
 assert(new URL(record.statute).protocol==='https:',`Invalid source: ${record.id}`);
 assert(/^\d{4}-\d{2}-\d{2}$/.test(record.lastReviewed),`Missing source-review date: ${record.id}`);
 assert(record.categories.length>0&&record.categories.every(c=>Number.isInteger(c)&&c>=0&&c<10),`Invalid category: ${record.id}`);
}
assert.equal(new Set(published.map(r=>r.state)).size,50,'Published state coverage changed');
assert.equal(summary.publishedRecords,published.length,'Publication summary is stale');
assert.equal(summary.statesRepresented,50,'State total is stale');
assert.equal(summary.states.length,50,'State summaries are incomplete');
assert.equal(new Set(summary.states.map(s=>s.state)).size,50,'Duplicate state summary');
for(const state of summary.states){
 const records=published.filter(r=>r.state===state.state);
 assert.equal(state.publishedRecords,records.length,`Stale state total: ${state.state}`);
 assert.equal(state.lastSourceReview,records.map(r=>r.lastReviewed).sort().at(-1),`Stale state review: ${state.state}`);
 assert.deepEqual(state.categoriesWithPublishedRecords,[...new Set(records.flatMap(r=>r.categories))].sort((a,b)=>a-b),`Stale state topics: ${state.state}`);
}
assert.equal(coverage.length,500,'State/category coverage is incomplete');
assert.equal(new Set(coverage.map(row=>`${row.state}:${row.category}`)).size,500,'Duplicate coverage row');
for(const row of coverage){
 const records=published.filter(r=>r.state===row.state&&r.categories.includes(row.category));
 assert.deepEqual([...row.lawIds].sort(),records.map(r=>r.id).sort(),`Stale topic coverage: ${row.state}/${row.category}`);
 assert.equal(row.status,records.length?'published':'not_published',`Stale topic status: ${row.state}/${row.category}`);
 assert.deepEqual([...row.sources].sort(),[...new Set(records.map(r=>r.statute))].sort(),`Stale topic sources: ${row.state}/${row.category}`);
}
assert.equal(inventory.publishedRecords,published.length,'Source inventory total is stale');
assert.equal(inventory.uniqueSourceUrls,inventory.sources.length,'Source URL total is stale');
const indexed=new Map(inventory.sources.map(s=>[s.url,s]));
assert.equal(indexed.size,inventory.sources.length,'Duplicate source inventory URL');
for(const source of inventory.sources){
 for(const id of source.recordIds)assert(ids.has(id),`Source references absent record: ${id}`);
}
for(const record of published){
 const sources=[record.url,record.statute,...Object.values(record.fieldSources||{}).flat()];
 for(const url of sources)assert(indexed.get(url)?.recordIds.includes(record.id),`Unindexed source: ${record.id}: ${url}`);
}
const publicAudit=await read('public/research-audit.json');assert(!('recordGaps' in publicAudit),'Internal findings exposed in public download');
assert.equal(publicAudit.publishedRecords,published.length,'Public record count is stale');
assert.deepEqual(publicAudit.states,summary.states,'Public state summary is stale');
console.log(`Publication checks passed: ${published.length} records, 50 states, 500 coverage rows; summaries and source index agree; no unresolved markers or internal notes.`);
