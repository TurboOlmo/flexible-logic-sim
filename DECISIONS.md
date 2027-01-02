# Decisions

Why this simulator works the way it does. Read this before changing anything. The code shows what
it does; this shows what was meant.

- **[Owner]** The owner asked for this. Don't change it without asking.
- **[Default]** An assistant picked it and the owner has used it since. Reasonable to revisit, but ask.

Covers Build 1 to Build 31. **[Owner]** Every new decision gets logged here as it is made. When one changes, update its entry and add the old version to
"Tried or considered, and dropped", so nobody brings it back by accident.


## What this is for

- **[Owner] It exists because nothing else fit.** The owner tried many logic simulators and only one, on
  a platform they no longer use, worked the way they think. Being more flexible than other simulators
  is the whole point, and that is where the name comes from.
- **[Owner] Logic only.** No power, ground, voltage or current, and no separate electrical mode. Being
  logic-only matters more than having a logic option.
- **[Owner] A wire is on or off.** No multi-bit wires or other values.
- **[Owner] Phone first.** A real touch interface with big targets, never a desktop interface shrunk down.
- **[Owner] A tool, not a game.** No levels, lessons or puzzles.
- **[Owner] No computer needed, at any point.** Installing, updating and maintaining it must all be
  possible from a phone. Cloud services are fine.
- **[Owner] Free, or close to it.** At most a few dollars a year, and no subscriptions.


## How the logic works

- **[Owner] Any dot connects to any other dot.** Input to input, output to output, either to the other.
  Most simulators refuse some of these.
- **[Owner] Inputs and nodes pass signals both ways.** Everything they join is one wire: if any part of
  it is on, all of it is on.
- **[Owner] Outputs only send (Build 16).** Nothing can turn an output on from outside, and no signal gets
  through an output to its other wires. Without this, a NOT feeding ten channels joined all ten into one
  wire, and one channel lit the rest.
- **Consequences of that rule, all accepted:**
  - Two outputs wired straight to each other do nothing except light the wire. To combine outputs,
    wire both to a node or an input. The top line says so when two outputs are connected.
  - A node that several channels share still joins them. That is what a node is for.
  - **[Default]** A wire is green if *either* end is on, so it can be green while its output dot is white.
    The dot is what to trust. A dimmer green for this case was offered and turned down.
  - **[Default]** ICs are one-way too: in through input legs, out through output legs.
- **[Owner] Wires can branch** from anywhere, and **wires can cross** without touching.
- **[Owner] It always runs live, with loose parts.** Nothing has to be complete to be tested. An input
  with nothing on it counts as off.
- **[Owner] A test button can go on a wire that is already in use**, without disconnecting anything.
- **[Default] Time moves in steps.** Every gate answers one step after its inputs change, all at once.
  This is exact and repeatable on purpose: circuits that catch presses or make pulses depend on it.
  Don't add random or uneven delays.
- **[Default] A freshly built test circuit settles one gate at a time**, so latches pick a state
  instead of flickering forever.


## Touch

- **[Owner] The browser must never interfere.** No text selection, page zoom, scrolling or long-press
  menus. This ruined an otherwise good web simulator and was the first thing tested here.
- **[Owner] Parts are locked until selected.** Tap to select, then drag to move. Otherwise it is too easy to
  move something by accident.
- **[Owner] A drag depends on where it starts:**
  1. on something selected: moves it
  2. very near a dot: pulls a new wire
  3. on a wire: makes a new node there and moves it
  4. anywhere else, including on a locked part: moves the view
- **[Owner] Two fingers always mean zoom or pan.** Pinching cancels whatever was in progress and never
  touches the circuit.
- **[Owner] A pulled wire shows what letting go would do.** Orange means it will drop. White means it will
  connect. This was chosen *instead of* making targets bigger, because bigger targets fail when parts are
  close together. The nearest dot wins.
  - **[Default]** A large ring marks the target, so it can be seen around a fingertip.
  - **[Owner] A label above the ring says which leg it is (Build 28)**, readable even when zoomed far out.
    **[Default]** It keeps one size on screen, and moves beside the ring when there is no room above.
