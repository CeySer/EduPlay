global.KURSE=[];global.LEKTIONEN=[];require('./'+process.argv[2]);
const l=LEKTIONEN.find(x=>x.id===process.argv[3]);
const sum=a=>a.map(q=>q.difficulty+'/'+q.points+(q.grafik?'/G':'')).join(',');
console.log(Object.keys(l).join(','), '| uebung:',Object.keys(l.uebung).map(k=>k+':'+sum(l.uebung[k])).join(' '),'| test:',sum(l.test), Object.keys(l.test[0]).join(','));
console.log(KURSE.filter(k=>/terme_k5|deutsch/.test(k.id)).map(k=>JSON.stringify(k)).join('\n'));
