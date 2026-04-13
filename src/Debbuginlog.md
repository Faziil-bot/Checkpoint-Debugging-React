# React Debugging Log

## Setup
- Created sample React app with intentional bugs
- Installed React Developer Tools v4.28.0 (Chrome)

## Issues Identified

### Issue 1: Missing Props
- **Component**: UserCard
- **Tool Used**: Components tab → Props panel
- **Problem**: `role` prop was undefined, showing empty in UI
- **Solution**: Added role="Developer" to UserCard component in App.js
- **Verification**: Props panel now shows role: "Developer"

### Issue 2: State Mutation
- **Component**: Counter
- **Tool Used**: Components tab → State panel + Highlight updates
- **Problem**: Directly mutated this.state.user.name
- **Solution**: Used spread operator to create new user object
- **Verification**: State updates properly without mutation warnings

## DevTools Features Used
- ✅ Component tree inspection
- ✅ Props/State inspection
- ✅ Highlight component re-renders
- ✅ Search components by name