- **[Owner] Tapping the same spot goes down one layer each time.** After the last layer nothing is selected,
  then it starts over. With one thing there, the second tap deselects. Tapping empty space always
  deselects.
  - **[Default]** A selected wire is drawn on top of parts, and can be dragged out from under one.
- **[Default] Working a control and selecting it are separate areas.** Tapping the cap, knob or pad works it.
  Tapping the grip ridges, or a pin's name, selects it.
- **[Default] A button waits a moment before pressing** (90 ms), so panning or pinching across one doesn't
  set it off. A quick tap still sends a short pulse.

### Wires
- **[Owner] Wires route themselves, and can be routed by hand** by dragging bends into them.
- **[Default] Deleting a bend puts the wire back** in one piece instead of cutting it.
- **[Owner] A wire from a part back to itself goes around the outside (Build 20).** It used to run
  straight behind the part, where a leftover one could keep a circuit on without being seen.

### Adding and removing parts
- **[Owner] Drag parts up from the tray.** The part appears under the finger once it leaves the tray.
- **[Owner] The tray scrolls sideways instead of its buttons getting smaller (Build 27).** Move a finger
  sideways to scroll, up to pull a part out. No scroll bar, because the screen is already crowded.
- **[Owner] There is slack between the two**, so neither happens by accident. **[Default]** It decides after 10
  pixels if the direction is clear (one way at least 1.5 times the other), waits up to 26 on a diagonal,
  then keeps to that choice. A scroll becomes a pull only once the finger is 40 pixels above the tray.
  - **[Default]** The edges fade when there is more that way. Everything scrolls together: controls on
    top, two-input gates in the middle, the rest below, then ICs to the right.
- **[Owner] A new part is not selected once it's dropped**, so a wire can be pulled right away. Undo covers
  mistakes.
- **[Owner] Tapping a tray button explains the part**, with a small diagram. This is the documentation, so
  keep it accurate when a part changes.
  - **[Default]** Diagrams are drawn with the same code as the real parts, so they can't drift apart.
- **[Owner] Dragging a part back onto the tray removes it**, whether it was just picked up or was already
  placed. Undo, Delete and this should all keep working; none replaces the others.
  - **[Default]** The tray turns red and says so before letting go.
- **[Owner] New parts start with the last choice made for that kind of part**: Mux size, Demux size, Timer
  wait, and pin side. It is remembered separately for each, survives closing the app, and only changes
  when an option is picked, not when an older part is selected.

### Selecting several things
- **[Owner] Hold still, then drag a box.** **[Default]** The hold is 400 ms, and a square appears when it is
  ready. It only works where a drag would otherwise move the view.
- **[Owner] The box selects parts and wires together**, so a whole section can be deleted at once.
  Selected wires are never moved by themselves; they stay attached and stretch.
  - **[Default]** A part counts when the box reaches its middle, a wire as soon as it is touched.
- **[Default] Duplicate** copies the parts and the wires between them. ICs keep their memory. Pins get
  new names.

- **[Owner] Settings for a whole selection are added one at a time, only when asked for (Build 22).** A
  control for every part and option would turn the bar into a crowded menu. Don't add others because they
  seem useful or to match an existing one. An on/off control for all selected parts was specifically ruled
  out for now.
- **[Owner] The first one: setting pins to Input or Output.** It shows only when the selected parts are all
  pins. Selected wires are ignored. It *sets* every pin to the chosen side and never flips them, so pins
  that start out different all end up the same.
  - **[Default]** Neither side is lit while the pins differ. The whole change is one Undo, and it counts as
    the last choice for new pins. Nodes are parts, so having one in the selection hides it.
- **[Owner] Swapping gates works on a whole selection too (Build 24)**, the same way: it *sets* them all to
  the chosen gate, and selected wires are ignored.

## Screen

