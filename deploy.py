import base64, json, mimetypes, os, sys, urllib.request, urllib.error
sys.path.insert(0, "/tmp/pylibs")
from blake3 import blake3

KEY = sys.stdin.readline().strip()
EMAIL = "spivajohnathan64@gmail.com"
ACCT = "6a46b418508c26278ae2d3373f41da81"
PROJECT = "citizen-audit"
BASE = "https://api.cloudflare.com/client/v4"
SITE = os.path.expanduser("~/workspace/citizen-audit/site")
GK = {"X-Auth-Email": EMAIL, "X-Auth-Key": KEY, "Accept": "application/json"}

def raw(method, path, headers=None, data=None):
    req = urllib.request.Request(BASE + path, method=method, data=data)
    for k, v in (headers or {}).items():
        req.add_header(k, v)
    try:
        with urllib.request.urlopen(req, timeout=180) as r:
            return r.status, r.read().decode()
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode()

def cf_hash(data, path):
    ext = os.path.splitext(path)[1][1:]
    return blake3(base64.b64encode(data) + ext.encode("ascii")).hexdigest()[:32]

files = {}
manifest = {}
for fn in sorted(os.listdir(SITE)):
    blob = open(os.path.join(SITE, fn), "rb").read()
    h = cf_hash(blob, fn)
    manifest["/" + fn] = h
    files[h] = (fn, blob)
print("manifest:", manifest)

st, txt = raw("GET", f"/accounts/{ACCT}/pages/projects/{PROJECT}/upload-token", headers=GK)
jwt = json.loads(txt)["result"]["jwt"]
print("jwt ok")
JH = {"Authorization": f"Bearer {jwt}", "Content-Type": "application/json"}

st, txt = raw("POST", "/pages/assets/check-missing", headers=JH, data=json.dumps({"hashes": list(files.keys())}).encode())
print("check-missing:", st, txt[:200])

payload = []
for h, (fn, blob) in files.items():
    payload.append({"key": h, "value": base64.b64encode(blob).decode("ascii"),
                    "metadata": {"contentType": mimetypes.guess_type(fn)[0] or "application/octet-stream"},
                    "base64": True})
st, txt = raw("POST", "/pages/assets/upload", headers=JH, data=json.dumps(payload).encode())
print("assets upload:", st, txt[:300])
if st != 200:
    sys.exit(1)

st, txt = raw("POST", "/pages/assets/upsert-hashes", headers=JH, data=json.dumps({"hashes": list(files.keys())}).encode())
print("upsert-hashes:", st, txt[:200])

boundary = "----museformboundary7MA4YWxkTrZu0gW"
body = f"--{boundary}\r\nContent-Disposition: form-data; name=\"manifest\"\r\n\r\n".encode() + json.dumps(manifest).encode() + f"\r\n--{boundary}--\r\n".encode()
st, txt = raw("POST", f"/accounts/{ACCT}/pages/projects/{PROJECT}/deployments",
              headers={**GK, "Content-Type": f"multipart/form-data; boundary={boundary}"}, data=body)
print("deployment:", st, txt[:350])
