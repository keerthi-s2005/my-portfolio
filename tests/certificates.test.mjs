import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { certifications, experience, personalInfo } from '../src/data/index.js';

test('gallery contains five unique credentials and three internship certificates',()=>{
 assert.equal(new Set(certifications.map(c=>c.id)).size,5);
 assert.equal(certifications.filter(c=>c.category==='Internship').length,3);
 assert.equal(certifications.filter(c=>c.category==='Course').length,2);
 assert.equal(experience[0].period,'June 2026');
 assert.equal(personalInfo.phone,undefined);
});
for (const c of certifications) test(c.id+' has a real PDF and two JPEGs',()=>{
 const asset=path=>readFileSync(new URL('../public'+path,import.meta.url));
 assert.equal(asset(c.fileUrl).subarray(0,5).toString(),'%PDF-');
 for(const path of [c.thumb,c.image]) assert.equal(asset(path).readUInt16BE(0),0xffd8);
});