- **[Owner] The speed control is labelled "Speed" and is a drop-down that includes Pause.**
  **[Default]** Very slow is 1 step a second, Slow 4, Normal 30, Fast 600. It turns blue when paused, so a
  paused circuit doesn't look broken.
- **[Owner] The button and switch should look and move like real ones**, not like labelled boxes.
- **[Owner] Styling the other parts can wait.** It isn't important.
- **[Owner] Green is on.** **[Default]** White is off, orange is "not connected", blue is "selected".
- **[Owner] Boxes you type in sit at the bottom of the screen (Build 23).** On iPhone the keyboard slides the
  whole page up instead of shrinking it, so a box near the top gets pushed out of view.
  **[Default]** This covers circuit names, pin names and timer steps. Boxes with only buttons stay near the top.
- **[Default]** The top line always says what just happened or what a drag is about to do.


## Parts

- **[Owner] Mux and Demux.** **[Default]** Sizes are 2, 4, 8 and 16, picked by binary select legs named
  S1, S2, S4 and S8: add up the ones that are on. A line inside shows which path is picked. Changing the
  size keeps wires on their legs by name.
- **[Owner] A placed gate can be swapped for another kind (Build 24)**, like OR for XOR or NOR, instead of
  deleting it and wiring a new one.
  - **[Default]** Gates swap only within a set that has the same legs, so wires never move: AND, OR, XOR,
    NAND, NOR and XNOR in one, NOT and Buffer in the other. A selection must be all from one set.
- **[Owner] Timer: a trigger, like a capacitor.** One signal starts it, more signals while it waits are
  ignored, and it sends one short pulse at the end.
  - **[Default]** More signals do not restart the wait. The pulse is always 4 steps. Holding the input on
    counts once. The wait can be 1 to 9999 steps.
- **[Owner] PLA: a grid of squares for writing rules (Build 25).** Laid out like a spreadsheet, where which
  square is set, and how, decides what happens. It exists because some logic makes sense to the owner as
  "this one and this one, or that one and that one" but not as a chain of gates. The main use is telling
  "exactly one button" from "more than one". Keep it readable at a glance; that matters more than features.
  - **[Default]** Each row is a rule: every input is on, off or either way, and the outputs it turns on are
    ticked. Squares in a row mean "and", rows mean "or". A row with no inputs picked does nothing, so a
    half-made rule can't set anything off.
  - **[Default]** The rule being edited is also spelled out in words. Rules that fit right now light up.
    Sliding sideways fills a row. Undo works while the grid is open.
  - **[Owner] Every column has to be reachable, and the squares must not shrink to fit (Build 26).**
    **[Default]** When they don't all fit, a scroll bar appears above them. Dragging the letters scrolls too.
    The rule numbers stay in place.
  - **[Owner] 8 outputs was too few (Build 29).** **[Default]** Now up to 16.
  - **[Owner] Up to 26 inputs (Build 30)**, because 16 was too few. They are lettered A to Z, so going
    higher needs new names first. More than 31 outputs would need a different way of storing them.
  - **[Owner] The rule limit has to be very high (Build 31).** Covering every pair of inputs takes 45 rules
    for 10 inputs and 325 for 26. **[Default]** The limit is 999. Only the rows near the screen are built,
    so a full grid stays as quick as a short one. All rows must keep the same height for that to work.
  - **[Default]** New ones remember the last size, not the rules.
- **[Default]** Clock is 15 steps on, 15 off.
- **[Default]** When a leg disappears, for any reason, its wire is left on a loose node in the same place.
  Never delete someone's wire silently.


## ICs

- **[Owner] An IC is a saved circuit, imported.** There is no separate IC editor.
- **[Owner] The circuit keeps its own full copy**, so deleting the original changes nothing.
- **[Owner] "Refresh ICs" updates the copies by hand.** If the original can't be found, that IC is left alone.
  - **[Default]** It matches by name, works on ICs inside ICs, and can be undone in one step.
  - **[Default]** Wires follow their pins even if the pins were moved or renamed.
