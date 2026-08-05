import os
from pathlib import Path


def list_project_files(root="."):
    """Return all project files except hidden ones."""
    files = []

    for path in Path(root).rglob("*"):
        if path.is_file() and not any(part.startswith(".") for part in path.parts):
            files.append(str(path))

    return sorted(files)


def main():
    print("Project Files:")
    for file in list_project_files():
        print(f"- {file}")


if __name__ == "__main__":
    main()