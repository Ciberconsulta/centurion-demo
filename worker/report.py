"""Nightly invoice report (demo)."""
import requests
import yaml


def load_settings(path):
    with open(path) as f:
        return yaml.safe_load(f)


def send(url, payload):
    return requests.post(url, json=payload, timeout=10)
