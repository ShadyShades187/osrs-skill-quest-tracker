# Old School RuneScape Skills & Quests Tracker

Created by Nathaniel Rodriguez for CS 319 - Fundamentals of Software Engineering.

## Project Description

This application helps Old School RuneScape players track their skill levels, experience points, target levels, and quest completion.

The project was developed over three sprints. Sprint 1 introduced skill tracking and saving progress. Sprint 2 added skill sorting, XP-to-target calculations, and automated testing. The final sprint added quest tracking and an account dashboard.

## Features

### Skills

- View all 24 OSRS skills.
- Enter current skill levels, XP, and target levels.
- Calculate XP needed to reach the next level.
- Calculate XP needed to reach a target level.
- Sort skills from lowest to highest or highest to lowest.
- Restore the original skill order.
- Save skill progress using browser local storage.
- Display error messages for invalid values.

### Quests

- View 24 free-to-play quests.
- Mark quests as completed using checkboxes.
- View the number of completed quests.
- Save quest progress using browser local storage.

### Dashboard

- View the account's total skill level.
- View the account's total XP.
- View the number of completed free-to-play quests.
- Display information from saved skill and quest progress.

## Technologies Used

- HTML
- CSS
- JavaScript
- Browser Local Storage
- Node.js
- Vitest for automated testing

## How to Run

1. Download the project files from GitHub.
2. Extract the downloaded ZIP file.
3. Open the project folder.
4. Double-click index.html to open the application in a web browser.
5. Use the navigation buttons to switch between Skills, Quests, and Dashboard.

No additional software is required to run the application.

## How to Use

1. Open the Skills page and enter your current levels, XP, and target levels.
2. Use the sorting dropdown to organize your skills.
3. Click Save Progress to save your skill information.
4. Open the Quests page and check off completed quests.
5. Click Save Quest Progress.
6. Open the Dashboard page to view your saved account totals.

## Automated Testing

The project includes 12 automated tests using Vitest.

To run the tests on Windows:

1. Install Node.js.
2. Open a terminal in the main project folder.
3. Install the testing dependencies:

   npm.cmd install

4. Run the tests:

   npm.cmd test

The Tests folder contains two test files:

- sortLogic.test.mjs tests skill sorting, default order, invalid sorting options, and preservation of original data.
- xpTargetLogic.test.mjs tests XP calculations, completed targets, invalid inputs, and the level 99 XP requirement.

## SOLID Principles

Two SOLID principles were applied during Sprint 2:

- Single Responsibility: Sorting and XP calculations were separated into their own JavaScript files instead of being handled entirely within script.js.
- Open/Closed: The sorting logic uses separate sorting methods so additional sorting options can be added without changing the main sorting function.

## Current Limitations

- Quest tracking currently includes only free-to-play quests.
- Quest completion must be entered manually.
- Progress is saved locally in the browser and does not transfer between devices.
- Clearing browser data may remove saved progress.