# Learning log

## Project baseline

- **MVP (Minimum Viable Product).** The smallest usable version that solves the main problem for real users. Here, an owner publishes a game and a player finds it, reserves a spot, or cancels so someone else can take the spot.
- **Authentication and authorization.** Authentication answers who is signed in. Authorization answers whether that person can take an action, such as publishing a match.
- **Relationships.** A pitch can host many matches. A reservation links one player to one match and lets both have many related records.
- **Concurrent bookings.** A database transaction with a match lock lets the server check and claim a spot in a single operation, even when requests arrive together.

## Markdown files

A file ending in `.md` is a text file for notes. The letters stand for Markdown. Our `README.md` is the note that introduces the project. In it, `# Football match booking` shows up as a big title when you open the preview in VS Code.

For a small project, one `README.md` is usually enough. It explains what the project does and how to run it. Add more files when you have more notes to keep.

## Git setup

- A **repository** is a project folder with a history managed by Git.
- **Staging** selects the file changes to include in the next checkpoint. We stage the project documents explicitly.
- A **commit** saves the staged changes with a message. The first commit records the project plan and related notes.
- A **branch** is a named line of work. Our starting branch is called `main`.

Use `git add` to stage files, `git diff --cached --name-status` to see which files are staged, and `git commit -m "Describe the change"` to save the checkpoint. If you edit a file after staging it, stage it again to include the latest version.

Next task is to create the Laravel and React application structure.
