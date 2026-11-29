import json,re,glob,sys
def sk(v,d=0):
    if isinstance(v,dict): return '{'+', '.join(f'{k}: {sk(x,d+1)}' for k,x in list(v.items())[:(12 if d<1 else 2)])+(' …%d'%len(v) if len(v)>2 and d>=1 else '')+'}'
    if isinstance(v,list): return f'[{len(v)} x '+(sk(v[0],d+1) if v else '')+']'
    return type(v).__name__
for f in sorted(glob.glob(sys.argv[1]+'/*.json')):
    r=json.load(open(f));s=r['turns'][-1]['text'];b=re.findall(r'```(?:json)?\s*(\{.*?\})\s*```',s,re.S)
    if not b: print(f.split('/')[-1],'NO JSON; digits 0-100 lines:',len(re.findall(r'\b\d{2}\s*/\s*100',s)));continue
    try: print(f.split('/')[-1],len(b),sk(json.loads(b[-1]))[:700])
    except Exception as e: print(f.split('/')[-1],'bad',e)
