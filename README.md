# Kanban Board Application

A beautiful, drag-and-drop Kanban board built with Next.js, featuring persistent local storage and dynamic light/dark modes.

## Instructions to Run Locally

1. Open a terminal and navigate to the root directory `kanban-board-zansphere`.
2. Install the necessary dependencies if you haven't yet:
   ```bash
   npm install
   ```
3. Start the project's development server:
   ```bash
   npm run dev
   ```
4. Open the application at [http://localhost:3000](http://localhost:3000) inside your web browser.

## Drag-and-Drop & State Persistence

This application powers its drag-and-drop user experience securely through `@hello-pangea/dnd`, which is the officially recommended community fork of `react-beautiful-dnd` supplying modern, strict mode compatible functionality for React 18.

State persistence is handled effortlessly using the `zustand` state store paired with its powerful `persist` middleware.
When changes are made, such as adding a task or moving a task to a different column, the application calculates the new array mappings inside the frontend state array while instantaneously passing the updated slice configuration down to the browser's `localStorage` framework. Because the state synchronizes asynchronously over local storage, a clean initialization skeleton structure ensures we cleanly bypass Next.js server-side vs client-side hydration issues.

## Design Decisions

- **Color Mapping & Theming**: The theme toggling leverages Next-Themes to establish the `dark:` CSS mappings inside Tailwind. Hovering over different context columns initiates subtle red, yellow, and green translucent boundaries.
- **Subtle Interactions**: I focused on a modern aesthetic featuring rich micro-animations. Task cards pop out using 3D scaling when grabbed, and standard buttons employ background fade behaviors. Deep shadows highlight interactivity in the board framework.
- **Inline Forms**: Creating tasks is constructed dynamically using smooth inline UI input rows as an alternative to pop-up alerts. This creates a much simpler usage loop for the end user.

## Potential Future Improvements

Given more time, here are some features I would implement:
1. **Dynamic Column Control**: Enabling users to create novel kanban structures beyond the base To Do / In Progress / Done column layout. 
2. **Cloud Storage**: Migrating away from relying strictly on client-side local storage mechanisms, giving users proper user authentication to tie board state directly with cloud data tools.
3. **Task Metadata**: Offering extra inputs for descriptions, due dates, checklists, context tags, or associated user badges beyond a direct text title.
