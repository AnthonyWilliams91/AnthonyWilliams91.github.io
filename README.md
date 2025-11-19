# Claude Code Kanban Board

A powerful, browser-based Kanban board tool designed specifically for managing projects and establishing context between Claude Code sessions.

## Features

### Core Functionality
- **Multiple Boards**: Create and manage multiple project boards
- **Customizable Columns**: Add, edit, delete, and reorder columns to match your workflow
- **Drag & Drop**: Intuitive drag-and-drop interface for moving cards between columns
- **Rich Cards**: Cards support titles, descriptions, priorities, tags, and more

### Claude Code Integration
- **Session Context**: Dedicated session notes area to maintain context between sessions
- **File References**: Link cards to specific files in your project
- **Project Documentation**: Keep track of what Claude is working on across sessions
- **Export/Import**: Share board state between sessions or backup your work

### Card Features
- **Priority Levels**: High, Medium, Low with visual indicators
- **Tags**: Categorize and filter cards with custom tags
- **Session Notes**: Add context-specific notes for Claude Code
- **File References**: Track which files are related to each task
- **Timestamps**: Automatic creation and modification tracking

### Data Management
- **Local Storage**: All data persists in your browser's localStorage
- **Export**: Download boards as JSON files for backup or sharing
- **Import**: Import previously exported boards
- **Search & Filter**: Find cards by text, priority, or tags

## Getting Started

### Accessing the Tool
Open `kanban.html` in your web browser. The tool runs entirely in your browser - no server required!

### Creating Your First Board
1. Click "Create Your First Board" or "New Board"
2. Enter a board name and description
3. Click "Save"
4. Your board comes with default columns: Backlog, To Do, In Progress, Done

### Managing Cards
1. Click "+ Add Card" in any column
2. Fill in the card details:
   - **Title**: Brief description of the task (required)
   - **Description**: Detailed information about the task
   - **Priority**: Visual indicator for task importance
   - **Tags**: Categories like "bug", "feature", "enhancement"
   - **Session Notes**: Context for Claude Code sessions
   - **File References**: Related files in your project
3. Click "Save"

### Moving Cards
- Drag and drop cards between columns to update their status
- Cards automatically save their new position

### Session Context
The Session Context area is perfect for maintaining context with Claude Code:
- Document current project state
- List recent changes or decisions
- Note what Claude should focus on next session
- Track ongoing discussions or issues

## Use Cases with Claude Code

### Project Planning
- Break down features into tasks
- Track implementation progress
- Document architectural decisions

### Bug Tracking
- Create cards for each bug
- Add file references to affected code
- Track fixes through columns

### Context Continuity
- Before ending a session, update session notes
- Document what was completed
- List next steps for Claude
- Reference specific files that need attention

### Code Review Workflow
- Create cards for review items
- Track review status through columns
- Document review comments and decisions

## Technical Details

### Browser Compatibility
- Works in all modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- Uses HTML5 Drag and Drop API
- Data stored in localStorage (typically 5-10MB limit)

### Data Structure
Boards are stored as JSON with the following structure:
```json
{
  "id": "unique-id",
  "name": "Board Name",
  "description": "Board description",
  "sessionNotes": "Context for Claude",
  "columns": [
    {
      "id": "column-id",
      "name": "Column Name",
      "order": 0,
      "cards": [...]
    }
  ]
}
```

### Files
- `kanban.html` - Main application interface
- `kanban.css` - Hacker-themed styling
- `kanban.js` - Complete application logic

## Tips & Best Practices

1. **Regular Backups**: Export your boards regularly using the Export button
2. **Descriptive Titles**: Use clear, actionable card titles
3. **Tag Consistently**: Establish a tagging system and stick to it
4. **Session Notes**: Update before ending each Claude Code session
5. **File References**: Always link cards to related files
6. **Archive Completed**: Export and delete old boards to keep things clean

## Keyboard Shortcuts
- **Drag cards**: Click and hold, then drag
- **Close modals**: Click outside the modal or use Cancel button

## Color Scheme
The board uses a hacker-inspired color scheme matching the Jekyll theme:
- Primary: Neon Green (#00ff41)
- Background: Dark (#0a0e14)
- Cards: Dark Gray (#161b22)
- Text: Light Gray (#c9d1d9)

## Troubleshooting

### Data Not Saving
- Check browser localStorage is enabled
- Ensure you're not in private/incognito mode
- Check available storage space

### Import Failed
- Verify JSON file format is correct
- Ensure file is a valid board export

### Cards Disappearing
- Check if filters are active
- Clear search/filter inputs

## Contributing
This is an open-source tool. Feel free to modify and enhance it for your needs!

---

## About This Repository

This repository uses GitHub Pages with the Jekyll Hacker theme. The Kanban board tool is a standalone application that requires no server-side processing.
