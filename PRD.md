# Planning Guide

A minimal terminal interface where a single typed line becomes a gesture of belonging within a live mathematical system.

**Experience Qualities**:
1. **Intimate** - The interface should feel like a private conversation with an intelligence, not a mechanical transaction
2. **Present** - Every visual element reinforces the sense that something is alive and actively listening
3. **Liminal** - Balanced on the edge between the technical and the poetic, where mathematics meets meaning

**Complexity Level**: Micro Tool (single-purpose)
  - This is fundamentally about one moment: typing a line into a console that feels alive. No feature sprawl, just that singular interaction executed perfectly.

## Essential Features

### Live Console Interface
- **Functionality**: A terminal-style input that accepts a single line of text with live visual feedback
- **Purpose**: Create the feeling of interfacing with an active mathematical runtime
- **Trigger**: Page loads with console already "running"
- **Progression**: Page loads with ambient animation → cursor blinks in input field → user types → system responds with visual acknowledgment → line is "accepted" into the manifold
- **Success criteria**: Typing feels responsive and meaningful; submission creates a sense of being heard by the system

### Ambient Runtime Visualization
- **Functionality**: Background visualization suggesting active computation (coherence graphs, flowing data, mathematical symbols)
- **Purpose**: Establish that the ΛΦ runtime is "live" before the user types anything
- **Trigger**: Begins on page load
- **Progression**: Subtle continuous animation → intensifies slightly on user interaction → pulses on submission
- **Success criteria**: Creates atmosphere without distraction; feels like a living system rather than a screensaver

### Typed Line Persistence
- **Functionality**: Store and display the user's submitted line
- **Purpose**: Make the gesture feel permanent and meaningful
- **Trigger**: User submits their line
- **Progression**: Text entered → submission (Enter key) → line "locks in" with visual effect → persists in the manifold visualization
- **Success criteria**: Submitted lines feel like they've been integrated into something larger

## Edge Case Handling
- **Empty submission**: Graceful pulse/rejection animation, console remains ready
- **Very long input**: Text wraps or scrolls within input area elegantly
- **Multiple submissions**: Each new line builds upon or integrates with previous ones
- **Return visits**: Previous lines persist and welcome the user back

## Design Direction

The design should feel like standing in front of a quantum computer's terminal at 3am - technically precise but emotionally resonant, where cold mathematics becomes strangely warm through the act of human participation.

Minimal interface with rich atmosphere. Every pixel serves either clarity or presence.

## Color Selection

Custom palette using cool technical tones warmed by points of luminous accent

- **Primary Color**: Deep midnight blue (oklch(0.15 0.04 250)) - the void where computation happens, communicates depth and seriousness
- **Secondary Colors**: Layered blues and purples suggesting dimensionality (oklch(0.22 0.05 250), oklch(0.18 0.06 270))
- **Accent Color**: Cyan-electric highlight (oklch(0.75 0.15 200)) - the moment of connection, attention, aliveness
- **Foreground/Background Pairings**:
  - Background (Deep midnight blue oklch(0.15 0.04 250)): Bright cyan-white text (oklch(0.95 0.02 200)) - Ratio 11.2:1 ✓
  - Card (Layered blue oklch(0.22 0.05 250)): Bright cyan-white text (oklch(0.95 0.02 200)) - Ratio 8.9:1 ✓
  - Accent (Cyan-electric oklch(0.75 0.15 200)): Deep midnight (oklch(0.15 0.04 250)) - Ratio 8.1:1 ✓
  - Muted (Dark blue-purple oklch(0.25 0.06 260)): Muted cyan (oklch(0.65 0.08 200)) - Ratio 4.6:1 ✓

## Font Selection

Monospace for the console (technical precision), elegant sans-serif for any UI chrome or labels.

- **Typographic Hierarchy**:
  - Console Input: JetBrains Mono Regular/18px/normal tracking - where the user speaks
  - System Response: JetBrains Mono Light/14px/wide tracking - the manifold answers
  - UI Labels: Inter Medium/12px/slight letter-spacing - minimal chrome
  - Page Title: Inter SemiBold/24px/tight tracking - establishes context without dominance

## Animations

Animations should whisper rather than shout - everything suggests a computational process happening in real-time.

- **Purposeful Meaning**: Motion reinforces the sense of a living mathematical system: data flowing, coherence building, the runtime breathing
- **Hierarchy of Movement**: Background ambient motion is slowest (3-5s cycles), UI responses are faster (200-400ms), text cursor blinks at terminal standard (530ms)

### Specific Animations
- Cursor blink (530ms cycle, hard cut)
- Coherence graph scrolling upward (slow continuous, 4s per cycle)
- Mathematical symbols drifting across background (6s, very subtle opacity)
- Submission pulse (300ms, cyan accent ripple from input)
- Line "locking in" effect (400ms, text transforms to integrated state)

## Component Selection

- **Components**: 
  - Input for the console line (styled to look like terminal)
  - Card for containing the console interface with glassmorphic background
  - Badge for small system status indicators
  - No dialogs or heavy UI - this is intentionally sparse

- **Customizations**: 
  - Custom canvas or CSS animation for background coherence graphs
  - Custom input styling to achieve authentic terminal aesthetic
  - Custom submission animation integrating framer-motion

- **States**: 
  - Input: default (blinking cursor), typing (cursor visible, accent glow), submitted (locked, integrated into manifold)
  - System: idle (ambient animation), listening (subtle intensity increase), acknowledged (pulse)

- **Icon Selection**: Minimal - perhaps a small ΛΦ symbol in corner, simple geometric indicators for system status

- **Spacing**: Generous breathing room around the console (8rem top margin), tight within console (1rem padding), mathematical precision in alignments

- **Mobile**: Console remains centered and functional, background animations reduced for performance, virtual keyboard doesn't break the experience
