const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const app = fs.readFileSync('app.js', 'utf8');
function extract(start, end) { const a=app.indexOf(start), b=app.indexOf(end,a); assert.ok(a>=0&&b>a,`trecho ${start}`); return app.slice(a,b); }
const calcSource=extract('export function calculatePlates(', 'function openPlateCalc').replace('export function','function');
const calculate=vm.runInNewContext(calcSource+';calculatePlates',{Error,Number,Math,Map});
const checks=[]; function test(name,fn){try{fn();checks.push(`PASS ${name}`)}catch(e){checks.push(`FAIL ${name}: ${e.message}`)}}
test('cálculo exato simétrico com inventário padrão',()=>{const r=calculate(8,0,[{weight:2,count:10},{weight:1,count:4}]);assert.equal(r.exact,true);assert.equal(r.totalLoad,8);assert.deepEqual(Array.from(r.platesPerSide),[2,2])});
test('considera peso informado da barra',()=>{const r=calculate(10,2,[{weight:2,count:10}]);assert.equal(r.targetPerSide,4);assert.equal(r.totalLoad,10)});
test('respeita estoque limitado e retorna montagem mais próxima',()=>{const r=calculate(12,0,[{weight:2,count:3},{weight:1,count:2}]);assert.equal(r.totalLoad,6);assert.equal(r.exact,false);assert.deepEqual(Array.from(r.platesPerSide),[2,1])});
test('rejeita carga abaixo da barra e carga negativa',()=>{assert.throws(()=>calculate(-1,0,[]));assert.throws(()=>calculate(1,2,[]))});
const validateSource=extract('function validateBackup(obj)','async function importBackup');const validate=vm.runInNewContext(validateSource+';validateBackup',{Error,Number,Array});
test('valida backup e rejeita estrutura/campos inválidos',()=>{assert.equal(validate({data:{sessions:[],metrics:[],plates:[{weight:2,count:10}]}}).sessions.length,0);assert.throws(()=>validate({}));assert.throws(()=>validate({data:{sessions:[{date:'2026-01-01'}]}}));assert.throws(()=>validate({data:{plates:[{weight:0,count:-1}]}}));assert.throws(()=>validate({data:{metrics:[{}]}}))});
test('artefatos PWA, sete dias, armazenamento e navegação presentes',()=>{for(const f of ['index.html','styles.css','app.js','workout-data.js','manifest.webmanifest','sw.js','assets/icon.svg'])assert.ok(fs.existsSync(f),f);assert.equal((fs.readFileSync('workout-data.js','utf8').match(/type:'(?:strength|cardio|rest)'/g)||[]).length,7);assert.match(app,/localStorage\.setItem/);assert.match(app,/hashchange/);assert.match(app,/setInterval|setTimeout/);assert.match(fs.readFileSync('sw.js','utf8'),/caches\.open/) });
console.log(checks.join('\n'));if(checks.some(x=>x.startsWith('FAIL')))process.exitCode=1;

