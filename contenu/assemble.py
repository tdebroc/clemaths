# Usage : python3 assemble.py <html source> <html sortie> [fichiers période...]
import sys,re
src,out,files=sys.argv[1],sys.argv[2],sys.argv[3:]
s=open(src).read();a='/* @@PERIODS-START@@ */';b='/* @@PERIODS-END@@ */'
i=s.index(a)+len(a);j=s.index(b)
body='\n'.join(open(f).read().replace('</script','<\\/script') for f in files)
open(out,'w').write(s[:i]+'\n'+body+'\n'+s[j:])
print('assemblé',len(files),'fichiers')
