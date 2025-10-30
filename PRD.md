# DNA-Lang Specification Framework & NQRE Platform

An interactive platform for exploring and designing self-evolving organisms using the DNA-Lang framework for quantum computing and autonomous agent systems.

**Experience Qualities**:
1. **Scientific Precision** - Interface conveys technical depth and research-grade rigor through structured layouts and mathematical notation support
2. **Exploratory Flow** - Users can seamlessly navigate between organism examples, syntax documentation, and live visualization of SENSE-ACT-EVOLVE cycles
3. **Techno-Organic Aesthetic** - Design balances biological metaphors (DNA strands, organisms, evolution) with quantum/computing visuals (circuits, coherence graphs)

**Complexity Level**: Light Application (multiple features with basic state)
- Multiple interconnected views showing organism structure, syntax reference, and architectural blueprints without requiring complex backend orchestration

## Essential Features

### Feature 1: Interactive Organism Viewer
- **Functionality**: Display complete DNA-Lang organisms with syntax highlighting and collapsible sections (DNA, STATES, SENSES, ACTS, EVOLVE)
- **Purpose**: Enable users to study organism architecture and understand the SENSE-ACT-EVOLVE pattern
- **Trigger**: User selects from organism library (QuantumSwarm, DevFlow_CopilotAgent) or switches tabs
- **Progression**: Select organism → View expands with syntax highlighting → Click section headers to collapse/expand → Hover keywords for tooltips
- **Success criteria**: All organism blocks render with proper indentation, color-coded keywords visible, smooth section transitions

### Feature 2: NQRE Architecture Visualizer
- **Functionality**: Interactive diagram showing the three-tier architecture (Core Organism, Backend Integration, Auto-Advancement Loop)
- **Purpose**: Illustrate how DNA-Lang organisms connect to quantum hardware and achieve autonomous evolution
- **Trigger**: User navigates to Architecture tab
- **Progression**: View architecture diagram → Hover components to see descriptions → Click to see code examples → Animate SENSE→ACT→EVOLVE flow
- **Success criteria**: Diagram renders with clear component boundaries, hover states reveal details, animation loop demonstrates cycle

### Feature 3: Syntax Specification Browser
- **Functionality**: Comprehensive reference of DNA-Lang keywords, structures, and patterns with live examples
- **Purpose**: Serve as documentation for creating new organisms
- **Trigger**: User opens Syntax Reference tab or searches for specific keyword
- **Progression**: Browse categories (DNA blocks, SENSE patterns, ACT operations, EVOLVE policies) → Select item → View syntax template + example → Copy to clipboard
- **Success criteria**: All DNA-Lang constructs documented, search filters results, copy functionality works

### Feature 4: Organism Designer (Lite)
- **Functionality**: Simple form-based interface to configure a basic organism's DNA parameters and generate code
- **Purpose**: Allow users to experiment with creating custom organisms
- **Trigger**: User clicks "Create Organism" button
- **Progression**: Enter domain name → Select evolution rate → Add SENSE/ACT blocks from templates → Preview generated DNA-Lang code → Export/download
- **Success criteria**: Form updates preview in real-time, generated code is valid DNA-Lang syntax

## Edge Case Handling
- **Empty organism selection**: Show placeholder with "Select an organism to begin" message
- **Invalid syntax in designer**: Highlight errors in preview with helpful correction hints
- **Mobile viewport**: Stack sections vertically, ensure code blocks have horizontal scroll
- **No browser support for math rendering**: Fallback to plain LaTeX notation strings

## Design Direction

The design should feel precise and futuristic yet organic—like viewing quantum phenomena through a biological lens. A serious, research-focused aesthetic with moments of visual elegance when showing evolutionary processes. Minimal interface serves the complex content.

## Color Selection

**Triadic (Quantum + Bio + Energy)** - Three equally spaced colors representing quantum states (cyan-blue), biological systems (green), and computational energy (violet-purple)

- **Primary Color**: Deep Quantum Blue `oklch(0.45 0.15 250)` - Conveys scientific precision and quantum computing domain
- **Secondary Colors**: 
  - Bioluminescent Green `oklch(0.65 0.18 145)` for biological/evolutionary elements (DNA, EVOLVE blocks)
  - Neural Violet `oklch(0.55 0.14 290)` for computational/ACT operations
