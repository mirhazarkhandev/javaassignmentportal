import React from 'react';
import { Shield, Layers, Database, AlertTriangle, Globe, Layout, Lock, TrendingUp, Brain, Zap } from 'lucide-react';
import { Assignment } from './types';

export const assignmentsData: Assignment[] = [
  {
    id: 1,
    title: "Secure Diary",
    subtitle: "Encapsulation Basics",
    icon: <Shield className="w-12 h-12 text-[#FFD600]" strokeWidth={1.5} />,
    description: "Learn how to hide data. Create a digital diary where the text entries are private and can only be read if the correct password is provided.",
    marks: { core: 10, bonus: 5 },
    tasks: [
      "Create a `Diary` class with a private String variable for content.",
      "Add a `setPassword()` method to set a lock code.",
      "Write a `readEntry(String password)` method that checks the code.",
      "Return 'Access Denied' if the password is wrong."
    ],
    bonus: "Allow the user to update the password only if they provide the old password first.",
    mindMap: [
      { id: 'root', label: 'Diary Class', type: 'root' },
      { id: '1', label: 'Private Data', parent: 'root', type: 'step' },
      { id: '2', label: 'Public Methods', parent: 'root', type: 'step' },
      { id: '3', label: 'String content', parent: '1', type: 'substep' },
      { id: '4', label: 'checkPassword()', parent: '2', type: 'substep' },
    ]
  },
  {
    id: 2,
    title: "RPG Heroes",
    subtitle: "Inheritance",
    icon: <Layers className="w-12 h-12 text-[#FFD600]" strokeWidth={1.5} />,
    description: "Build a simple game structure. Create a generic Hero and specialized classes like Warrior and Mage that attack differently.",
    marks: { core: 10, bonus: 5 },
    tasks: [
      "Create a base class `Hero` with name and health.",
      "Create subclasses `Warrior` and `Mage` that extend Hero.",
      "Override a method `attack()`: Warrior swings sword, Mage casts spell.",
      "Test them in a main method."
    ],
    bonus: "Add a `heal()` method to the Mage that restores health to other heroes.",
    mindMap: [
      { id: 'root', label: 'Hero', type: 'root' },
      { id: '1', label: 'Warrior', parent: 'root', type: 'step' },
      { id: '2', label: 'Mage', parent: 'root', type: 'step' },
      { id: '3', label: 'Sword Attack', parent: '1', type: 'substep' },
      { id: '4', label: 'Fireball', parent: '2', type: 'substep' },
    ]
  },
  {
    id: 3,
    title: "Music Playlist",
    subtitle: "ArrayLists",
    icon: <Database className="w-12 h-12 text-[#FFD600]" strokeWidth={1.5} />,
    description: "Manage your favorite tunes. Use an ArrayList to store song titles, allowing you to add, remove, and play them.",
    marks: { core: 10, bonus: 5 },
    tasks: [
      "Create a `Song` class with title and artist.",
      "Use `ArrayList<Song>` to store the library.",
      "Write methods to `addSong()` and `removeSong()`.",
      "Loop through the list to print all songs."
    ],
    bonus: "Add a 'Shuffle' feature that plays the songs in a random order.",
    mindMap: [
      { id: 'root', label: 'Playlist', type: 'root' },
      { id: '1', label: 'ArrayList', parent: 'root', type: 'step' },
      { id: '2', label: 'Song Object', parent: 'root', type: 'step' },
      { id: '3', label: 'add() / remove()', parent: '1', type: 'substep' },
      { id: '4', label: 'For Loop', parent: '1', type: 'substep' },
    ]
  },
  {
    id: 4,
    title: "Safe Calculator",
    subtitle: "Exception Handling",
    icon: <AlertTriangle className="w-12 h-12 text-[#FFD600]" strokeWidth={1.5} />,
    description: "Programs shouldn't crash. Build a division calculator that handles the error gracefully when a user divides by zero.",
    marks: { core: 10, bonus: 5 },
    tasks: [
      "Ask user for two numbers.",
      "Divide the first by the second.",
      "Wrap the logic in a `try-catch` block.",
      "Catch `ArithmeticException` (division by zero) and print a warning."
    ],
    bonus: "Also handle `InputMismatchException` in case the user types letters instead of numbers.",
    mindMap: [
      { id: 'root', label: 'Calculator', type: 'root' },
      { id: '1', label: 'Try Block', parent: 'root', type: 'step' },
      { id: '2', label: 'Catch Block', parent: 'root', type: 'step' },
      { id: '3', label: 'Perform Math', parent: '1', type: 'substep' },
      { id: '4', label: 'Print Error', parent: '2', type: 'substep' },
    ]
  },
  {
    id: 5,
    title: "Smart Home",
    subtitle: "Interfaces",
    icon: <Globe className="w-12 h-12 text-[#FFD600]" strokeWidth={1.5} />,
    description: "Control your devices. Define a common 'Switchable' interface that both a Light and a Fan can use to turn on and off.",
    marks: { core: 10, bonus: 5 },
    tasks: [
      "Create interface `Switchable` with `turnOn()` and `turnOff()`.",
      "Create classes `LightBulb` and `Fan` that implement it.",
      "LightBulb prints 'Let there be light!', Fan prints 'Whoosh!'.",
      "Control both using the interface type."
    ],
    bonus: "Create a `MasterSwitch` class that accepts a list of Switchables and turns them all off at once.",
    mindMap: [
      { id: 'root', label: '<<Interface>>', type: 'root' },
      { id: '1', label: 'Switchable', parent: 'root', type: 'step' },
      { id: '2', label: 'Implementations', parent: 'root', type: 'step' },
      { id: '3', label: 'LightBulb', parent: '2', type: 'substep' },
      { id: '4', label: 'Fan', parent: '2', type: 'substep' },
    ]
  },
  {
    id: 6,
    title: "Color Clicker",
    subtitle: "Basic GUI",
    icon: <Layout className="w-12 h-12 text-[#FFD600]" strokeWidth={1.5} />,
    description: "Your first visual app. Create a simple window with a button. When clicked, change the background color of the window.",
    marks: { core: 10, bonus: 5 },
    tasks: [
      "Create a JFrame (Swing) or Stage (JavaFX).",
      "Add a Button to the screen.",
      "Add an ActionListener (event handler) to the button.",
      "Change the background color to Random RGB values on click."
    ],
    bonus: "Add a text label that displays the current Hex code of the color.",
    mindMap: [
      { id: 'root', label: 'Window', type: 'root' },
      { id: '1', label: 'Components', parent: 'root', type: 'step' },
      { id: '2', label: 'Events', parent: 'root', type: 'step' },
      { id: '3', label: 'Button', parent: '1', type: 'substep' },
      { id: '4', label: 'OnClick', parent: '2', type: 'substep' },
    ]
  },
  {
    id: 7,
    title: "Email Validator",
    subtitle: "String Operations",
    icon: <Lock className="w-12 h-12 text-[#FFD600]" strokeWidth={1.5} />,
    description: "Process user input. Write a tool that checks if a string looks like a valid email address (contains '@' and '.').",
    marks: { core: 15, bonus: 5 },
    tasks: [
      "Take a string input from the user.",
      "Check if it contains the '@' symbol.",
      "Check if it ends with '.com' or '.edu'.",
      "Print 'Valid' or 'Invalid' based on the checks."
    ],
    bonus: "Extract and print the username (part before @) and domain (part after @) separately.",
    mindMap: [
      { id: 'root', label: 'String Input', type: 'root' },
      { id: '1', label: 'Analysis', parent: 'root', type: 'step' },
      { id: '2', label: 'Methods', parent: 'root', type: 'step' },
      { id: '3', label: 'contains("@")', parent: '2', type: 'substep' },
      { id: '4', label: 'endsWith()', parent: '2', type: 'substep' },
    ]
  },
  {
    id: 8,
    title: "Printer Queue",
    subtitle: "Queues (FIFO)",
    icon: <TrendingUp className="w-12 h-12 text-[#FFD600]" strokeWidth={1.5} />,
    description: "First come, first served. Simulate a printer that takes document requests and prints them in the order received.",
    marks: { core: 15, bonus: 5 },
    tasks: [
      "Use a `LinkedList` or `Queue` to store document names.",
      "Add 3 documents to the queue.",
      "Process (print & remove) them one by one.",
      "Ensure the order is correct (FIFO)."
    ],
    bonus: "Allow a 'High Priority' print job that skips the line and goes to the front.",
    mindMap: [
      { id: 'root', label: 'Queue', type: 'root' },
      { id: '1', label: 'Add (Enqueue)', parent: 'root', type: 'step' },
      { id: '2', label: 'Remove (Dequeue)', parent: 'root', type: 'step' },
      { id: '3', label: 'First In', parent: '1', type: 'substep' },
      { id: '4', label: 'First Out', parent: '2', type: 'substep' },
    ]
  },
  {
    id: 9,
    title: "Tic-Tac-Toe",
    subtitle: "2D Arrays",
    icon: <Brain className="w-12 h-12 text-[#FFD600]" strokeWidth={1.5} />,
    description: "The classic game. Use a 3x3 grid (2D Array) to represent the board. Place X's and O's and print the board state.",
    marks: { core: 20, bonus: 10 },
    tasks: [
      "Create a `char[][] board` of size 3x3.",
      "Initialize with empty spaces.",
      "Write a method to place a mark at specific coordinates.",
      "Print the board to the console nicely."
    ],
    bonus: "Write logic to check if 'X' or 'O' has won by filling a row or column.",
    mindMap: [
      { id: 'root', label: '3x3 Grid', type: 'root' },
      { id: '1', label: '2D Array', parent: 'root', type: 'step' },
      { id: '2', label: 'Game Loop', parent: 'root', type: 'step' },
      { id: '3', label: 'Coordinates [r][c]', parent: '1', type: 'substep' },
      { id: '4', label: 'Print Board', parent: '2', type: 'substep' },
    ]
  },
  {
    id: 10,
    title: "Digital Countdown",
    subtitle: "Threads",
    icon: <Zap className="w-12 h-12 text-[#FFD600]" strokeWidth={1.5} />,
    description: "Time flows. Create a simple timer that counts down from 10 to 0, pausing for exactly one second between numbers.",
    marks: { core: 15, bonus: 5 },
    tasks: [
      "Create a `Countdown` class that implements `Runnable`.",
      "Use a loop from 10 down to 0.",
      "Use `Thread.sleep(1000)` to pause execution.",
      "Print 'Blast off!' when it reaches zero."
    ],
    bonus: "Run two counters simultaneously with different names to see them interleave in the console.",
    mindMap: [
      { id: 'root', label: 'Thread', type: 'root' },
      { id: '1', label: 'Runnable Interface', parent: 'root', type: 'step' },
      { id: '2', label: 'Timing', parent: 'root', type: 'step' },
      { id: '3', label: 'Loop', parent: '1', type: 'substep' },
      { id: '4', label: 'Thread.sleep()', parent: '2', type: 'substep' },
    ]
  }
];