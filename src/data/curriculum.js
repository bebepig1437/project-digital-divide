export const curriculumMeta = {
  weeksCount: 8,
  minutes: 60,
  format: '8 weekly workshops, 60 minutes each, designed for pairs (1 Arduino Uno kit per 2 students).',
  facts: [
    { value: '8', label: 'weekly workshops' },
    { value: '60 min', label: 'each session' },
    { value: '2', label: 'students per kit' },
    { value: '1', label: 'Arduino Uno kit per pair' },
  ],
}

export const safetyRules = [
  {
    id: 'usb',
    title: 'USB power only',
    detail: 'Use the USB cable only. No wall outlets or 9V batteries.',
  },
  {
    id: 'unplug',
    title: 'Unplug before you wire',
    detail: 'Unplug the USB cable before moving wires. Never connect 5V straight to GND.',
  },
  {
    id: 'resistor',
    title: 'Every LED needs a resistor',
    detail: 'Put one 220Ω resistor on every LED.',
  },
  {
    id: 'servo',
    title: 'One servo, quiet buzzers',
    detail: 'Use only 1 micro servo per Arduino on 5V, and keep buzzers quiet.',
  },
]

export const weeks = [
  {
    number: 1,
    slug: 'blink-and-secret-signals',
    title: 'Blink & Secret Signals',
    art: 'blink',
    minutes: 60,
    coreConcept: 'Closed loops, polarity, digitalWrite, delay',
    takeaway: "Decode a partner's blinking Morse code message, or run a 3-LED traffic light.",
    bigIdea:
      'Electricity only flows in a closed loop (a full circle). The Arduino works like a super-fast switch that opens and closes that loop whenever your code tells it to.',
    materials: [
      '1 Arduino Uno + USB cable',
      '1 breadboard',
      '6–8 jumper wires',
      '3 LEDs (red, yellow, green)',
      '3 x 220-ohm resistors',
    ],
    materialsNote:
      'Instructor table: one pre-opened laptop for the 3-minute visual hook only (no student teardowns).',
    agenda: [
      {
        minutes: 15,
        title: 'Policies, safety, and parts',
        detail:
          "Welcome, workshop rules, the Four Safety Rules, the 3-minute look-only broken gadget demo (no taking it apart), and a tour of the basic parts, including how the breadboard's 5-hole rows connect underneath.",
      },
      {
        minutes: 5,
        title: 'Icebreakers and kit pickup',
        detail: 'Quick get-to-know-you game, pair up, and grab your kit.',
      },
      {
        minutes: 10,
        title: 'Wire and connect',
        detail:
          'Wire 1 red LED to pin 9, plug in the USB cable, and pick Arduino Uno + your active COM/USB port in the Arduino IDE.',
      },
      {
        minutes: 20,
        title: 'Main challenge',
        detail:
          'Pick one track: Track A wires yellow (pin 10) and green (pin 11) LEDs for an automatic traffic light pattern, or Track B codes a custom 3-letter Morse code or SOS beacon on 1 LED.',
      },
      {
        minutes: 5,
        title: 'Pair-and-share demo',
        detail:
          "Partners try to decode each other's secret Morse flashes or check traffic light timing.",
      },
      {
        minutes: 5,
        title: 'Check-out and cleanup',
        detail:
          'Check-out question: "Why does every LED need its own 220-ohm resistor?" and workspace cleanup.',
      },
    ],
    steps: [
      {
        text: 'Run a jumper wire from Arduino GND to the blue (-) ground rail on the breadboard.',
        code: null,
      },
      {
        text: 'Insert the red LED into the breadboard: long leg (anode, +) into row 12, short leg (cathode, -) into row 15.',
        code: null,
      },
      {
        text: 'Bridge a 220-ohm resistor from row 12 to row 20.',
        code: null,
      },
      {
        text: 'Jumper row 20 to Arduino digital pin 9. Jumper row 15 directly to the blue GND rail.',
        code: null,
      },
      {
        text: 'Launch Arduino IDE, configure the board and port, and type:',
        code: {
          label: 'Blink starter',
          source: `void setup() {
  pinMode(9, OUTPUT);
}

void loop() {
  digitalWrite(9, HIGH);
  delay(1000);
  digitalWrite(9, LOW);
  delay(1000);
}`,
        },
      },
      {
        text: 'Click Upload. Once it is working, tackle Track A or Track B below.',
        code: null,
      },
    ],
    tracks: [
      {
        name: 'Track A',
        detail:
          'Wire the yellow LED to pin 10 and the green LED to pin 11, each with its own 220-ohm resistor. Loop the traffic light: Red 3000 ms, then Green 2500 ms, then Yellow 1000 ms.',
      },
      {
        name: 'Track B',
        detail:
          'Code a custom 3-letter Morse code message or an SOS beacon on the red LED: three 200 ms pulses, three 600 ms pulses, then three 200 ms pulses.',
      },
    ],
    extras: null,
    missionCards: null,
    v1Rule: null,
    pitchFrame: false,
    watchOuts: [
      'Ensure Arduino IDE and CH340/FTDI drivers are pre-installed on all laptops before Day 1.',
      'Keep 2 tested spare USB cables ready at the front desk. Faulty USB data lines cause 90% of initial connection and port recognition failures.',
    ],
  },
  {
    number: 2,
    slug: 'two-player-trivia-lockout-buzzer',
    title: 'Two-Player Trivia Lockout Buzzer',
    art: 'buzzer',
    minutes: 60,
    coreConcept: 'INPUT_PULLUP, if/else logic, boolean state',
    takeaway: 'Compete in a live classroom trivia tournament using student-built buzzers.',
    bigIdea:
      'A timer just repeats a rigid loop; an input lets a circuit respond to button presses using if/else rules.',
    materials: [
      '1 Arduino Uno + USB cable',
      '1 breadboard',
      '8–10 jumper wires',
      '2 tactile pushbuttons',
      '2 LEDs (distinct colors)',
      '2 x 220-ohm resistors',
      '1 passive piezo buzzer',
    ],
    materialsNote: 'Instructor: 10 quick trivia questions.',
    agenda: [
      {
        minutes: 7,
        title: 'Live demo and pull-up lesson',
        detail:
          "Watch the lockout buzzer game in action. Learn how the Arduino's built-in pull-up resistor works with pinMode(pin, INPUT_PULLUP), where an unpressed button reads HIGH and a pressed button reads LOW.",
      },
      {
        minutes: 13,
        title: 'Wire the parts',
        detail:
          'Wire Button A (pin 2), LED A (pin 4), Button B (pin 3), LED B (pin 5), and the passive buzzer (pin 8).',
      },
      {
        minutes: 12,
        title: 'Test the buttons',
        detail:
          'Upload a quick button-test sketch to make sure both buttons work before adding the game rules.',
      },
      {
        minutes: 15,
        title: 'Add lockout code',
        detail:
          'Add bool locked = false; so only the first player can buzz in, play a buzzer sound with tone(BUZZER, 880, 150), and code the two-button reset.',
      },
      {
        minutes: 10,
        title: 'Trivia face-off',
        detail: 'Pairs go head-to-head with their buzzers to answer trivia questions.',
      },
      {
        minutes: 3,
        title: 'Cleanup and kit check',
        detail: 'Clean up your station and make sure every kit part is back in place.',
      },
    ],
    steps: [
      {
        text: "Connect a jumper wire from Arduino GND to the breadboard's blue (-) rail. You don't need the 5V rail for these buttons because INPUT_PULLUP handles it.",
        code: null,
      },
      {
        text: 'Place Button A across the middle gap of the breadboard. Connect one leg to Arduino pin 2, and the diagonally opposite leg to GND. Do the same for Button B on pin 3 and GND.',
        code: null,
      },
      {
        text: 'Place LED A: connect the long leg through a 220-ohm resistor to pin 4, and the short leg to GND. Do the same for LED B on pin 5 and GND.',
        code: null,
      },
      {
        text: 'Place the passive buzzer: connect the plus (+) leg to pin 8, and the minus (-) leg to GND.',
        code: null,
      },
      {
        text: 'Upload a simple button-read sketch to check that both buttons work. Then upload the lockout game code below:',
        code: {
          label: 'Lockout buzzer',
          source: `const int BTN_A = 2;
const int BTN_B = 3;
const int LED_A = 4;
const int LED_B = 5;
const int BUZZER = 8;
bool locked = false;

void setup() {
  pinMode(BTN_A, INPUT_PULLUP);
  pinMode(BTN_B, INPUT_PULLUP);
  pinMode(LED_A, OUTPUT);
  pinMode(LED_B, OUTPUT);
  pinMode(BUZZER, OUTPUT);
}

void loop() {
  if (!locked) {
    if (digitalRead(BTN_A) == LOW) {
      locked = true;
      digitalWrite(LED_A, HIGH);
      tone(BUZZER, 880, 150);
    } else if (digitalRead(BTN_B) == LOW) {
      locked = true;
      digitalWrite(LED_B, HIGH);
      tone(BUZZER, 587, 150);
    }
  }
  if (digitalRead(BTN_A) == LOW && digitalRead(BTN_B) == LOW) {
    locked = false;
    digitalWrite(LED_A, LOW);
    digitalWrite(LED_B, LOW);
    delay(300);
  }
}`,
        },
      },
    ],
    tracks: null,
    extras: null,
    missionCards: null,
    v1Rule: null,
    pitchFrame: false,
    watchOuts: [
      'Use passive buzzers, not active buzzers. Active buzzers only make one fixed sound or a click when you try to play different notes.',
      'Pushbuttons must sit across the middle gap of the breadboard. If both legs are on the same side, the button stays stuck connected to GND (a short circuit).',
    ],
  },
  {
    number: 3,
    slug: 'spy-laser-tripwire-alarm',
    title: 'Spy Laser Tripwire Alarm',
    art: 'tripwire',
    minutes: 60,
    coreConcept: 'Voltage divider, analogRead, Serial Monitor, threshold',
    takeaway: 'Build a working shadow/beam alarm that trips when a hand breaks the beam.',
    bigIdea:
      'Analog pins read variable voltages across a continuous spectrum (0 to 1023). By monitoring a photoresistor voltage divider, Arduino detects shadows and beam interruptions.',
    materials: [
      '1 Arduino Uno + USB cable',
      '1 breadboard',
      '8 jumper wires',
      '1 photoresistor (LDR)',
      '1 x 10k-ohm resistor',
      '1 red LED',
      '1 x 220-ohm resistor',
      '1 passive piezo buzzer',
      '1 small LED flashlight or smartphone light',
    ],
    materialsNote: 'Optional extension: 1 x 10k-ohm potentiometer.',
    agenda: [
      {
        minutes: 7,
        title: 'Live demo and sensor lesson',
        detail:
          'Watch the Spy Tripwire Alarm in action. Learn about the 0–1023 analog number range and how a voltage divider works.',
      },
      {
        minutes: 13,
        title: 'Wire the parts',
        detail:
          'Set up the 5V and GND rails, then wire the LDR and 10k resistor to A0, the red LED to pin 9, and the buzzer to pin 8.',
      },
      {
        minutes: 12,
        title: 'Test and find your number',
        detail:
          'Upload the sensor-reading sketch, open the Serial Monitor (9600 baud), write down your bright-light and shadow numbers, and calculate your exact trigger number (threshold).',
      },
      {
        minutes: 16,
        title: 'Add alarm code',
        detail:
          'Add the tripwire rule (if analogRead(A0) < threshold) to trigger a two-note siren and turn on the LED while the beam is broken.',
      },
      {
        minutes: 8,
        title: 'Spy Vault challenge',
        detail:
          "Try to pass a pencil past another pair's tripwire without setting off the alarm.",
      },
      {
        minutes: 4,
        title: 'Wrap-up and cleanup',
        detail:
          'Quick chat about how changing room light affects sensors, then pack up your kit.',
      },
    ],
    steps: [
      {
        text: "Connect Arduino 5V to the breadboard's red (+) rail and Arduino GND to the blue (-) rail.",
        code: null,
      },
      {
        text: 'Build the voltage divider: put one leg of the LDR into the 5V rail and the other leg into row 10. Put one leg of the 10k-ohm resistor into row 10 and the other into the GND rail. Run a jumper wire from row 10 to Arduino analog pin A0.',
        code: null,
      },
      {
        text: 'Wire the red LED: connect the long leg through a 220-ohm resistor to pin 9, and the short leg to GND.',
        code: null,
      },
      {
        text: 'Wire the buzzer: connect the plus (+) leg to pin 8, and the minus (-) leg to GND.',
        code: null,
      },
      {
        text: 'Upload this starter sketch to read your light numbers:',
        code: {
          label: 'Read the light sensor',
          source: `void setup() {
  Serial.begin(9600);
}

void loop() {
  Serial.println(analogRead(A0));
  delay(100);
}`,
        },
      },
      {
        text: 'Record the Beam Value (e.g., 750) and the Blocked Value (e.g., 350). Calculate the midpoint: threshold = (750 + 350) / 2 = 550.',
        code: null,
      },
      {
        text: 'Add the tripwire response code:',
        code: {
          label: 'Tripwire alarm',
          source: `int threshold = 550; // Replace with calibrated value

void setup() {
  pinMode(9, OUTPUT);
  pinMode(8, OUTPUT);
}

void loop() {
  int sensorValue = analogRead(A0);
  if (sensorValue < threshold) {
    digitalWrite(9, HIGH);
    tone(8, 900, 150);
    delay(150);
    tone(8, 600, 150);
    delay(150);
  } else {
    digitalWrite(9, LOW);
    noTone(8);
  }
}`,
        },
      },
      {
        text: 'Fast-finisher upgrade: wire a 10k potentiometer (outer legs to 5V and GND, wiper leg to A2) and update the threshold variable dynamically:',
        code: {
          label: 'Read the potentiometer threshold',
          source: 'int threshold = analogRead(A2);',
        },
      },
    ],
    tracks: null,
    extras: null,
    missionCards: null,
    v1Rule: null,
    pitchFrame: false,
    watchOuts: [
      'Room light is very different near windows compared to dark corners. Every pair needs to find and enter their own threshold number.',
      'Make sure pairs use the 10k-ohm resistor (brown-black-orange stripes) with the LDR instead of a 220-ohm resistor, or the reading will not change enough to trigger the alarm.',
    ],
  },
  {
    number: 4,
    slug: 'secret-knock-vault-gate',
    title: 'Secret Knock Vault Gate',
    art: 'vault',
    minutes: 60,
    coreConcept: 'Servo angles, millis() timing, mechanical attachment',
    takeaway: 'Open a mini vault gate only when the correct rhythmic knock pattern is tapped.',
    bigIdea:
      "Unlike regular DC motors that just spin around freely, servo motors turn to an exact angle (0° to 180°) and hold still there. When paired with a non-blocking millis() timer (a stopwatch that doesn't pause the rest of your code), the servo works like a motorized gate.",
    materials: [
      '1 Arduino Uno + USB cable',
      '1 breadboard',
      '6–8 jumper wires',
      '1 SG90 micro servo + single-arm horn',
      '1 tactile pushbutton',
      '1 pre-cut cardboard mounting base',
      '1 pre-cut craft stick/cardboard barrier arm',
      'masking tape',
    ],
    materialsNote: null,
    agenda: [
      {
        minutes: 7,
        title: 'Live demo and servo lesson',
        detail:
          'Watch the vault gate in action. Learn how servos use timed electrical pulses to hold exact angles (unlike regular spinning motors), and review the 1-servo power rule.',
      },
      {
        minutes: 11,
        title: 'Wire and test the servo',
        detail:
          'Connect the servo (signal to pin 9, red to 5V, brown to GND). Run the calibration sketch to check that it moves through its safe range (10° to 170°) before building the gate.',
      },
      {
        minutes: 10,
        title: 'Build the gate and add the button',
        detail:
          'Tape the servo to the cardboard base, put the servo horn (arm) on at the 0° mark, tape the gate arm to the horn, and wire the Knock Button to pin 2.',
      },
      {
        minutes: 17,
        title: 'Code the secret knock',
        detail:
          'Open the Secret Knock starter sketch. Set the CLOSED and OPEN angles (the starter uses 15° and 105°), pick your TARGET_KNOCKS count (for example, 3 to 5 taps), and adjust the WINDOW timer (for example, 2500 ms).',
      },
      {
        minutes: 10,
        title: 'Add the "wrong knock" shake',
        detail:
          'Code the fail animation so if time runs out before the right number of knocks, the servo quickly shakes back and forth (in the starter, between 15° and 35°) to reject the entry.',
      },
      {
        minutes: 5,
        title: 'Unplug and pack up',
        detail:
          "Unplug the USB cable, gently pull off the servo horns so the tiny gears inside don't strip, and pack up your kit.",
      },
    ],
    steps: [
      {
        text: 'Establish common rails: Arduino 5V to red (+), Arduino GND to blue (-).',
        code: null,
      },
      {
        text: 'Wire the SG90 micro servo: orange/yellow line to pin 9, red line to the 5V rail, brown/black line to the GND rail.',
        code: null,
      },
      {
        text: 'Upload the basic calibration routine:',
        code: {
          label: 'Servo sweep check',
          source: `#include <Servo.h>
Servo vaultGate;

void setup() {
  vaultGate.attach(9);
  vaultGate.write(10);
  delay(1000);
  vaultGate.write(170);
}

void loop() {}`,
        },
      },
      {
        text: 'Wire the Knock Button across the center trench: one side to pin 2, the opposite side to GND.',
        code: null,
      },
      {
        text: 'Tape the servo to the cardboard base with masking tape, and tape the barrier arm directly to the horn. Avoid heavy mechanical hinges.',
        code: null,
      },
      {
        text: 'Upload the Secret Knock starter sketch:',
        code: {
          label: 'Secret knock vault',
          source: `#include <Servo.h>
Servo vaultGate;

const int BTN = 2;
const int CLOSED_ANGLE = 15;
const int OPEN_ANGLE = 105;
const int TARGET_KNOCKS = 3;
const unsigned long WINDOW = 2500;

int knockCount = 0;
unsigned long firstKnockTime = 0;
bool lastBtnState = HIGH;

void setup() {
  pinMode(BTN, INPUT_PULLUP);
  vaultGate.attach(9);
  vaultGate.write(CLOSED_ANGLE);
}

void loop() {
  bool currentBtnState = digitalRead(BTN);
  if (lastBtnState == HIGH && currentBtnState == LOW) {
    if (knockCount == 0) {
      firstKnockTime = millis();
    }
    knockCount++;
    delay(50); // basic debounce
  }
  lastBtnState = currentBtnState;

  if (knockCount > 0 && (millis() - firstKnockTime > WINDOW)) {
    if (knockCount == TARGET_KNOCKS) {
      vaultGate.write(OPEN_ANGLE);
      delay(2000);
      vaultGate.write(CLOSED_ANGLE);
    } else {
      // Rejection wiggle
      for (int i = 0; i < 3; i++) {
        vaultGate.write(CLOSED_ANGLE + 20);
        delay(80);
        vaultGate.write(CLOSED_ANGLE);
        delay(80);
      }
    }
    knockCount = 0;
  }
}`,
        },
      },
    ],
    tracks: null,
    extras: null,
    missionCards: null,
    v1Rule: null,
    pitchFrame: false,
    watchOuts: [
      'Pre-cut all cardboard mounting plates and gate arms before class. Cutting cardboard during class will eat up build time.',
      'Do not command angles below 10° or above 170°. Mechanical stall at hard end-stops draws high stall current that can cause the Arduino Uno to brown out and reset.',
    ],
  },
  {
    number: 5,
    slug: 'alien-light-theremin-and-retro-sound-fx',
    title: 'Alien Light Theremin & Retro Sound FX',
    art: 'theremin',
    minutes: 60,
    coreConcept: 'Frequency, tone(), map(), arrays & for loops',
    takeaway: 'Play a touchless sci-fi instrument and compose a 5-note victory jingle.',
    bigIdea:
      'Sound consists of mechanical pressure waves measured in Hertz (Hz). Higher frequencies produce higher pitches. Arrays let you store a melody as a list of notes and play them back in order with a loop.',
    materials: [
      '1 Arduino Uno + USB cable',
      '1 breadboard',
      '6–8 jumper wires',
      '1 passive piezo buzzer',
      '1 photoresistor (LDR)',
      '1 x 10k-ohm resistor',
      '1 flashlight or phone light',
    ],
    materialsNote: null,
    agenda: [
      {
        minutes: 6,
        title: 'Live demo and sound lesson',
        detail:
          'Listen to a short clip of a real theremin. Learn how frequencies turn into pitch and how to use tone(pin, freq, duration).',
      },
      {
        minutes: 10,
        title: 'Wire the parts',
        detail:
          'Wire the buzzer to pin 8 and the LDR + 10k resistor voltage divider to A0 (the same layout as Week 3 for fast setup).',
      },
      {
        minutes: 14,
        title: 'Build the Light Theremin',
        detail:
          'Upload the Light Theremin sketch using map(sensorVal, minVal, maxVal, 150, 1200). Move your hand higher or lower over the light sensor to change the pitch.',
      },
      {
        minutes: 18,
        title: 'Retro Sound FX challenge',
        detail:
          'Open the jingle starter template. Change the note array, note lengths, and speed (tempo) to create a 5-to-8-note victory or game-over sound effect.',
      },
      {
        minutes: 8,
        title: 'Audio showcase',
        detail:
          'Each pair plays their sound effect once while the class guesses the mood (triumph, mystery, or defeat).',
      },
      {
        minutes: 4,
        title: 'Cleanup',
        detail: 'Clean up your station and pack up your kit.',
      },
    ],
    steps: [
      {
        text: 'Connect the buzzer: (+) to digital pin 8, (-) to the GND rail.',
        code: null,
      },
      {
        text: 'Connect the light sensor: LDR leg 1 to the 5V rail; LDR leg 2 to row 10; 10k resistor from row 10 to GND; jumper from row 10 to pin A0.',
        code: null,
      },
      {
        text: 'Upload the continuous theremin routine:',
        code: {
          label: 'Light theremin',
          source: `void setup() {
  pinMode(8, OUTPUT);
}

void loop() {
  int sensorValue = analogRead(A0);
  int pitch = map(sensorValue, 100, 900, 150, 1300);
  tone(8, pitch, 40);
  delay(25);
}`,
        },
      },
      {
        text: 'Transition to the Retro Chiptune Array template:',
        code: {
          label: 'Retro chiptune starter',
          source: `#define NOTE_C4 262
#define NOTE_D4 294
#define NOTE_E4 330
#define NOTE_F4 349
#define NOTE_G4 392
#define NOTE_A4 440
#define NOTE_B4 494
#define NOTE_C5 523
#define REST 0

int melody[] = { NOTE_E4, NOTE_G4, NOTE_C5, REST, NOTE_G4, NOTE_C5 };
int noteDurations[] = { 150, 150, 200, 100, 150, 400 };

void setup() {
  for (int thisNote = 0; thisNote < 6; thisNote++) {
    int duration = noteDurations[thisNote];
    if (melody[thisNote] != REST) {
      tone(8, melody[thisNote], duration);
    }
    delay(duration * 1.3);
    noTone(8);
  }
}

void loop() {}`,
        },
      },
      {
        text: 'Modify the pitch arrays, experiment with rests, and adjust the speed to finalize your original game themes.',
        code: null,
      },
    ],
    tracks: null,
    extras: null,
    missionCards: null,
    v1Rule: null,
    pitchFrame: false,
    watchOuts: [
      "Have students unplug their pin 8 jumper wire whenever you are speaking so buzzers don't interrupt instructions.",
      "Ensure students add a pause between notes (e.g., duration * 1.30) so repeated notes don't blur into one continuous tone.",
    ],
  },
  {
    number: 6,
    slug: 'arcade-reflex-stop-the-light',
    title: 'Arcade Reflex: Stop the Light',
    art: 'arcade',
    minutes: 60,
    coreConcept: 'random(), game state, variables, speed loops',
    takeaway: 'Play and level up an addictive 4-LED arcade timing and reflex game.',
    bigIdea:
      'Interactive games combine random events (random()), button checks, scorekeeping, and increasing speed. Four LEDs and a single button are enough to build a full arcade game.',
    materials: [
      '1 Arduino Uno + USB cable',
      '1 breadboard',
      '8–10 jumper wires',
      '4 LEDs (3 standard blue/yellow LEDs + 1 green target LED)',
      '4 x 220-ohm resistors',
      '1 pushbutton',
      '1 passive piezo buzzer',
    ],
    materialsNote: null,
    agenda: [
      {
        minutes: 6,
        title: 'Live demo',
        detail:
          'Watch the game in action at the front of the room. LEDs bounce back and forth in a row. Pressing the button right when the green center target lights up scores a point and makes the lights move faster.',
      },
      {
        minutes: 12,
        title: 'Wire the parts',
        detail:
          'Wire the 4 LEDs to pins 4, 5, 6, and 7 (put the green target LED on pin 5), the pushbutton to pin 2, and the buzzer to pin 8.',
      },
      {
        minutes: 12,
        title: 'Test the light chaser',
        detail:
          'Upload a basic "Light Chaser" sketch to make sure all 4 LEDs light up back and forth smoothly with no code errors.',
      },
      {
        minutes: 16,
        title: 'Add game rules',
        detail:
          'Add code to check if you press the button while currentLed == TARGET. On a hit: play a happy chime, add a point to your score, and cut the delay by 35 ms to speed up the game. On a miss: play a fail buzz and reset the score.',
      },
      {
        minutes: 10,
        title: 'High-score tournament',
        detail:
          'Play to see who gets the highest score. Fast finishers can make the target jump to random spots or add a victory fanfare at Level 5.',
      },
      {
        minutes: 4,
        title: 'Preview and cleanup',
        detail: 'Preview the rules for the Week 7 Hackathon sprint and pack up your kit.',
      },
    ],
    steps: [
      {
        text: 'Run a jumper from Arduino GND to the breadboard blue rail (-).',
        code: null,
      },
      {
        text: 'Place 4 LEDs in a row: connect the long legs to pins 4, 5, 6, and 7 through their own 220-ohm resistors; connect all short legs to the GND rail. Place the green LED on pin 5.',
        code: null,
      },
      {
        text: 'Wire the pushbutton across the center trench: one leg to pin 2, the diagonal leg to GND.',
        code: null,
      },
      {
        text: 'Wire the buzzer: (+) to pin 8, (-) to GND.',
        code: null,
      },
      {
        text: 'Upload the Arcade Starter Code:',
        code: {
          label: 'Arcade reflex starter',
          source: `const int leds[] = {4, 5, 6, 7};
const int TARGET_LED = 5;
const int BTN = 2;
const int BUZZER = 8;

int currentLed = 0;
int direction = 1;
int speedDelay = 250;
int score = 0;

void setup() {
  for (int i = 0; i < 4; i++) {
    pinMode(leds[i], OUTPUT);
  }
  pinMode(BTN, INPUT_PULLUP);
  pinMode(BUZZER, OUTPUT);
}

void loop() {
  for (int i = 0; i < 4; i++) {
    digitalWrite(leds[i], LOW);
  }
  digitalWrite(leds[currentLed], HIGH);

  // Poll for button hit
  unsigned long startMillis = millis();
  while (millis() - startMillis < speedDelay) {
    if (digitalRead(BTN) == LOW) {
      if (leds[currentLed] == TARGET_LED) {
        score++;
        tone(BUZZER, 1046, 100);
        delay(100);
        tone(BUZZER, 1318, 150);
        speedDelay = max(60, speedDelay - 35);
      } else {
        score = 0;
        speedDelay = 250;
        tone(BUZZER, 180, 400);
      }
      while (digitalRead(BTN) == LOW); // debounce release
      break;
    }
  }

  currentLed += direction;
  if (currentLed == 3 || currentLed == 0) {
    direction = -direction;
  }
}`,
        },
      },
    ],
    tracks: null,
    extras: null,
    missionCards: null,
    v1Rule: null,
    pitchFrame: false,
    watchOuts: [
      'This module replaces the earlier 7-LED dice build, so students skip the bitwise math and 40 minutes of error-prone wiring.',
      'Make sure students keep jumper wires short and flat against the breadboard so the 4 LEDs remain visible during rapid play.',
    ],
  },
  {
    number: 7,
    slug: 'guided-remix-hackathon-sprint',
    title: 'Guided Remix Hackathon Sprint',
    art: 'remix',
    minutes: 60,
    coreConcept: 'Combining inputs + outputs, iterative debugging',
    takeaway: 'Remix earlier builds into a functional V1 prototype in 40 minutes.',
    bigIdea:
      'Real engineers almost never start from scratch. Teams combine, reuse, and tweak sub-circuits (smaller circuits they already know work) to solve a clear problem with limited parts and time.',
    materials: [
      'Full hardware kit (Uno, breadboard, wires, LEDs, 220-ohm resistors, pushbuttons, buzzer, SG90 servo, LDR, 10k resistor, 10k potentiometer)',
      'Cardboard remnants',
      'Tape',
      'Scissors',
      '1 printed Mission Card',
    ],
    materialsNote: 'Materials are per team.',
    agenda: [
      {
        minutes: 5,
        title: 'Pick your mission and V1 rule',
        detail:
          'Learn the 4 Mission Cards and the V1 Rule: "Build the simplest working version first (one input + one output) before adding any moving parts or cardboard extras."',
      },
      {
        minutes: 10,
        title: 'Planning check-in',
        detail:
          "Choose a Mission Card, write down which parts and pins you'll use on the card, and get a quick verbal OK from the instructor before you start building.",
      },
      {
        minutes: 35,
        title: 'Build and test sprint',
        detail:
          'Build your circuit and combine code from earlier weeks. Instructors will walk around to help if your team gets stuck.',
      },
      {
        minutes: 5,
        title: 'Backup video',
        detail:
          'Every team films a 10-second phone video of their working project as a backup just in case something stops working before Demo Day.',
      },
      {
        minutes: 5,
        title: 'Label and store safely',
        detail:
          'Put masking tape with your team name on your breadboard. Lay your project flat inside a project bin without unplugging any wires.',
      },
    ],
    steps: [],
    tracks: null,
    extras: null,
    missionCards: [
      {
        id: 'desk-guardian',
        name: 'The Desk Guardian',
        concept: 'LDR or Button + Buzzer + LED',
        objective:
          'Detects when a backpack, drawer, or notebook is opened; triggers an escalating strobe and siren pattern.',
        art: 'desk-guardian',
      },
      {
        id: 'secret-vault',
        name: 'The Secret Vault Gate',
        concept: 'Pushbutton + Servo Motor + LED indicator',
        objective:
          'Gate swings open for 3 seconds only when a specific button sequence is tapped; wrong entries trigger a warning wiggle.',
        art: 'secret-vault',
      },
      {
        id: 'reflex-duel',
        name: 'Reflex Duel Arena',
        concept: '2 Pushbuttons + 2 LEDs + 1 Buzzer',
        objective:
          'Central alert sounds after a random delay; the first player to hit their switch wins, lighting their victory LED.',
        art: 'reflex-duel',
      },
      {
        id: 'study-timer',
        name: 'Smart Study Timer',
        concept: 'Potentiometer or Button + 3 LEDs + 1 Buzzer',
        objective:
          'Dial in a work interval; LEDs track progress through 3 countdown stages, ending with a buzzer alarm.',
        art: 'study-timer',
      },
    ],
    v1Rule:
      'Build the simplest working version first (one input + one output) before adding any moving parts or cardboard extras.',
    pitchFrame: false,
    watchOuts: [
      'Enforce the 10-minute planning cut-off strictly. Do not let teams spend 25 minutes drawing concept art or building cardboard structures.',
      'The physical circuit and core logic MUST work on the breadboard before students touch scissors, tape, or decorative cardboard.',
    ],
  },
  {
    number: 8,
    slug: 'demo-day-planning-and-prep',
    title: 'Demo Day Planning & Prep',
    art: 'demo',
    minutes: 60,
    coreConcept: 'Pitching, backup video, Glow & Grow feedback',
    takeaway: 'Draft a 60-second pitch, film a backup video, and rehearse for Demo Day.',
    bigIdea:
      "Strong presentations don't happen by accident. Planning your pitch, testing your build, and practicing ahead of time helps you clearly explain what your project does, how you fixed a tricky bug, and what you learned.",
    materials: [
      'Assembled projects',
      'Laptops',
      'USB cables',
      'Backup video files',
      'Printed running sheets',
      'Pencils and timers',
      'Masking tape',
    ],
    materialsNote: null,
    agenda: [
      {
        minutes: 5,
        title: 'Overview and Demo Day rules',
        detail:
          "Go over how Demo Day will work, what each team needs to show, and today's prep checklist.",
      },
      {
        minutes: 15,
        title: 'Check builds and make a fix list',
        detail:
          'Power up your project, press down any loose wires, confirm the Arduino IDE spots your USB port, and write down any last fixes or upgrades you still need to finish before Demo Day.',
      },
      {
        minutes: 15,
        title: 'Draft your 60-second pitch',
        detail:
          "Fill out the 4 pitch-frame prompts on your planning sheet: name, who it's for, how input triggers output, and the hardest bug you fixed. If you are combining this with the laptop capstone, also jot down the laptop's main job and at least 5 parts.",
      },
      {
        minutes: 15,
        title: 'Record backup video and rehearse',
        detail:
          'Practice your pitch out loud once with a timer (keep it under 60 seconds), and film a 10-second backup video of your working project in case a wire acts up on Demo Day.',
      },
      {
        minutes: 5,
        title: 'Quick partner feedback swap',
        detail:
          'Pair up with another team, share your pitch plan, and trade one "Glow" (something great) and one "Grow" (one tip to make it clearer).',
      },
      {
        minutes: 5,
        title: 'Label, store, and wrap up',
        detail:
          'Put masking tape with your team name on your breadboard, lay your build flat in a project bin without unplugging any wires, and turn in your planning sheet.',
      },
    ],
    steps: [],
    tracks: null,
    extras: null,
    missionCards: null,
    v1Rule: null,
    pitchFrame: true,
    watchOuts: [
      "Collect or check off every team's backup video before the end of class. Students often skip it if their build works fine today, then wish they had it on Demo Day.",
      'Keep teams focused on finishing one working version and a clear pitch rather than starting brand-new features or extra cardboard builds during planning time.',
    ],
  },
]

