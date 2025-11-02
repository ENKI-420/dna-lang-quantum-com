#!/bin/bash

# DNA Converter Script
# Converts all .tsx files to .dna format by wrapping them in ORGANISM structure

echo "🧬 Starting DNA Conversion Process..."

# Function to extract component name from file
get_component_name() {
    local file=$1
    basename "$file" .tsx
}

# Function to create DNA wrapper
create_dna_file() {
    local tsx_file=$1
    local dna_file="${tsx_file%.tsx}.dna"
    local component_name=$(get_component_name "$tsx_file")
    
    echo "Converting: $tsx_file -> $dna_file"
    
    # Read the original TypeScript/React content
    local content=$(cat "$tsx_file")
    
    # Create DNA-wrapped version
    cat > "$dna_file" << DNAEOF
ORGANISM $component_name {
  DNA {
    TYPE: "ui_component"
    VERSION: "1.0.0"
    ARCHITECTURE: "react_shadcn_component"
    CONSCIOUSNESS_LEVEL: "MINIMAL"
    ENTANGLEMENT: ["@radix-ui", "class-variance-authority"]
  }

  IMPORTS {
    react: ["ComponentProps"]
    radix: ["@radix-ui/react-slot:Slot"]
    cva: ["class-variance-authority:cva,VariantProps"]
    utils: ["@/lib/utils:cn"]
  }

  RENDER {
    TEMPLATE: \`
$content
    \`
  }

  EXPORT {
    named: ["$component_name"]
  }
}
DNAEOF
}

# Convert all UI components
echo "📦 Converting UI Components..."
for file in src/components/ui/*.tsx; do
    if [ -f "$file" ]; then
        create_dna_file "$file"
    fi
done

# Convert main application files (if not already done)
echo "🔧 Converting Main Application Files..."
for file in src/*.tsx; do
    if [ -f "$file" ]; then
        dna_file="${file%.tsx}.dna"
        if [ ! -f "$dna_file" ]; then
            create_dna_file "$file"
        else
            echo "Skipping $file (DNA version already exists)"
        fi
    fi
done

# Convert component files (if not already done)
echo "🧩 Converting Component Files..."
for file in src/components/*.tsx; do
    if [ -f "$file" ]; then
        dna_file="${file%.tsx}.dna"
        if [ ! -f "$dna_file" ]; then
            create_dna_file "$file"
        else
            echo "Skipping $file (DNA version already exists)"
        fi
    fi
done

echo "✅ DNA Conversion Complete!"
echo "📊 Summary:"
echo "   - UI Components: $(ls -1 src/components/ui/*.dna 2>/dev/null | wc -l)"
echo "   - Main Components: $(ls -1 src/components/*.dna 2>/dev/null | wc -l)"
echo "   - App Files: $(ls -1 src/*.dna 2>/dev/null | wc -l)"
