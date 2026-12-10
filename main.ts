f=require('fs'),i=f.readdirSync('/input')[0],s=f.readFileSync('/input/'+i,'utf8')
f.writeFileSync('/output/'+i.slice(0,-2)+'out',s.replace(/^.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))