- **Accent Color**: Entanglement Cyan `oklch(0.75 0.12 200)` for interactive elements, highlights, and focus states
- **Foreground/Background Pairings**:
  - Background (Deep Space `oklch(0.12 0.02 250)`): Foreground `oklch(0.95 0.01 250)` - Ratio 15.2:1 ✓
  - Card (Dark Slate `oklch(0.18 0.03 250)`): Foreground `oklch(0.95 0.01 250)` - Ratio 12.8:1 ✓
  - Primary (Quantum Blue `oklch(0.45 0.15 250)`): White text `oklch(1 0 0)` - Ratio 7.1:1 ✓
  - Secondary (Muted Blue `oklch(0.25 0.05 250)`): Foreground `oklch(0.95 0.01 250)` - Ratio 9.5:1 ✓
  - Accent (Entanglement Cyan `oklch(0.75 0.12 200)`): Dark text `oklch(0.12 0.02 250)` - Ratio 11.8:1 ✓

## Font Selection

Typography should convey technical precision while maintaining readability for complex code structures. Use monospace for code, sans-serif for UI, with clear hierarchy for nested organism blocks.

- **Typographic Hierarchy**:
  - H1 (Page Title): Inter Bold/32px/tight letter-spacing (-0.02em)
  - H2 (Section Headers): Inter SemiBold/24px/normal spacing
  - H3 (Organism Names): JetBrains Mono Medium/20px/normal
  - Body Text: Inter Regular/16px/relaxed line-height (1.6)
  - Code Blocks: JetBrains Mono Regular/14px/1.5 line-height
  - Keywords: JetBrains Mono SemiBold/14px (syntax highlighted)
  - Captions: Inter Regular/13px/muted color

## Animations

Animations should reflect the biological evolution and quantum state transitions—smooth, purposeful movements that guide attention through the SENSE-ACT-EVOLVE cycle without being distracting.

- **Purposeful Meaning**: Use subtle pulse animations for "active" organism states, smooth expand/collapse for code sections, flowing particle effects to show data moving through SENSE→ACT→EVOLVE pipeline
- **Hierarchy of Movement**: 
  - High priority: SENSE-ACT-EVOLVE cycle animation (guides understanding)
  - Medium: Tab transitions, section expand/collapse
  - Low: Hover states on buttons, syntax keyword highlights

## Component Selection

- **Components**: 
  - `Tabs` for switching between organisms, architecture, syntax reference
  - `Card` for organism blocks, component descriptions, syntax examples
  - `ScrollArea` for code viewers and long organism definitions
  - `Collapsible` for DNA/SENSES/ACTS/EVOLVE section toggles
  - `Badge` for organism metadata (domain, evolution_rate, security_level)
  - `Button` for actions (create organism, copy code, export)
  - `Input` and `Select` for organism designer form
  - `Separator` between major sections
  - `Tooltip` for keyword definitions and hover explanations
  
- **Customizations**: 
  - Syntax-highlighted code display (custom component with keyword detection)
  - Animated NQRE architecture diagram (SVG with framer-motion)
  - DNA helix visualization background pattern (CSS/Canvas)
  
- **States**: 
  - Buttons: Default (subtle border), Hover (accent glow), Active (bright accent), Disabled (low opacity)
  - Code sections: Collapsed (show first 2 lines + expand icon), Expanded (full code + scroll)
  - Organism status: Active (pulsing glow), Dormant (static), Evolving (animated border)
  
- **Icon Selection**: 
  - `Dna` for organisms and genetic operations
  - `Eye` for SENSE functions
  - `Lightning` for ACT operations
  - `GitBranch` for EVOLVE policies
  - `Cpu` for quantum computing elements
  - `Code` for syntax reference
  - `Play` for animation triggers
  - `Copy` for code copying
  - `Download` for export functions
  
- **Spacing**: Use 4/8/16/24/32px spacing scale (Tailwind: gap-1/2/4/6/8), generous padding in cards (p-6), tight in code blocks (p-4)

- **Mobile**: 
  - Stack tabs vertically on mobile
  - Code blocks get full width with horizontal scroll
  - Architecture diagram scales down, simplifies to vertical flow
  - Organism designer becomes single-column form
  - Hide secondary panels, focus on primary content area
