import re,sys
D='/home/claude/lud/'
CSS='<style>.lud{position:absolute;left:0;top:0;overflow:visible;pointer-events:none;z-index:3}@media print{.lud{display:none}}</style>'
b='<!--LUDZIKI-->'+CSS+'<script>'+open(D+'snd.js').read()+open(D+'engine.js').read()+open(D+'kalk.js').read()+'</script><!--/LUDZIKI-->\n'
for f in sys.argv[1:]:
    s=open(f).read(); s=re.sub(r'<!--LUDZIKI-->.*?<!--/LUDZIKI-->\n','',s,flags=re.S)
    i=s.rindex('</body>'); open(f,'w').write(s[:i]+b+s[i:]); print(f,len(s))
