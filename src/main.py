import json
from pathlib import Path


CONFIG_FILE = Path("config.json")


def load_config():
    if not CONFIG_FILE.exists():
        return {"project": "Repository Manager", "debug": False}

    with open(CONFIG_FILE, "r") as f:
        return json.load(f)


def main():
    config = load_config()

    print("=" * 40)
    print(f"Starting {config['project']}")
    print(f"Debug Mode: {config['debug']}")
    print("Repository initialized successfully.")
    print("=" * 40)


if __name__ == "__main__":
    main()