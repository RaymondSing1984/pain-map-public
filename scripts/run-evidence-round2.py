"""Sequential, resumable CLI-based NotebookLM screening. Does not approve content."""
import json
import subprocess
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'audits/2026-10-19-round2'
CLI = str(Path.home() / '.local/bin/notebooklm.exe')
manifest = json.loads((OUT / 'manifest.json').read_text(encoding='utf-8-sig'))

def save(name, value):
    (OUT / name).write_text(json.dumps(value, ensure_ascii=False, indent=2), encoding='utf-8')

def progress():
    done = []
    for b in manifest['batches']:
        path = OUT / (b['name'] + '.response.json')
        if path.exists():
            r = json.loads(path.read_text(encoding='utf-8-sig'))
            missing = [i for i in b['ids'] if i not in r.get('answer', '')]
            done.append({'batch': b['name'], 'count': len(b['ids']), 'missing_ids': missing, 'references': len(r.get('references', [])), 'status': 'model-screened-pending-evidence-review'})
    save('progress.json', {'updated_utc': datetime.now(timezone.utc).isoformat(), 'requested': 180, 'responses_saved': sum(b['count'] for b in done), 'prior_screened': 20, 'clinical_approved': 0, 'batches': done})

auth = subprocess.run([CLI, 'auth', 'check', '--test', '--passive', '--json'], capture_output=True, text=True, encoding='utf-8', timeout=120)
if auth.returncode:
    raise SystemExit('Authentication preflight failed')
a = json.loads(auth.stdout)
if a.get('status') != 'ok' or a.get('checks', {}).get('token_fetch') is not True:
    raise SystemExit('Authentication preflight did not pass')
save('preflight.json', {'status': a['status'], 'token_fetch': True, 'cli_version': '0.8.5'})
discovery = subprocess.run([CLI, 'source', 'list', '-n', manifest['notebook_id'], '--json'], capture_output=True, text=True, encoding='utf-8', timeout=120)
if discovery.returncode:
    raise SystemExit('Source discovery failed')
sources = json.loads(discovery.stdout)
save('sources.json', sources)
ready = {s['id'] for s in sources['sources'] if s['status'] == 'ready'}
for b in manifest['batches']:
    if b['source_id'] not in ready:
        raise SystemExit('Selected source not ready: ' + b['name'])
    dest = OUT / (b['name'] + '.response.json')
    if dest.exists():
        continue
    cmd = [CLI, 'ask', '-n', manifest['notebook_id'], '-s', b['source_id'], '--json', '--timeout', '180', '--prompt-file', str(OUT / (b['name'] + '.prompt.txt'))]
    try:
        r = subprocess.run(cmd, capture_output=True, text=True, encoding='utf-8', timeout=240)
    except subprocess.TimeoutExpired:
        save(b['name'] + '.error.json', {'error': 'local-process-timeout', 'batch': b['name']})
        progress()
        raise SystemExit('Stopped at timeout: ' + b['name'])
    if r.returncode:
        save(b['name'] + '.error.json', {'exit_code': r.returncode, 'stdout': r.stdout, 'stderr': r.stderr})
        progress()
        raise SystemExit('Stopped at failed request: ' + b['name'])
    data = json.loads(r.stdout)
    if not data.get('answer'):
        raise SystemExit('Empty answer: ' + b['name'])
    if any(ref.get('source_id') != b['source_id'] for ref in data.get('references', [])):
        save(b['name'] + '.unexpected-source.json', data)
        raise SystemExit('Unexpected citation source: ' + b['name'])
    save(b['name'] + '.response.json', data)
    (OUT / (b['name'] + '.md')).write_text(data['answer'], encoding='utf-8')
    progress()
    print(f"{b['name']}: {len(b['ids'])} saved; {len(data.get('references', []))} references", flush=True)
progress()
print('All 180 model responses saved; evidence review still required.', flush=True)
