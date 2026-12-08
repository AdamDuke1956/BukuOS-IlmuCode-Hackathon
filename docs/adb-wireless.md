# Wireless ADB reverse guide

Testing the Vite dev server on a real Android phone over Wi-Fi, without a cable and without exposing the dev server to the network.

## 1. Phone

1. Settings → About phone → tap **Build number** seven times to enable Developer options.
2. Developer options → turn on **Wireless debugging**.
3. Keep the phone and PC on the same Wi-Fi network.
4. Open **Pair device with pairing code** and note the IP address, pairing port, and pairing code.

## 2. PC

```bash
adb devices
adb pair <ip>:<pairPort> <code>
adb connect <ip>:<connectPort>
adb reverse tcp:5173 tcp:5173
adb devices
```

The pairing port and the connect port are **different numbers**: the pair dialog shows the pairing port, and the Wireless debugging screen shows the connect port. `adb devices` must list the phone as `device`, not `unauthorized` or `offline`.

## 3. Dev server

Run from the app folder:

```bash
cd app
npm run dev
```

Vite binds `127.0.0.1:5173`, which is exactly what `adb reverse` forwards.

## 4. Phone browser

Open Chrome and go to `http://localhost:5173`. The reverse rule forwards the phone's own `localhost` to the PC dev server.

`adb reverse` is **Android only**. iPhone Safari cannot use it: it needs the PC's LAN address instead, which the current `127.0.0.1` dev host refuses.

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| Terminal says the dev server moved to port 5174 | Rerun `adb reverse tcp:5174 tcp:5174` for that port |
| Phone rebooted or changed Wi-Fi | Rerun `adb connect` then `adb reverse` |
| `adb devices` shows `unauthorized` | Accept the debugging prompt on the phone |
| Blank page in the browser | Check the dev server terminal is still running |
