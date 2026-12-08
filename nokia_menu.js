function selectOption(menuText) {
  console.log(menuText);
  return Number(prompt(menuText + "\nSelect one:"));
}

function runMenu(menuText, handlers) {
  let choice = selectOption(menuText);
  let action = handlers[choice];

  if (typeof action === "function") {
    action();
  } else if (action && typeof action === "object") {
    runMenu(action.menu, action.handlers);
  } else {
    console.log("Invalid option.");
  }
}

const mainMenuText = `
...................Nokia Main Menu...................

1.Phone book
2.Messages
3.Chat
4.Call register
5.Tones
6.Settings
7.Call divert
8.Music
9.Games
10.Calculator
11.Reminders
12.Clock
13.Profiles
14.Services
15.SIM services
.....................................................
`;

const phoneBookOptionsMenu = `
    ......................Options..................
    1.Memory in use
    2.Type of view
    3.Memory status
    ...............................................
`;

const phoneBookMenu = `
  ..................Phone Book Menu...................
  1.Search
  2.Service Nos
  3.Add name
  4.Erase
  5.Edit
  6.Copy
  7.Assign tone
  8.Send b'card
  9.Options
  10.Speed dails
  11.Voicetags
  ....................................................
`;

const messageSet1Menu = `
      ..................Set 1..................
1. Message centre number
2. Messages sent as
3. Message validity
      .........................................
`;

const messageCommonMenu = `
      ..................Common..................
1. Delivery reports
2. Reply via same centre
3. Character support
      .........................................
`;

const messageSettingsMenu = `
    ...................Message settings..................
1. Set 1
2. Common
    .....................................................
`;

const messageMenu = `
  .......................Message Menu..............
  1.Write messages
  2.Inbox
  3.Outbox
  4.Picture Messages
  5.Templates
  6.Smileys
  7.Message Settings
  8.Info service
  9.Voice mailbox number
  10.Service command editor
  ...................................................
`;

const callDurationMenu = `
      ..................Call duration..................
1. Last call duration
2. All calls’ duration
3. Received calls’ duration
4. Dialed calls’ duration
5. Clear timer
      .........................................
`;

const showCallCostsMenu = `
      ..................Show call costs..................
1. Last call cost
2. All calls’ cost
3. Clear counters
      ..................................................
`;

const callCostSettingsMenu = `
      ..................Call cost settings..................
1. Call cost limit
2. Show costs in
      ......................................................
`;

const callRegisterMenu = `
  .......................Call Register Menu..............
1. Missed calls
2. Received calls
3. Dialled numbers
4. Erase recent call lists
5. Show call duration
6. Show call costs
7. Call cost settings
8. Prepaid credit
  ...................................................
`;

const tonesMenu = `
  .......................Tones Menu..............
1. Ringing tone
2. Ringing volume
3. Incoming call alert
4. Message alert tone
5. Keypad tones
6. Warning tones
7. Vibrating alert
8. Screen saver
  ...................................................
`;

const callSettingsMenu = `
  .......................Call Settings Menu..............
1. Automatic redial
2. Speed dialing
3. Call waiting options
4. Own number sending
5. Phone line in use
6. Automatic answer
  ...................................................
`;

const phoneSettingsMenu = `
  .......................Phone Settings Menu..............
1. Language
2. Cell info display
3. Welcome note
4. Network selection
5. Confirm SIM service actions
  ...................................................
`;

const securitySettingsMenu = `
  .......................Security Settings Menu..............
1. PIN code request
2. Call barring service
3. Fixed dialing
4. Closed user group
5. Security level
6. Change access codes
  ...................................................
`;

const settingsMenu = `
  .......................Settings Menu..............
1. Call settings
2. Phone settings
3. Security settings
4. Restore factory settings
  ...................................................
`;

const musicMenu = `
  .......................Music Menu..............
1. Music player
2. Radio
3. Recorder
4. Track list
  ................................................
`;

const clockMenu = `
  .......................Clock Menu..............
1. Alarm clock
2. Clock settings
3. Date setting
4. Stopwatch
5. Countdown timer
6. Auto update of date and time
  .................................................
`;

