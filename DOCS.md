# Pomodoro Timer - Application Documentation

## Overview

The Pomodoro Timer is a productivity web application based on the Pomodoro Technique. It helps users manage work sessions (typically 25 minutes) followed by short breaks. The app features a visually appealing tomato-themed UI, customizable timer durations, and selectable notification sounds.

---

## Features

| Feature | Description |
|---------|-------------|
| **Timer Display** | Shows remaining time in MM:SS format |
| **Start/Pause/Reset** | Control buttons to manage the timer |
| **Custom Duration** | Set any duration from 1-180 minutes |
| **Notification Ringtone** | Choose preset sounds or upload custom audio |
| **Alert Ringtone** | Secondary sound option for alerts |

---

## File Structure

```
pomodoro-timer/
├── src/
│   ├── index.html      # Main HTML structure
│   ├── styles.css      # Tomato-themed styling
│   ├── app.js          # Timer logic and event handlers
│   └── assets/         # Audio files (beep.mp3, chime.mp3, etc.)
├── package.json        # Project metadata and scripts
├── README.md           # Quick start guide
└── DOCS.md             # This documentation
```

---

## How It Works

### Timer Logic

1. **Initialization**: Timer loads with default 25 minutes (1500 seconds)
2. **Start**: Creates a 1-second interval that decrements `totalSeconds`
3. **Tick**: Each second, the display updates; when reaching 0, plays notification sound
4. **Pause**: Clears the interval but preserves remaining time
5. **Reset**: Stops timer and restores to the configured duration

### Audio Handling

- Preset sounds load from `assets/` folder
- Custom uploads use `URL.createObjectURL()` for local playback
- Browser autoplay policies require user interaction before sounds can play

---

## User Flow Chart

```mermaid
flowchart TD
    A[User Opens App] --> B[Timer displays 25:00]
    B --> C{User Action?}
    
    C -->|Set Custom Time| D[Enter minutes in Settings]
    D --> E[Timer updates to new duration]
    E --> C
    
    C -->|Select Ringtone| F{Preset or Custom?}
    F -->|Preset| G[Load sound from assets]
    F -->|Custom| H[Open file picker]
    H --> I[Upload audio file]
    I --> J[Audio ready for playback]
    G --> J
    J --> C
    
    C -->|Click Start| K[Timer begins countdown]
    K --> L{Timer > 0?}
    L -->|Yes| M[Decrement 1 second]
    M --> N[Update display]
    N --> L
    
    L -->|No| O[Play notification sound]
    O --> P[Timer complete]
    P --> C
    
    C -->|Click Pause| Q[Stop countdown]
    Q --> R[Preserve remaining time]
    R --> C
    
    C -->|Click Reset| S[Stop countdown]
    S --> T[Restore original duration]
    T --> C
```

---

## Sequence Diagram

```mermaid
sequenceDiagram
    participant U as User
    participant UI as index.html
    participant JS as app.js
    participant Audio as Audio API

    Note over U,Audio: Initialization
    UI->>JS: DOMContentLoaded
    JS->>JS: Initialize totalSeconds = 25 * 60
    JS->>UI: updateDisplay() → "25:00"

    Note over U,Audio: Start Timer Flow
    U->>UI: Click "Start" button
    UI->>JS: startBtn click event
    JS->>JS: isRunning = true
    JS->>JS: setInterval(tick, 1000)
    
    loop Every 1 second
        JS->>JS: totalSeconds -= 1
        JS->>UI: updateDisplay()
    end

    Note over U,Audio: Timer Complete
    JS->>JS: totalSeconds === 0
    JS->>JS: clearInterval()
    JS->>Audio: notificationAudio.play()
    Audio-->>U: 🔔 Sound plays

    Note over U,Audio: Pause Flow
    U->>UI: Click "Pause" button
    UI->>JS: pauseBtn click event
    JS->>JS: isRunning = false
    JS->>JS: clearInterval()

    Note over U,Audio: Reset Flow
    U->>UI: Click "Reset" button
    UI->>JS: resetBtn click event
    JS->>JS: clearInterval()
    JS->>JS: totalSeconds = customMinutes * 60
    JS->>UI: updateDisplay()

    Note over U,Audio: Custom Ringtone Upload
    U->>UI: Select "Upload..." from dropdown
    UI->>JS: ringtoneSelect change event
    JS->>UI: Open file picker
    U->>UI: Select audio file
    UI->>JS: ringtoneFile change event
    JS->>Audio: src = URL.createObjectURL(file)
```

---

## State Diagram

```mermaid
stateDiagram-v2
    [*] --> Idle: App Loaded
    
    Idle --> Running: Start clicked
    Running --> Paused: Pause clicked
    Paused --> Running: Start clicked
    Running --> Idle: Reset clicked
    Paused --> Idle: Reset clicked
    Running --> Complete: Timer reaches 0
    Complete --> Idle: Reset clicked
    
    Idle --> Idle: Settings changed
    Paused --> Paused: Settings changed
```

---

## Component Interaction

```mermaid
graph LR
    subgraph UI Layer
        A[index.html]
        B[styles.css]
    end
    
    subgraph Logic Layer
        C[app.js]
    end
    
    subgraph Browser APIs
        D[setInterval]
        E[Audio API]
        F[File API]
    end
    
    A -->|DOM Elements| C
    B -->|Styling| A
    C -->|Timer tick| D
    C -->|Play sound| E
    C -->|Upload audio| F
```

---

## Key Variables

| Variable | Type | Description |
|----------|------|-------------|
| `totalSeconds` | number | Remaining time in seconds |
| `intervalId` | number | Reference to the running interval |
| `isRunning` | boolean | Timer running state |
| `notificationAudio` | Audio | Sound played when timer completes |
| `alertAudio` | Audio | Secondary alert sound |

---

## Event Listeners

| Element | Event | Action |
|---------|-------|--------|
| `startBtn` | click | Start the countdown |
| `pauseBtn` | click | Pause the countdown |
| `resetBtn` | click | Reset to configured duration |
| `customMinutes` | change | Update timer duration |
| `ringtoneSelect` | change | Load preset or open file picker |
| `alertSelect` | change | Load preset or open file picker |
| `ringtoneFile` | change | Load uploaded audio file |
| `alertFile` | change | Load uploaded audio file |

---

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Edge, Safari)
- Requires JavaScript enabled
- Audio playback requires user interaction due to autoplay policies

---

## Future Enhancements

- [ ] Break timer (5-minute short break, 15-minute long break)
- [ ] Session counter (track completed pomodoros)
- [ ] Desktop notifications
- [ ] Local storage to persist settings
- [ ] Keyboard shortcuts (Space to start/pause)