- **[Default]** Each placed IC has its own memory. ICs can be nested 16 deep, up to 50,000 parts in all.

### Pins
- **[Default]** Pins mark an IC's legs, so nothing has to guess which parts are legs.
- **[Owner] One leg each, set to Input or Output.** An input's leg faces right and it goes on the left of the
  IC. An output's faces left and it goes on the right. The labels describe the IC's point of view, because
  naming them by direction would read backwards.
- **[Owner] Height in the circuit sets the order of the legs.** Each side is counted separately, so an
  output never pushes an input down. There is no ordering menu, on purpose.
  - **[Default]** If two are level, the one further left goes first. The top line shows the position while dragging.
- **[Owner] All of this must be explained in the Pin's own pop-up.**
- **[Default]** A pin's pad turns it on for testing. That is not carried into the IC.


## Files

- **[Owner] A File drop-down with New and Save.** **[Default]** Open, Save a copy, and Save to a file were
  added, since a save needs a way back in.
- **[Default] Work in progress is always kept**, even if never saved. Reloading or updating must never lose it.
- **[Default] Saves include what is on**, so a latch that was on is still on.
- **[Default]** A star by the name means unsaved changes. New and Open ask first.
- **[Default] One file can back up every circuit.** The installed app and the browser may keep separate
  storage, so this is how circuits move between them. Restoring never overwrites a different circuit.
- **Old files must keep opening.** Pins from Build 10 had two legs, and `modern()` converts them. Do the
  same for any future format change.


## The app itself

- **[Owner] A web page added to the home screen.** The owner wanted a native app, but on iPhone that needs a
  computer at least once or a yearly fee. This was accepted after a test page showed the browser could
  be kept out of the way.
- **[Owner] Not hosted inside an AI chat.** It lives in this repo, on GitHub Pages.
- **[Owner] The name is Flexible Logic Simulator.** "Logic Sim" was too generic.
- **[Default] Works offline.** It uses the newest version when online and the stored copy otherwise.
- **[Default] Updates are offered, not forced**, through a button in the File menu.


## Tried or considered, and dropped

| Was | Now | Why |
|---|---|---|
| Everything joined by wires is one net, outputs included | Outputs only send | Signals flowed back through shared outputs |
| Signals only pass between directly connected dots | Not built | Would have broken more than it fixed |
| New parts placed below existing ones, then at the centre by tapping | Dragged from the tray | Useless in cramped circuits; dragging is direct |
| New parts stayed selected after placing | Not selected | Had to deselect before pulling a wire |
| Tap to select, tap to deselect, third tap for the layer below | Each tap goes one layer down | Simpler |
| A Tests button on the main screen | Test circuits are in the Open list | Made room for File |
| Pins with two legs, side chosen by position | One leg, Input or Output | Clearer, and easier to control |
| IC legs worked both ways | One-way | Follows from outputs only sending |
| A box with parts in it ignored wires passing through | Selects every wire it touches | Deleting a section should take one step |
| A four-sided PLA, inputs on the left and top, outputs on the right and bottom | Left and right legs, like every other part | The owner wasn't sure that was how the old one worked, and left the design open |
| A delay that repeats its input later | Timer | Not what was wanted |


## For whoever works on this next

- **It has to keep being easy.** The owner describes what they want in plain words, often by voice, and
  tests on an iPhone. Work out the intent, build it, and explain it without jargon. Ask only when it
  really could go either way.
- **When something seems wrong, test the actual circuit.** Any circuit can be saved to a file and shared.
  Several reports turned out to be the simulator being unclear, not broken, and those are worth fixing too.
- **Everything is in `index.html`**, in plain JavaScript with no libraries and no build step. `sw.js` handles
  offline use. Keep it that way, so any person or AI can pick it up.
- **Raise `BUILD` with every change.** The app uses that number to offer the update, and the top line shows it.
- **Test touch, not clicks**, on a phone-sized screen, before pushing. Pushing to `main` puts it live within
  a minute or two.
- **This repo is public.** Keep personal details out of it.
