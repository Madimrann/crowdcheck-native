# CrowdCheck 📍

> [!NOTE]
> **Status: Personal Project**
> This is a personal project created for experimentation and learning.

CrowdCheck is a mobile application designed to empower users with real-time crowd insights. Built with **React Native** and **Expo**, it leverages community-driven data to help users avoid queues and find the perfect vibe at popular locations.

## 🚀 Overview

This is a **personal project** exploring modern mobile development patterns, focusing on:
- **Interactive Mapping**: Custom map integration with dynamic, status-aware markers.
- **Real-Time Data**: Simulating live crowd density and trend analysis.
- **User Intent System**: A unique "Signal" system enabling users to broadcast intent ("Thinking of going", "On my way") to predict future crowd levels.

## ✨ Key Features

- **Live Crowd Map**: Instant visualization of busy spots with color-coded markers (Red/Orange/Green).
- **Smart Filtering**: Discover places by category (Cafe, Study, Night) or vibe (Viral, Chill, Open Now).
- **Intent Signals**: One-tap actions to signal "On My Way" or "I'm Here", contributing to the community data.
- **Vibe Check**: Detailed place insights including peak times, current trends ("Rising", "Stable"), and user confidence scores.

## 📱 System Workflow

The CrowdCheck system operates on a community-sourced feedback loop:

1.  **Discovery**: Users explore the map or filtered lists to find places nearby.
2.  **Intent Broadcasting**: Before leaving, a user signals **"Thinking of going"** or **"On my way"**, updating the *Incoming* crowd metric.
3.  **Live Contribution**: Upon arrival, users check in (**"I'm here"**), validating the real-time *Current* busyness status.
4.  **Trend Analysis**: The system aggregates these signals to calculate a confidence score and predict if a place is "Heating up" or "Cooling down".

## 🛠️ Tech Stack

- **Framework**: React Native (Expo Go)
- **Language**: TypeScript
- **Navigation**: Expo Router (File-based routing)
- **Maps**: React Native Maps (with custom Web Compatibility wrapper)
- **Styling**: Custom StyleSheet with Reactive Theme Tokens
- **Icons**: Lucide React Native

## 📸 Screenshots

| Home | Explore | Saved |
|:---:|:---:|:---:|
| <img src="assets/screenshots/home-map.png" width="200" /> | <img src="assets/screenshots/explore.png" width="200" /> | <img src="assets/screenshots/saved.png" width="200" /> |

| Place Detail | Profile |
|:---:|:---:|
| <img src="assets/screenshots/place-detail.png" width="200" /> | <img src="assets/screenshots/profile.png" width="200" /> |

## 🏁 Getting Started

1.  **Clone the repository**
    ```bash
    git clone https://github.com/Madimrann/crowdcheck-native.git
    cd crowdcheck-native
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Run the app**
    ```bash
    npx expo start
    ```

## 📝 License

This project is for educational and portfolio purposes.