const mainMenuHandlers = {
  1: {
    menu: phoneBookMenu,
    handlers: {
      1: () => console.log("Searching..."),
      2: () => console.log("09082884628"),
      3: () => console.log("Timothy Olusegun "),
      4: () => console.log("Erasing..."),
      5: () => console.log("You have edited this contact successfully"),
      6: () => console.log("Copy details "),
      7: () => console.log("Assigning tone"),
      8: () => console.log("Send birthday card"),
      9: {
        menu: phoneBookOptionsMenu,
        handlers: {
          1: () => console.log("Nokia 33 Memory in use"),
          2: () => console.log("Full View"),
          3: () => console.log("5 GByte")
        }
      },
      10: () => console.log("Speed dailing"),
      11: () => console.log("Voicetags")
    }
  },
  2: {
    menu: messageMenu,
    handlers: {
      1: () => console.log("Written Message"),
      2: () => console.log("My Inbox"),
      3: () => console.log("My Outbox "),
      4: () => console.log("My Picture Messages "),
      5: () => console.log("My Templates"),
      6: () => console.log("My Smileys "),
      7: {
        menu: messageSettingsMenu,
        handlers: {
          1: {
            menu: messageSet1Menu,
            handlers: {
              1: () => console.log("My Message centre number "),
              2: () => console.log("This Message was sent as a ... "),
              3: () => console.log("This Message is valid  ")
            }
          },
          2: {
            menu: messageCommonMenu,
            handlers: {
              1: () => console.log("My Delivery reports "),
              2: () => console.log("Please reply via same centre "),
              3: () => console.log("My Character support  ")
            }
          }
        }
      },
      8: () => console.log("My Info service "),
      9: () => console.log("My Voice mailbox number "),
      10: () => console.log("My Service command editor  ")
    }
  },
  3: () => console.log("Chat anyone in your contacts "),
  4: {
    menu: callRegisterMenu,
    handlers: {
      1: () => console.log("Your missed calls"),
      2: () => console.log("Your received calls "),
      3: () => console.log("You dialed these numbers  "),
      4: () => console.log("You have erased your recent call list "),
      5: {
        menu: callDurationMenu,
        handlers: {
          1: () => console.log("Your Last call duration "),
          2: () => console.log("All your calls’ duration "),
          3: () => console.log("Your Received calls’ duration  "),
          4: () => console.log("Your Dialed calls’ duration  "),
          5: () => console.log("Timer Cleared ")
        }
      },
      6: {
        menu: showCallCostsMenu,
        handlers: {
          1: () => console.log("Your Last call cost... "),
          2: () => console.log("All calls’ cost..."),
          3: () => console.log("Counters Cleared  ")
        }
      },
      7: {
        menu: callCostSettingsMenu,
        handlers: {
          1: () => console.log("Your Call cost limit is... "),
          2: () => console.log("Show costs in Naira ")
        }
      },
      8: () => console.log("Your Prepaid Credit Details ")
    }
  },
  5: {
    menu: tonesMenu,
    handlers: {
      1: () => console.log("Playing Ringing tone"),
      2: () => console.log("Ringing volume:5 "),
      3: () => console.log("Incoming call alert..."),
      4: () => console.log("Message alert tone: Tone 5 "),
      5: () => console.log("Keypad tone: Tone 3 "),
      6: () => console.log("Playing Warning tone "),
      7: () => console.log("Vibrating alert"),
      8: () => console.log("Screen saver")
    }
  },
  6: {
    menu: settingsMenu,
    handlers: {
      1: {
        menu: callSettingsMenu,
        handlers: {
          1: () => console.log("Redialing..."),
          2: () => console.log("Dailing..."),
          3: () => {
            console.log("Abort call");
            console.log("H-free");
            console.log("H-held");
          },
          4: () => console.log("Own number sending..."),
          5: () => console.log("Phone line in use!"),
          6: () => console.log("Answering...")
        }
      },
      2: {
        menu: phoneSettingsMenu,
        handlers: {
          1: () => console.log("English Language"),
          2: () => console.log("Cell information"),
          3: () => console.log("Welcome!"),
          4: () => console.log(" MTN NG "),
          5: () => console.log("SIM service actions confirmed")
        }
      },
      3: {
        menu: securitySettingsMenu,
        handlers: {
          1: () => console.log("PIN code: 1234"),
          2: () => console.log("Call barred "),
          3: () => console.log("Fixed dialing..."),
          4: () => console.log("Closed user group"),
          5: () => console.log("Security level: 100%"),
          6: () => console.log("Access code changed")
        }
      },
      4: () => console.log("Restoring factory settings...")
    }
  },
  7: () => console.log("Diverting Call"),
  8: {
    menu: musicMenu,
    handlers: {
      1: () => console.log("Music player"),
      2: () => console.log("Radio "),
      3: () => console.log("Recording in progress"),
      4: () => console.log("Track list ")
    }
  },
  9: () => console.log("Games"),
  10: () => console.log("Calculator App"),
  11: () => console.log("Reminders App"),
  12: {
    menu: clockMenu,
    handlers: {
      1: () => console.log("Alarm clock"),
      2: () => console.log("Clock settings "),
      3: () => console.log("Set Date"),
      4: () => console.log("Stopwatch"),
      5: () => console.log("Countdown timer"),
      6: () => console.log("Updating date and time")
    }
  },
  13: () => console.log("Profiles"),
  14: () => console.log("Services"),
  15: () => console.log("SIM services 2")
};
