# Ball Path Physics Simulator 🎯

An interactive physics simulation tool for learning about projectile motion, energy conservation, and kinematics.

## Overview

This web-based simulator allows you to create custom paths, set initial conditions, and observe how a ball behaves under realistic physics. Perfect for students learning mechanics or anyone curious about physics!

## Getting Started

### Running the App

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:8080`

## How to Use

### Step 1: Create a Path

1. **Select Drawing Mode**: Choose between **Line** or **Curve** mode in the control panel
2. **Draw on Canvas**: Click on the canvas to add points
   - **Line Mode**: Creates straight segments between points
   - **Curve Mode**: Creates smooth curved paths through points
3. **Complete Segment**: Click "Complete Segment" when you're done drawing

### Step 2: Place the Bucket (Optional)

1. Click **"Place Bucket"** in the control panel
2. Click anywhere on the canvas to position the target bucket
3. The bucket shows the landing target for your projectile

### Step 3: Configure Physics Parameters

#### Speed Control Modes
- **Constant Speed**: Ball maintains the same speed throughout
- **Height-Based**: Speed calculated from the starting height (potential energy conversion)
- **Time-Based**: Speed calculated to reach a specific flight time

#### Adjustable Parameters
- **Initial Velocity**: Set the starting speed (0-20 m/s)
- **Friction Coefficient**: Add friction to the path (0-1)

### Step 4: Make Predictions (Optional)

Before running the simulation, test your physics knowledge:
1. Open the **Prediction Panel**
2. Enter your predictions for:
   - Initial Total Energy
   - Final Total Energy
   - Energy Loss
   - Efficiency

### Step 5: Run the Simulation

1. Click **"Run Simulation"** to start
2. Watch the ball follow your path
3. Observe real-time energy calculations
4. See if the ball lands in the bucket!

### Step 6: Review Results

After the simulation:
- Compare predicted vs actual values
- View accuracy percentages for each prediction
- Check the energy display for detailed breakdowns

## Features

### Measurements Panel
Toggle to display:
- Distances between points
- Angles of path segments
- Real-time position tracking

### Physics Calculations Panel
View detailed calculations:
- Ramp length and angle
- Time on ramp
- Projectile range and max height
- Time of flight

### Energy Display
Real-time energy tracking:
- Kinetic Energy (KE)
- Potential Energy (PE)
- Total Mechanical Energy
- Energy lost to friction

### Pre-built Questions
Load physics problems from the **Questions Panel** to practice specific concepts.

## Physics Scale

**50 pixels = 1 meter** in all physics calculations

This scale is used for converting canvas coordinates to real-world physics values.

## Keyboard Shortcuts

- **Ctrl/Cmd + Z**: Undo last point

## Tips for Best Results

1. **Start simple**: Create a basic ramp before trying complex curves
2. **Use measurements**: Toggle measurements on to understand your path geometry
3. **Make predictions first**: Test your physics intuition before running simulations
4. **Adjust friction**: See how energy loss affects the outcome
5. **Compare modes**: Try different speed control modes to understand energy relationships

## Technologies Used

- **React 18** with TypeScript
- **Vite** for fast development
- **Tailwind CSS** for styling
- **shadcn/ui** for UI components

## Contributing

Feel free to fork and submit pull requests for improvements!
