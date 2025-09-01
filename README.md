# Enhanced Task Manager Application

A feature-rich task management application with React frontend, simulated backend, and persistent data storage.

## ✨ Features

### Core Functionality
- ✅ Create, read, update, and delete tasks
- ✅ Mark tasks as complete/incomplete with visual feedback
- ✅ Set due dates with overdue and due-soon indicators
- ✅ Priority levels (High, Medium, Low) with color coding
- ✅ Rich task descriptions

### Enhanced User Experience
- 🔍 **Real-time search** - Find tasks by title or description
- 📊 **Task statistics** - Overview of total, pending, completed, overdue, and high-priority tasks
- 💾 **Data persistence** - Tasks automatically saved to localStorage
- ⚡ **Loading states** - Visual feedback during operations
- 🚨 **Error handling** - User-friendly error messages
- ✨ **Smooth animations** - Enhanced visual transitions

### Filtering & Organization
- Filter by priority (High, Medium, Low)
- Filter by status (All, Active, Completed)
- Smart sorting (incomplete tasks first, then by due date and priority)
- Search across task titles and descriptions

### Visual Enhancements
- Modern gradient design
- Responsive layout for all screen sizes
- Color-coded priority indicators
- Due date warnings (overdue in red, due soon in orange)
- Completed task styling with strikethrough
- Hover effects and smooth transitions

## 🚀 How to Use

1. **Setup**: Download all files (index.html, style.css, app.js) into the same folder
2. **Launch**: Open index.html in a modern web browser
3. **Add Tasks**: Use the form on the left to create new tasks with:
   - Title (required)
   - Description (optional)
   - Priority level
   - Due date (optional)
4. **Manage Tasks**: In the task list, you can:
   - ✅ Check off completed tasks
   - ✏️ Edit existing tasks
   - 🗑️ Delete tasks (with confirmation)
   - 📊 View task statistics at the top
5. **Find Tasks**: Use the search bar to quickly locate specific tasks
6. **Filter**: Use dropdown filters to view tasks by priority or status
7. **Data Persistence**: Your tasks are automatically saved and will persist between browser sessions

## 📁 File Structure

- `index.html` - Main HTML file with React CDN imports
- `style.css` - Enhanced styling with animations and responsive design
- `app.js` - React components and simulated backend with localStorage
- `README.md` - This documentation file

## 🛠️ Technologies Used

- **Frontend**: React 18, HTML5, CSS3, JavaScript (ES6+)
- **Build Tools**: Babel (via CDN for JSX transformation)
- **Storage**: localStorage for data persistence
- **Design**: CSS Grid, Flexbox, CSS animations
- **Architecture**: Component-based React with simulated backend

## 🎯 Key Improvements Made

1. **Data Persistence**: Tasks now save automatically to localStorage
2. **Enhanced UX**: Added loading states, error handling, and confirmations
3. **Advanced Features**: Due dates, search functionality, and statistics
4. **Better Design**: Modern styling with animations and improved responsiveness
5. **Smart Organization**: Intelligent task sorting and filtering
6. **Form Validation**: Client-side validation with error messages
7. **Accessibility**: Better keyboard navigation and screen reader support

## 🌟 Browser Compatibility

Works on all modern browsers including:
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📱 Mobile Support

Fully responsive design optimized for:
- Desktop computers
- Tablets
- Mobile phones (portrait and landscape)

## 🔧 Customization

The application is built with modularity in mind. You can easily:
- Modify colors by updating CSS custom properties
- Add new task fields by extending the task object structure
- Implement additional filters or sorting options
- Connect to a real backend API by replacing the BackendServer class

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

---

**Enjoy organizing your tasks! 📝✨**