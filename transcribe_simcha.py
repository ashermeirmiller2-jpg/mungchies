#!/usr/bin/env python3
"""
Download and transcribe Simcha shiurim from Google Drive using ElevenLabs STT.
Usage: ELEVENLABS_API_KEY=<key> python3 transcribe_simcha.py
"""

import os
import sys
import time
import requests

SHIURIM = [
    ("1HnEkuX5kulNrX3FfnEB2iTe9F87bl_7b", "Simcha_Part_1_Essence_of_Joy"),
    ("1EfeOn-51Ub9sl3_wt1o9efxH84xEzLRo", "Simcha_Part_2_To_Serve_Him_With_Joy"),
    ("1KMR1VMwYNOFeZVWqh6BPJ7ZzX-3o8d99", "Simcha_Part_3_Joy_of_Life"),
    ("1_V41DIHRZcwj9WJDtOrZaBmZbo96PmEH", "Simcha_Part_4_Happy_Eyes"),
    ("1ouvHvYRFTCEtXQEEno0LZOzQLbende5M", "Simcha_Part_5_Resolution_of_Doubt_Vol1"),
    ("1nkmrFqMKPmApNxn8nZFrtvkYFEiMf6l8", "Simcha_Part_6_Resolution_of_Doubt_Vol2"),
    ("1lLC_cgy_qyIBr7sdo7-Eu1btCfw06iR2", "Simcha_Part_7_Joy_That_Lasts"),
]

API_KEY = os.environ.get("ELEVENLABS_API_KEY", "").strip()
if not API_KEY:
    print("ERROR: Set ELEVENLABS_API_KEY environment variable.")
    sys.exit(1)

OUT_DIR = "transcriptions"
AUDIO_DIR = "audio_cache"
os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(AUDIO_DIR, exist_ok=True)


def download_drive_file(file_id: str, dest: str) -> bool:
    """Download a Google Drive file, handling the virus-scan confirmation page."""
    session = requests.Session()
    url = f"https://drive.google.com/uc?export=download&id={file_id}"
    resp = session.get(url, stream=True, timeout=60)

    # Large files redirect to a confirmation page
    if "Content-Disposition" not in resp.headers:
        # Try to find the confirm token
        confirm = None
        for key, val in resp.cookies.items():
            if "download_warning" in key:
                confirm = val
                break
        if confirm:
            url = f"https://drive.google.com/uc?export=download&id={file_id}&confirm={confirm}"
            resp = session.get(url, stream=True, timeout=60)

    if resp.status_code != 200:
        print(f"  Download failed: HTTP {resp.status_code}")
        return False

    with open(dest, "wb") as f:
        for chunk in resp.iter_content(chunk_size=32768):
            if chunk:
                f.write(chunk)
    return True


def transcribe_file(audio_path: str) -> str | None:
    """Send audio to ElevenLabs speech-to-text and return transcript text."""
    url = "https://api.elevenlabs.io/v1/speech-to-text"
    headers = {"xi-api-key": API_KEY}

    with open(audio_path, "rb") as f:
        files = {"file": (os.path.basename(audio_path), f, "audio/mpeg")}
        resp = requests.post(url, headers=headers, files=files, timeout=600)

    if resp.status_code != 200:
        print(f"  Transcription API error {resp.status_code}: {resp.text[:300]}")
        return None

    data = resp.json()
    return data.get("text") or data.get("transcript") or str(data)


def main():
    for i, (file_id, name) in enumerate(SHIURIM, 1):
        print(f"\n[{i}/{len(SHIURIM)}] {name}")

        audio_path = os.path.join(AUDIO_DIR, f"{name}.mp3")
        transcript_path = os.path.join(OUT_DIR, f"{name}.txt")

        if os.path.exists(transcript_path):
            print("  Already transcribed, skipping.")
            continue

        if not os.path.exists(audio_path):
            print("  Downloading from Google Drive...")
            if not download_drive_file(file_id, audio_path):
                print("  FAILED to download, skipping.")
                continue
            size_mb = os.path.getsize(audio_path) / 1_000_000
            print(f"  Downloaded ({size_mb:.1f} MB)")
        else:
            print("  Audio cached, skipping download.")

        print("  Transcribing via ElevenLabs...")
        text = transcribe_file(audio_path)
        if text is None:
            print("  FAILED to transcribe.")
            continue

        with open(transcript_path, "w", encoding="utf-8") as f:
            f.write(f"{name.replace('_', ' ')}\n")
            f.write("=" * 60 + "\n\n")
            f.write(text)

        print(f"  Saved to {transcript_path}")
        time.sleep(2)  # be polite to the API

    print("\nDone. Transcripts are in the 'transcriptions/' folder.")


if __name__ == "__main__":
    main()
