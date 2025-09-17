# Personal Tutor Agent - Design Guidelines

## Design Approach
**Selected Approach**: Design System (Material Design inspired)
**Justification**: Education-focused utility application prioritizing clarity, accessibility, and efficient learning workflows. The interface needs to support focused study sessions without visual distractions.

**Key Design Principles**:
- Clarity over decoration - information hierarchy supports learning
- Conversation-focused layout with minimal cognitive load
- Professional academic aesthetic that builds trust
- Accessible design for diverse learning needs

## Core Design Elements

### A. Color Palette
**Primary Colors**:
- Light mode: 220 85% 25% (deep academic blue)
- Dark mode: 220 30% 85% (soft blue-white)

**Background Colors**:
- Light mode: 220 20% 98% (warm white)
- Dark mode: 220 15% 8% (deep charcoal)

**Accent Colors**:
- Success/Correct: 145 70% 45% (forest green)
- Warning/Important: 25 85% 55% (warm orange)
- Neutral: 220 10% 60% (medium gray)

### B. Typography
**Primary Font**: Inter (Google Fonts) - excellent readability for extended study sessions
**Font Hierarchy**:
- Headers: 600 weight, larger sizes for section titles
- Body text: 400 weight, optimized for chat readability
- Code/Technical: 'JetBrains Mono' for any technical content
- Chat messages: 16px base size for comfortable reading

### C. Layout System
**Spacing Units**: Consistent use of Tailwind units 2, 4, 6, and 8
- Tight spacing (p-2, m-2) for compact UI elements
- Standard spacing (p-4, m-4) for component padding
- Generous spacing (p-6, p-8) for section separation and breathing room

**Grid System**: 
- Chat area takes primary focus with 60-70% width on desktop
- Sidebar for class/chapter selection takes 30-40%
- Mobile: stacked layout with drawer navigation

### D. Component Library

**Core Chat Components**:
- **Message Bubbles**: Rounded corners (rounded-2xl), distinct styling for user vs agent messages
- **Input Field**: Clean, prominent with subtle shadow, integrated send button
- **Class/Chapter Selectors**: Dropdown menus with clear visual hierarchy
- **Feature Selection**: Clean button grid or tabs for the three core features
- **Loading States**: Subtle skeleton screens and typing indicators

**Navigation Elements**:
- **Sidebar Navigation**: Clean, collapsible on mobile
- **Feature Tabs**: Clear indication of current mode (topics/Q&A/study plan)
- **Settings/Profile**: Minimal, accessible from header

**Data Display**:
- **Topic Lists**: Ranked list with clear numbering and importance indicators
- **Study Plans**: Structured timeline or checklist format
- **Knowledge Responses**: Well-formatted text with proper spacing

**Forms & Interactions**:
- **Class Selection**: Searchable dropdown with grade levels
- **Chapter Selection**: Organized by subject with clear labeling
- **Question Input**: Multi-line text area with character guidance

### E. Animations
**Minimal Animation Strategy**:
- Subtle fade-ins for new messages (300ms ease)
- Smooth transitions for sidebar collapse/expand
- Gentle pulse for typing indicators
- No decorative or distracting animations during study sessions

## Layout Strategy
**Desktop Layout**:
- Left sidebar (320px): Class/chapter selection and feature modes
- Main chat area: Conversation history and input
- Right panel (optional): Quick reference or study materials

**Mobile Layout**:
- Bottom drawer for class/chapter selection
- Full-screen chat interface
- Hamburger menu for additional options
- Optimized thumb-friendly input areas

## Accessibility Considerations
- High contrast ratios (4.5:1 minimum) for all text
- Consistent dark mode implementation across all components
- Keyboard navigation for all interactive elements
- Screen reader friendly message structure
- Focus indicators clearly visible
- Text size adjustable for visual accessibility

## Content Strategy
**Message Hierarchy**:
- Agent responses use structured formatting
- Important topics displayed as numbered lists
- Study plans use clear timeline or milestone format
- Questions and answers maintain conversation flow

**Visual Feedback**:
- Clear loading states for all AI responses
- Success indicators for completed selections
- Error handling with helpful guidance
- Progress indicators for longer responses

This design creates a focused, distraction-free learning environment that supports the core tutoring features while maintaining professional educational standards.