export const pitchFrame = [
  'Our invention is called [Project Name], designed for [Target User].',
  'When [Input Trigger], our Arduino [Output / Action].',
  'The hardest bug we ran into was [Problem], and we fixed it by [Fix].',
  'Watch it run!',
]

export const pitchNote = 'Run live demo, or present backup video if a wiring issue occurs.'

export const capstone = {
  label: 'Capstone · Week 12',
  title: 'Demo Day & Arcade Showcase',
  minutes: 90,
  coreConcept: 'Live demos, open play, awards',
  takeaway: 'Showcase builds, play peer projects, and earn category awards and certificates.',
  bigIdea:
    'Sharing what you built is a big part of being an engineer. A great final demo shows how your project works, explains how you fixed a tricky bug, and reflects on what you learned along the way.',
  materials: [
    'Assembled projects',
    'Laptops',
    'USB cables',
    'Backup video files',
    'Printed running sheets',
    '4 award certificates',
    'Printed 12-hour completion certificates',
  ],
  agenda: [
    {
      minutes: 20,
      title: 'Final setup and check',
      detail:
        'Turn on your project, press down any loose wires, make sure the Arduino IDE spots your USB port, and practice your 60-second pitch once.',
    },
    {
      minutes: 35,
      title: 'Live demo showcase',
      detail:
        'Each team gets 90 seconds: 60 seconds to pitch and show your project, plus 30 seconds for one audience question, one "Glow" (something great), and one "Grow" (a tip to make it even better).',
    },
    {
      minutes: 25,
      title: 'Open play',
      detail:
        "Walk around the room, try out other teams' builds hands-on, and explore what everyone made.",
    },
    {
      minutes: 10,
      title: 'Awards and wrap-up',
      detail:
        'Hand out the 4 category awards, pass out the 12-Hour Completion Certificates, and take a group photo.',
    },
  ],
  pitchFrame: true,
}
