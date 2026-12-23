"""Local optional speech analysis. Only release matched timestamps, never substitute ASR text."""
import argparse, difflib, json, unicodedata, re, os
from pathlib import Path
from collections import Counter

def canonical(w):
    return ''.join(c for c in unicodedata.normalize('NFC',w.casefold()) if unicodedata.category(c)[0] in 'LMN')

def run():
    cli=argparse.ArgumentParser()
    cli.add_argument('script')
    cli.add_argument('audio')
    cli.add_argument('output')
    cli.add_argument('--model',default=os.environ.get('KOSA_WHISPER_MODEL','small'))
    cli.add_argument('--language',default='si')
    cli.add_argument('--download',action='store_true')
    args=cli.parse_args()
    from faster_whisper import WhisperModel
    raw=Path(args.script).read_text(encoding='utf-8-sig').strip()
    if raw.startswith(('[','{')):
        plan=json.loads(raw)
        if isinstance(plan,list): plan={'shots':plan}
        lines=[s['text'] for s in plan['shots']]
    else:
        plan={'script':raw}
        lines=[raw]
    expected=[canonical(w) for s in lines for w in s.split() if canonical(w)]
    model=WhisperModel(args.model,device='cpu',compute_type='int8',local_files_only=not args.download)
    chunks,info=model.transcribe(args.audio,language=args.language,word_timestamps=True,beam_size=3,condition_on_previous_text=False)
    words=[w for s in chunks for w in s.words or [] if canonical(w.word)]
    heard=[canonical(w.word) for w in words]
    count=Counter(expected)
    anchors=[]
    for i,j,n in difflib.SequenceMatcher(None,expected,heard,autojunk=False).get_matching_blocks():
        for k in range(n):
            w=words[j+k]
            if w.probability<.40 or w.end<=w.start or (n==1 and (count[expected[i+k]]!=1 or len(expected[i+k])<3)):continue
            if anchors and w.start<anchors[-1][2]:continue
            anchors.append([i+k,round(w.start,3),round(w.end,3),round(w.probability,3)])
    if not expected:raise ValueError('No spoken script')
    plan.update(duration=info.duration,anchors=anchors,recognition={'model':Path(args.model).name,'language':args.language,'matched':len(anchors),'words':len(expected)})
    with open(args.output,'x',encoding='utf8') as f:json.dump(plan,f,ensure_ascii=False,indent=1)
    print(json.dumps(plan['recognition']))
if __name__=='__main__':run()
