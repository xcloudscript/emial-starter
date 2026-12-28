import hashlib, itertools, json, time, urllib.request

def api(path, data=None, token=None):
    headers = {"Content-Type": "application/json", **({"Authorization": f"Bearer {token}"} if token else {})}
    req = urllib.request.Request("https://emial.dev/v1" + path, None if data is None else json.dumps(data).encode(), headers)
    return json.load(urllib.request.urlopen(req, timeout=40))

c = api("/challenge")
nonce = str(next(n for n in itertools.count() if int.from_bytes(hashlib.sha256(f"{c['challenge']}:{n}".encode()).digest(), "big") >> (256 - c["difficulty"]) == 0))
inbox = api("/inboxes", {"challenge_id": c["challenge_id"], "nonce": nonce})
print("Send a verification email to:", inbox["address"], flush=True)
deadline, otp = time.monotonic() + 300, None
while not otp and time.monotonic() < deadline:
    messages = api(f"/inboxes/{inbox['inbox_id']}/messages?wait=20", token=inbox["token"])["messages"]
    otp = next((m["otp_code"] for m in messages if m.get("otp_code")), None)
    if not otp:
        time.sleep(2)
print("OTP:", otp) if otp else exit("No OTP received within 5 minutes.")
