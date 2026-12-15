s=require('fs')
for(p of s.readdirSync(i='/input/'))
s.writeFileSync('/output/'+p.slice(0,-2)+'out',
(s.readFileSync(i+p)+'').replace(/.*\n/,'')
.replace(/(.)\1*/g,r=>r.length+r[0]))
