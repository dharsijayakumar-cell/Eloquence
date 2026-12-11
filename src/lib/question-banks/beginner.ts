import type { PublicQuestion, Quiz } from "../quizzes";

/** Owner-supplied Beginner content in its original mixed order. Answers stay on the server. */
export const BEGINNER_BANK: Record<number, Quiz<PublicQuestion>> = {
  "1": {
    "levelId": 1,
    "badge": "",
    "secure": true,
    "questions": [
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "She go to college every day.",
          "She goes to college every day.",
          "She going to college every day.",
          "She gone to college every day."
        ],
        "category": "Grammar"
      },
      {
        "prompt": "What does borrow mean?",
        "options": [
          "To give something away permanently",
          "To take something temporarily and return it",
          "To purchase something",
          "To throw something away"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Meera visits the community garden every evening. She waters the plants and removes dry leaves. On Sundays, she also helps new members learn how to grow vegetables.\n\nWhat does Meera do on Sundays?",
        "options": [
          "Sells vegetables",
          "Teaches new members gardening",
          "Buys plants",
          "Cleans the nearby road"
        ],
        "category": "Reading"
      },
      {
        "prompt": "Choose the correct plural.\n\nOne box, two _____.",
        "options": [
          "Box",
          "Boxs",
          "Boxes",
          "Boxies"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "A punctual person is someone who:",
        "options": [
          "Arrives on time",
          "Always arrives late",
          "Avoids appointments",
          "Changes plans frequently"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "What time will the laboratory open?",
        "options": [
          "8 a.m.",
          "9 a.m.",
          "10 a.m.",
          "11 a.m."
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "Attention, students. The computer laboratory will open at 10 a.m. tomorrow instead of its usual opening time of 9 a.m."
      },
      {
        "prompt": "Choose the correct article.\n\nI bought _____ umbrella yesterday.",
        "options": [
          "A",
          "An",
          "The",
          "No article"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "What is the opposite of empty?",
        "options": [
          "Open",
          "Light",
          "Full",
          "Small"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "A book exchange programme has started at the local library. Members can bring books they have finished reading and exchange them for other books. The programme aims to encourage reading and sharing.\n\nWhat is the main purpose of the programme?",
        "options": [
          "To sell expensive books",
          "To encourage reading and sharing",
          "To close the library",
          "To collect school fees"
        ],
        "category": "Reading"
      },
      {
        "prompt": "Where is the exhibition?",
        "options": [
          "First floor",
          "Ground floor",
          "Second floor",
          "Outside the college"
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "The annual art exhibition will be held in the college auditorium. Visitors can find the exhibition on the second floor, near the main staircase."
      }
    ]
  },
  "2": {
    "levelId": 2,
    "badge": "",
    "secure": true,
    "questions": [
      {
        "prompt": "What is a receipt?",
        "options": [
          "A document showing that payment was made",
          "A list of future holidays",
          "A travel ticket",
          "A shopping basket"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Choose the correct question.",
        "options": [
          "Where you live?",
          "Where does you live?",
          "Where do you live?",
          "Where living you?"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "When should the visitor arrive?",
        "options": [
          "Thursday at 3:30 p.m.",
          "Thursday at 3:20 p.m.",
          "Friday at 3:20 p.m.",
          "Thursday at 4 p.m."
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "Your appointment is confirmed for Thursday at 3:30 p.m. Please arrive ten minutes early and report to the reception desk."
      },
      {
        "prompt": "Where do passengers usually wait to board a bus?",
        "options": [
          "A railway platform",
          "A bus stop",
          "A ticket office",
          "A parking garage"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Choose the correct possessive word.\n\nThis is _____ bag.",
        "options": [
          "My",
          "Me",
          "I",
          "Mine's"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "The college sports centre has introduced an online booking system. Students can reserve badminton courts through the mobile application. Bookings can be made up to three days in advance.\n\nHow can students reserve a court?",
        "options": [
          "By writing a letter",
          "Through the mobile application",
          "By visiting a bank",
          "By calling the library"
        ],
        "category": "Reading"
      },
      {
        "prompt": "What does closed mean?",
        "options": [
          "Ready to open",
          "Not open for business",
          "Newly constructed",
          "Available for booking"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Complete the sentence.\n\nThe keys are _____ the drawer.",
        "options": [
          "Inside",
          "Between",
          "Across",
          "During"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "A post office now provides parcel tracking. Customers receive a tracking number after sending a package. They can enter this number on the postal website to check the delivery status.\n\nWhat does a tracking number help customers do?",
        "options": [
          "Change the parcel's colour",
          "Check the parcel's delivery status",
          "Purchase a new parcel",
          "Cancel their postal account"
        ],
        "category": "Reading"
      },
      {
        "prompt": "Where should passengers board?",
        "options": [
          "Bay 2",
          "Bay 3",
          "Bay 4",
          "Bay 6"
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "Passengers travelling to Salem should board the bus at Bay 4. The bus is expected to depart at 6:15 p.m."
      }
    ]
  },
  "3": {
    "levelId": 3,
    "badge": "",
    "secure": true,
    "questions": [
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "I am waiting for the bus now.",
          "I waiting for the bus now.",
          "I waits for the bus now.",
          "I waited for the bus now."
        ],
        "category": "Grammar"
      },
      {
        "prompt": "An appointment is:",
        "options": [
          "A planned meeting at a particular time",
          "An unexpected journey",
          "A shopping discount",
          "A written examination"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "The town has introduced a recycling programme. Residents can place paper, plastic and glass in separate containers. Food waste is not accepted at the recycling station.\n\nWhich item is not accepted?",
        "options": [
          "Paper",
          "Plastic",
          "Glass",
          "Food waste"
        ],
        "category": "Reading"
      },
      {
        "prompt": "What does clean mean as a verb?",
        "options": [
          "To decorate something",
          "To move something",
          "To remove dirt",
          "To purchase something"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Choose the correct past-tense sentence.",
        "options": [
          "We watch a film yesterday.",
          "We watched a film yesterday.",
          "We watching a film yesterday.",
          "We watches a film yesterday."
        ],
        "category": "Grammar"
      },
      {
        "prompt": "When is the deadline?",
        "options": [
          "Tuesday at 4 p.m.",
          "Wednesday at 4 p.m.",
          "Thursday at 4 p.m.",
          "Friday at 4 p.m."
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "Entries for the drawing competition must be submitted by Wednesday at 4 p.m. Late entries will not be accepted."
      },
      {
        "prompt": "What does fragile mean?",
        "options": [
          "Easily broken or damaged",
          "Very heavy",
          "Difficult to find",
          "Extremely colourful"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "There are a small pharmacy near my house.",
          "There have a small pharmacy near my house.",
          "There is a small pharmacy near my house.",
          "There be a small pharmacy near my house."
        ],
        "category": "Grammar"
      },
      {
        "prompt": "Arun joined a weekend photography club. The club organises outdoor activities twice a month. Arun hopes to learn how to use different camera settings and take better photographs.\n\nWhy did Arun join the club?",
        "options": [
          "To learn photography",
          "To sell cameras",
          "To find a new job",
          "To organise sports events"
        ],
        "category": "Reading"
      },
      {
        "prompt": "Where is breakfast served?",
        "options": [
          "Near the reception",
          "Beside the garden",
          "On the rooftop",
          "Inside the conference room"
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "Good morning. Breakfast is served in the dining area beside the garden. Guests can visit between 7 a.m. and 10 a.m."
      }
    ]
  },
  "4": {
    "levelId": 4,
    "badge": "",
    "secure": true,
    "questions": [
      {
        "prompt": "What does available mean?",
        "options": [
          "Ready to be used or obtained",
          "Permanently broken",
          "Difficult to understand",
          "No longer required"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "She don't like coffee.",
          "She doesn't likes coffee.",
          "She doesn't like coffee.",
          "She not like coffee."
        ],
        "category": "Grammar"
      },
      {
        "prompt": "A college introduced reusable lunch containers. Students pay a small deposit when borrowing a container. The deposit is returned when they bring the container back to the collection desk.\n\nWhen is the deposit returned?",
        "options": [
          "When the container is returned",
          "When a student buys lunch",
          "At the end of the semester",
          "When the container is damaged"
        ],
        "category": "Reading"
      },
      {
        "prompt": "What does select mean?",
        "options": [
          "Reject everything",
          "Choose one option",
          "Forget a decision",
          "Repair an object"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Complete the sentence.\n\nYou _____ wear a helmet while riding a motorcycle.",
        "options": [
          "should",
          "has",
          "does",
          "are"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "When will the pool reopen?",
        "options": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday"
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "The swimming pool will remain closed on Monday and Tuesday for maintenance. It will reopen to members on Wednesday morning."
      },
      {
        "prompt": "What does delay mean?",
        "options": [
          "To happen earlier than planned",
          "To happen later than expected",
          "To finish immediately",
          "To change ownership"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Choose the correct instruction.",
        "options": [
          "Wrote your name here.",
          "Writing your name here.",
          "Writes your name here.",
          "Write your name here."
        ],
        "category": "Grammar"
      },
      {
        "prompt": "A health camp was organised at a community hall. Doctors offered free eye examinations and basic health advice. Visitors were asked to bring their previous medical reports if available.\n\nWhat service was offered free of charge?",
        "options": [
          "Eye examinations",
          "Hotel accommodation",
          "Driving lessons",
          "Computer training"
        ],
        "category": "Reading"
      },
      {
        "prompt": "What should the owner identify?",
        "options": [
          "A blue water bottle",
          "A green folder",
          "A small red notebook",
          "A yellow umbrella"
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "A black backpack was found near the cafeteria. The owner can collect it from the security office after identifying the small red notebook inside."
      }
    ]
  },
  "5": {
    "levelId": 5,
    "badge": "",
    "secure": true,
    "questions": [
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "There isn't many chairs in the room.",
          "There aren't much chairs in the room.",
          "There aren't many chairs in the room.",
          "There isn't a few chairs in the room."
        ],
        "category": "Grammar"
      },
      {
        "prompt": "What does recommend mean?",
        "options": [
          "To suggest something as a good choice",
          "To refuse to answer",
          "To forget an appointment",
          "To pay for something"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "By which date must students collect their documents?",
        "options": [
          "14th",
          "16th",
          "18th",
          "20th"
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "Students travelling for the educational visit must collect their travel documents by the 16th. The group reservation is scheduled for the 18th."
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "I have went to the market.",
          "I has gone to the market.",
          "I have gone to the market.",
          "I going to the market."
        ],
        "category": "Grammar"
      },
      {
        "prompt": "What does accurate mean?",
        "options": [
          "Correct and free from mistakes",
          "Very expensive",
          "Difficult to carry",
          "Completely unnecessary"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "The college introduced a digital attendance system. Students scan their identity cards at the entrance. The system records their arrival time and sends attendance information to the department.\n\nHow is attendance recorded?",
        "options": [
          "By signing a paper register",
          "By scanning identity cards",
          "By sending a text message",
          "By calling the department"
        ],
        "category": "Reading"
      },
      {
        "prompt": "What does require mean?",
        "options": [
          "To need something",
          "To avoid something",
          "To exchange something",
          "To lose something"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Complete the sentence.\n\nIf she _____ early, she can join us.",
        "options": [
          "arrive",
          "arrives",
          "arriving",
          "arrived"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "A neighbourhood library has extended its evening hours during examination season. Students can now use the reading room until 9 p.m. instead of the usual 7 p.m. The borrowing counter still closes at 6 p.m.\n\nUntil what time can students use the reading room?",
        "options": [
          "6 p.m.",
          "7 p.m.",
          "8 p.m.",
          "9 p.m."
        ],
        "category": "Reading"
      },
      {
        "prompt": "When is the meeting?",
        "options": [
          "Thursday at 4 p.m.",
          "Friday at 4 p.m.",
          "Friday at 5 p.m.",
          "Saturday at 4 p.m."
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "The photography club meeting has been moved to Friday at 4 p.m. Members should bring their cameras. The meeting room remains the same."
      }
    ]
  },
  "6": {
    "levelId": 6,
    "badge": "",
    "secure": true,
    "questions": [
      {
        "prompt": "What does occasionally mean?",
        "options": [
          "Every minute",
          "Sometimes, but not regularly",
          "Every single day",
          "Never"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Complete the sentence.\n\nMy father _____ the newspaper every morning.",
        "options": [
          "read",
          "reads",
          "reading",
          "are reading"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "A neighbourhood recycling centre accepts paper, cardboard and plastic bottles. Residents must separate these materials before placing them in the marked containers. Glass items should be taken to a separate collection point.\n\nWhich material must be taken to a separate collection point?",
        "options": [
          "Paper",
          "Cardboard",
          "Plastic bottles",
          "Glass"
        ],
        "category": "Reading"
      },
      {
        "prompt": "When does the fitness centre open on Sundays?",
        "options": [
          "5 a.m.",
          "5:30 a.m.",
          "6 a.m.",
          "7 a.m."
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "The fitness centre opens at 5:30 a.m. on weekdays. On Sundays, it opens later, at 7 a.m. All members must show their membership cards at the entrance."
      },
      {
        "prompt": "Choose the correct option.\n\nShe _____ coffee, but she enjoys tea.",
        "options": [
          "don't like",
          "doesn't likes",
          "doesn't like",
          "not likes"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "What does schedule mean?",
        "options": [
          "A plan showing activities and their times",
          "A type of food",
          "A payment receipt",
          "A place for storage"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "A small bakery prepares fresh bread twice a day. The morning batch is ready by 7 a.m., while the evening batch is available after 5 p.m. Customers can place special orders one day in advance.\n\nWhen is the evening batch available?",
        "options": [
          "Before 7 a.m.",
          "At noon",
          "After 5 p.m.",
          "At midnight"
        ],
        "category": "Reading"
      },
      {
        "prompt": "Which word means to do something again?",
        "options": [
          "Repeat",
          "Remove",
          "Refuse",
          "Replace"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Complete the sentence.\n\nThere _____ two windows in my classroom.",
        "options": [
          "is",
          "are",
          "was",
          "be"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "On which day will the class take place next week?",
        "options": [
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "Your weekly dance class has moved from Thursday to Wednesday. The time remains unchanged at 5:30 p.m. The new arrangement begins next week."
      }
    ]
  },
  "7": {
    "levelId": 7,
    "badge": "",
    "secure": true,
    "questions": [
      {
        "prompt": "Choose the correct question.",
        "options": [
          "How much these shoes cost?",
          "How much do these shoes cost?",
          "How much does these shoes cost?",
          "How much are cost these shoes?"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "What does exchange mean in a shop?",
        "options": [
          "To return an item and receive another one",
          "To throw an item away",
          "To borrow money",
          "To close the shop"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "What is the payment deadline?",
        "options": [
          "The 8th",
          "The 10th",
          "The 18th",
          "The 28th"
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "Hello. I am calling about the electricity bill. The payment deadline is the 18th of this month. Payments can be made through the website or at the local office."
      },
      {
        "prompt": "A visitor arriving at the museum must first collect a visitor pass from the entrance desk. The pass should be displayed throughout the visit. Visitors must return it before leaving the building.\n\nWhere should visitors collect their pass?",
        "options": [
          "At the entrance desk",
          "In the cafeteria",
          "At the exit gate",
          "In the parking area"
        ],
        "category": "Reading"
      },
      {
        "prompt": "What does recommend mean?",
        "options": [
          "To suggest something as a good choice",
          "To refuse to answer",
          "To forget an appointment",
          "To pay for something"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Complete the sentence.\n\n_____ you please open the window?",
        "options": [
          "Could",
          "Has",
          "Does",
          "Are"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "The college library allows students to borrow up to four books at a time. Books can be kept for fourteen days. Students who need more time can request an extension before the due date.\n\nHow many books can a student borrow at once?",
        "options": [
          "Two",
          "Three",
          "Four",
          "Six"
        ],
        "category": "Reading"
      },
      {
        "prompt": "Which word means a person who buys goods or services?",
        "options": [
          "Customer",
          "Supplier",
          "Driver",
          "Manager"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Complete the sentence.\n\nThere is _____ water in the bottle.",
        "options": [
          "a few",
          "many",
          "a little",
          "several"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "What should the user do after receiving the verification code?",
        "options": [
          "Delete the account",
          "Enter the code and create a new password",
          "Visit the nearest bank",
          "Send a printed letter"
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "To reset your account password, select 'Forgot Password' on the login page. You will receive a verification code by email. Enter the code and create a new password."
      }
    ]
  },
  "8": {
    "levelId": 8,
    "badge": "",
    "secure": true,
    "questions": [
      {
        "prompt": "What does postpone mean?",
        "options": [
          "To bring something forward",
          "To delay something until a later time",
          "To complete something early",
          "To cancel something permanently"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Choose the correct option.\n\nWe _____ visit the museum tomorrow.",
        "options": [
          "going to",
          "are going to",
          "is going to",
          "am going to"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "A group of friends plans to visit a nearby hill station. They will travel by train on Saturday morning and return on Sunday evening. Each person has agreed to carry one shared item, such as snacks, water or a first-aid kit.\n\nWhen will the group return?",
        "options": [
          "Saturday morning",
          "Saturday evening",
          "Sunday morning",
          "Sunday evening"
        ],
        "category": "Reading"
      },
      {
        "prompt": "Why was the trip moved?",
        "options": [
          "The destination changed.",
          "The buses were unavailable.",
          "The students requested a different destination.",
          "The departure time changed."
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "The school trip has been moved to the 22nd of August because the buses are unavailable on the original date. The destination and departure time will remain the same."
      },
      {
        "prompt": "What does destination mean?",
        "options": [
          "The place someone is travelling to",
          "The amount paid for travel",
          "The time of departure",
          "The luggage carried"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Complete the sentence.\n\nI _____ call you when I reach home.",
        "options": [
          "will",
          "was",
          "did",
          "have"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "The local theatre has announced two performances of a play. The afternoon show begins at 2 p.m., and the evening show begins at 7 p.m. Tickets for both performances can be booked online.\n\nWhich performance begins at 7 p.m.?",
        "options": [
          "Morning show",
          "Afternoon show",
          "Evening show",
          "Weekend rehearsal"
        ],
        "category": "Reading"
      },
      {
        "prompt": "What does reservation mean?",
        "options": [
          "An arrangement to keep a place or service for someone",
          "A request to cancel a service",
          "A payment made after an event",
          "A list of complaints"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "She will visits her aunt tomorrow.",
          "She will visit her aunt tomorrow.",
          "She will visiting her aunt tomorrow.",
          "She will visited her aunt tomorrow."
        ],
        "category": "Grammar"
      },
      {
        "prompt": "When does boarding begin?",
        "options": [
          "7:45 p.m.",
          "8:05 p.m.",
          "8:45 p.m.",
          "9:05 p.m."
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "Your flight is scheduled to depart at 8:45 p.m. Boarding begins at 8:05 p.m. Please be at Gate 12 at least thirty minutes before departure."
      }
    ]
  },
  "9": {
    "levelId": 9,
    "badge": "",
    "secure": true,
    "questions": [
      {
        "prompt": "What does mandatory mean?",
        "options": [
          "Optional",
          "Required",
          "Unusual",
          "Temporary"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Complete the sentence.\n\nYou _____ switch off your phone during the examination.",
        "options": [
          "must",
          "might",
          "would",
          "could have"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "What must students wear?",
        "options": [
          "Sports shoes and a cap",
          "Safety glasses and a laboratory coat",
          "A school uniform only",
          "Gloves and a helmet"
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "Before using the laboratory equipment, wear your safety glasses and laboratory coat. Do not touch any equipment until the instructor gives permission."
      },
      {
        "prompt": "A notice in the apartment building explains that residents should place household waste in the labelled bins. Wet waste must go into the green bin, while dry recyclable waste belongs in the blue bin.\n\nWhere should residents place dry recyclable waste?",
        "options": [
          "Green bin",
          "Blue bin",
          "Red bin",
          "Outside the building"
        ],
        "category": "Reading"
      },
      {
        "prompt": "What does permission mean?",
        "options": [
          "Approval to do something",
          "A warning about danger",
          "A request for payment",
          "A list of instructions"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "You should to drink enough water.",
          "You should drinking enough water.",
          "You should drink enough water.",
          "You should drinks enough water."
        ],
        "category": "Grammar"
      },
      {
        "prompt": "A recipe instructs the cook to wash the vegetables first, cut them into small pieces, heat oil in a pan and then add the vegetables. The mixture should be stirred for five minutes.\n\nWhat should the cook do immediately after cutting the vegetables?",
        "options": [
          "Add salt to cold water",
          "Heat oil in a pan",
          "Serve the vegetables",
          "Wash the cooking pan"
        ],
        "category": "Reading"
      },
      {
        "prompt": "Which word means to check something carefully?",
        "options": [
          "Inspect",
          "Ignore",
          "Borrow",
          "Deliver"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Complete the sentence.\n\nYou _____ park your vehicle in front of the emergency exit.",
        "options": [
          "must",
          "must not",
          "should",
          "may"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "What should someone do if their library card is lost?",
        "options": [
          "Buy a new library",
          "Inform the librarian",
          "Borrow someone else's card",
          "Stop visiting the library"
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "Please keep your library card with you while borrowing books. If the card is lost, inform the librarian immediately so that a replacement can be arranged."
      }
    ]
  },
  "10": {
    "levelId": 10,
    "badge": "",
    "secure": true,
    "questions": [
      {
        "prompt": "Choose the correct option.\n\nI _____ never travelled by aeroplane.",
        "options": [
          "has",
          "have",
          "am",
          "was"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "What does memorable mean?",
        "options": [
          "Easy to forget",
          "Worth remembering",
          "Difficult to pronounce",
          "Unimportant"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "During her first visit to a science museum, Kavya explored the space exhibition and watched a short documentary about planets. She especially enjoyed the interactive display that allowed visitors to compare the sizes of different planets.\n\nWhich part did Kavya enjoy most?",
        "options": [
          "The museum cafeteria",
          "The interactive planet display",
          "The gift shop",
          "The outdoor garden"
        ],
        "category": "Reading"
      },
      {
        "prompt": "What did the family join?",
        "options": [
          "A cooking class",
          "A guided tour",
          "A music performance",
          "A sports competition"
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "Last weekend, our family visited a wildlife park. We arrived early in the morning and joined a guided tour. The guide explained the habits of several animals and showed us the bird observation area."
      },
      {
        "prompt": "What does exhausted mean?",
        "options": [
          "Extremely tired",
          "Very hungry",
          "Completely surprised",
          "Slightly confused"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Complete the sentence.\n\nShe _____ her project yesterday.",
        "options": [
          "finish",
          "finishes",
          "finished",
          "finishing"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "A family spent their holiday at a village near a river. They visited a local market, tried traditional food and attended a cultural performance organised by residents. They returned home with photographs and handmade souvenirs.\n\nWhat did the family bring home?",
        "options": [
          "New furniture",
          "Photographs and handmade souvenirs",
          "Sports equipment",
          "School books"
        ],
        "category": "Reading"
      },
      {
        "prompt": "Which word means a strong feeling of happiness?",
        "options": [
          "Joy",
          "Fear",
          "Doubt",
          "Anger"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "We have saw that movie.",
          "We has seen that movie.",
          "We have seen that movie.",
          "We seeing that movie."
        ],
        "category": "Grammar"
      },
      {
        "prompt": "What did the speaker make?",
        "options": [
          "A wooden chair",
          "A small bowl",
          "A painting",
          "A paper model"
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "I attended a pottery workshop last Saturday. At first, I found it difficult to shape the clay. After receiving guidance from the instructor, I managed to make a small bowl."
      }
    ]
  },
  "11": {
    "levelId": 11,
    "badge": "",
    "secure": true,
    "questions": [
      {
        "prompt": "What does replace mean?",
        "options": [
          "To put something else in place of an item",
          "To keep something unchanged",
          "To hide something",
          "To borrow something temporarily"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Choose the correct option.\n\nIf you feel unwell, you _____ visit a doctor.",
        "options": [
          "should",
          "are",
          "did",
          "has"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "A customer noticed that the headphones he purchased were not working. He returned to the shop with the receipt and explained the problem. The shop assistant tested the product and offered a replacement.\n\nWhat did the shop assistant offer?",
        "options": [
          "A discount on food",
          "A replacement product",
          "A new shopping bag",
          "A travel ticket"
        ],
        "category": "Reading"
      },
      {
        "prompt": "How long may the interruption last?",
        "options": [
          "Five minutes",
          "Ten minutes",
          "Twenty minutes",
          "One hour"
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "Your internet connection may be interrupted for approximately twenty minutes while the service provider carries out maintenance. Please save any important online work before the interruption begins."
      },
      {
        "prompt": "What does damaged mean?",
        "options": [
          "In perfect condition",
          "Harmed or broken",
          "Newly purchased",
          "Carefully stored"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Complete the sentence.\n\nThe shop _____ open because the owner is ill.",
        "options": [
          "aren't",
          "isn't",
          "don't",
          "doesn't be"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "A student forgot her identity card at home. The examination office allowed her to collect a temporary entry pass after verifying her details. She was advised to bring her identity card the next day.\n\nWhy was a temporary pass issued?",
        "options": [
          "She had lost her examination paper.",
          "She had forgotten her identity card.",
          "She had arrived late for class.",
          "She had changed her course."
        ],
        "category": "Reading"
      },
      {
        "prompt": "Which word means to give something back to its owner?",
        "options": [
          "Return",
          "Receive",
          "Collect",
          "Purchase"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "There is too many people in the room.",
          "There are too much people in the room.",
          "There are too many people in the room.",
          "There be too many people in the room."
        ],
        "category": "Grammar"
      },
      {
        "prompt": "What should the customer do first?",
        "options": [
          "Make another payment immediately",
          "Wait ten minutes and check email",
          "Cancel their bank account",
          "Visit the booking office next month"
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "If your payment has been deducted but the booking confirmation has not arrived, wait for ten minutes and check your email. If there is still no confirmation, contact customer support with your transaction reference."
      }
    ]
  },
  "12": {
    "levelId": 12,
    "badge": "",
    "secure": true,
    "questions": [
      {
        "prompt": "Choose the correct option.\n\nThis is the _____ road to the station.",
        "options": [
          "short",
          "shorter",
          "shortest",
          "most short"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "What does similar mean?",
        "options": [
          "Almost the same",
          "Completely opposite",
          "Very expensive",
          "Difficult to locate"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Which train journey is shorter?",
        "options": [
          "Morning train",
          "Afternoon train",
          "Both take the same time",
          "Neither train reaches the city"
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "The morning train takes two hours to reach the city. The afternoon service takes two hours and thirty minutes because it stops at two additional stations."
      },
      {
        "prompt": "A college has two study halls. The first is larger and has computers, while the second is smaller and usually quieter. Students can choose either space depending on their needs.\n\nWhich study hall is usually quieter?",
        "options": [
          "The first one",
          "The second one",
          "Both are equally noisy",
          "Neither is open"
        ],
        "category": "Reading"
      },
      {
        "prompt": "What does difference mean?",
        "options": [
          "A way in which two or more things are not the same",
          "A repeated action",
          "A shared location",
          "A common schedule"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Complete the sentence.\n\nMy new phone is _____ expensive than my old phone.",
        "options": [
          "more",
          "most",
          "much",
          "many"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "A fruit shop sells apples in two sizes. Small apples cost ₹80 per kilogram, while large apples cost ₹100 per kilogram. Both varieties are fresh and locally grown.\n\nHow much does one kilogram of large apples cost?",
        "options": [
          "₹60",
          "₹80",
          "₹100",
          "₹120"
        ],
        "category": "Reading"
      },
      {
        "prompt": "What does prefer mean?",
        "options": [
          "To like one choice more than another",
          "To reject every choice",
          "To forget a decision",
          "To change a product"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "This exercise is easy than that one.",
          "This exercise is easiest than that one.",
          "This exercise is easier than that one.",
          "This exercise more easy that one."
        ],
        "category": "Grammar"
      },
      {
        "prompt": "Which route is described as the quickest?",
        "options": [
          "Blue route",
          "Green route",
          "Both routes",
          "Neither route"
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "The blue route is the quickest way to reach the airport during the morning. The green route is longer but has fewer toll roads. Travellers should choose according to their priorities."
      }
    ]
  },
  "13": {
    "levelId": 13,
    "badge": "",
    "secure": true,
    "questions": [
      {
        "prompt": "What does confirm mean?",
        "options": [
          "To check and establish that something is correct",
          "To cancel an arrangement",
          "To hide information",
          "To make a complaint"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Complete the sentence.\n\nNeither Rani nor her friends _____ available today.",
        "options": [
          "is",
          "are",
          "was",
          "has"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "A student sent an email to the course coordinator asking whether the final assignment could be submitted electronically. The coordinator replied that digital submissions were accepted, provided the file was uploaded before 5 p.m. on the deadline date.\n\nHow should the student submit the assignment?",
        "options": [
          "By handing it to a shopkeeper",
          "By uploading the file before the deadline",
          "By sending it after the deadline",
          "By posting it without a name"
        ],
        "category": "Reading"
      },
      {
        "prompt": "When is the appointment?",
        "options": [
          "Monday at 9 a.m.",
          "Monday at 10 a.m.",
          "Monday at 11 a.m.",
          "Tuesday at 11 a.m."
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "Hello, this is a confirmation of your appointment with the career adviser. Your meeting is scheduled for Monday at 11 a.m. Please reply to this message if you need to change the time."
      },
      {
        "prompt": "What does inform mean?",
        "options": [
          "To give someone information",
          "To take someone's belongings",
          "To refuse a request",
          "To delay a meeting"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Choose the correct option.\n\nShe asked me _____ I needed help.",
        "options": [
          "what",
          "whether",
          "whose",
          "where"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "A community centre has introduced a suggestion box. Visitors can write down their ideas about improving the facilities. The management reviews the suggestions at the end of each month.\n\nWhat happens to the suggestions?",
        "options": [
          "They are immediately discarded.",
          "They are reviewed monthly.",
          "They are sent to another city.",
          "They are published in newspapers."
        ],
        "category": "Reading"
      },
      {
        "prompt": "Which word means a polite request for help or information?",
        "options": [
          "Enquiry",
          "Argument",
          "Warning",
          "Competition"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Complete the sentence.\n\nI am looking forward to _____ you again.",
        "options": [
          "meet",
          "met",
          "meeting",
          "meets"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "How long may the review process take?",
        "options": [
          "Two working days",
          "Three working days",
          "Five working days",
          "Ten working days"
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "Good afternoon. I am calling to inform you that your application has been received successfully. The review process may take five working days. You will receive an update by email."
      }
    ]
  },
  "14": {
    "levelId": 14,
    "badge": "",
    "secure": true,
    "questions": [
      {
        "prompt": "Choose the correct option.\n\nThe documents _____ on the manager's desk.",
        "options": [
          "is",
          "are",
          "was",
          "be"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "What does urgent mean?",
        "options": [
          "Needing immediate attention",
          "Unimportant",
          "Happening next year",
          "Easy to forget"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "A visitor to a hospital must first register at the reception counter. After registration, the visitor receives a token number and waits for it to appear on the display screen. The visitor can then proceed to the assigned consultation room.\n\nWhat should the visitor do after receiving a token?",
        "options": [
          "Leave the hospital",
          "Wait for the number on the display",
          "Visit the pharmacy immediately",
          "Return the token to the entrance"
        ],
        "category": "Reading"
      },
      {
        "prompt": "Where will the meeting take place?",
        "options": [
          "Conference Room A",
          "Conference Room B",
          "The reception area",
          "The cafeteria"
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "Attention, staff members. The monthly meeting will be held in Conference Room B instead of Conference Room A. The meeting will still begin at 2 p.m."
      },
      {
        "prompt": "What does appropriate mean?",
        "options": [
          "Suitable for a particular situation",
          "Completely unnecessary",
          "Difficult to repair",
          "Very expensive"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Complete the sentence.\n\nThe parcel _____ delivered this morning.",
        "options": [
          "were",
          "was",
          "are",
          "have"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "A student preparing for an interview decided to practise answering common questions. She also researched the organisation and selected formal clothes for the meeting. Her aim was to feel prepared and confident.\n\nWhich activity helped her learn about the organisation?",
        "options": [
          "Selecting clothes",
          "Researching the organisation",
          "Arranging transport",
          "Printing photographs"
        ],
        "category": "Reading"
      },
      {
        "prompt": "What does request mean?",
        "options": [
          "To ask for something",
          "To refuse something",
          "To lose something",
          "To exchange something"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "The forms must submitted today.",
          "The forms must be submitted today.",
          "The forms must submitting today.",
          "The forms must submits today."
        ],
        "category": "Grammar"
      },
      {
        "prompt": "By what time should customers collect a token?",
        "options": [
          "5:15 p.m.",
          "5:30 p.m.",
          "5:45 p.m.",
          "6:15 p.m."
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "Please note that the customer service desk closes at 6 p.m. Customers who need assistance should collect a numbered token before 5:45 p.m."
      }
    ]
  },
  "15": {
    "levelId": 15,
    "badge": "",
    "secure": true,
    "questions": [
      {
        "prompt": "What does independent mean?",
        "options": [
          "Depending completely on another person",
          "Able to manage or act without depending on others",
          "Unable to make decisions",
          "Always following instructions"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "If it rains, we will stay indoors.",
          "If it will rain, we stay indoors.",
          "If it raining, we will stay indoors.",
          "If it rain, we stayed indoors."
        ],
        "category": "Grammar"
      },
      {
        "prompt": "A student wants to improve her reading habits. She decides to read for fifteen minutes every evening. She keeps a notebook to record unfamiliar words and checks their meanings in a dictionary. After several weeks, she notices that she can understand short articles more easily.\n\nWhat does the student use to check unfamiliar words?",
        "options": [
          "A calculator",
          "A dictionary",
          "A timetable",
          "A map"
        ],
        "category": "Reading"
      },
      {
        "prompt": "Where can the learner download the certificate?",
        "options": [
          "From the student account",
          "From the public library",
          "From the examination hall",
          "From the post office"
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "Your course completion certificate is ready. You can download it from your student account. If your name is incorrect, contact the administration office before downloading the certificate."
      },
      {
        "prompt": "What does achieve mean?",
        "options": [
          "To successfully reach a goal",
          "To forget a plan",
          "To avoid an activity",
          "To delay a task"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Complete the sentence.\n\nBy the time we arrived, the shop _____ closed.",
        "options": [
          "has",
          "have",
          "had",
          "having"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "A local organisation invited residents to participate in a neighbourhood clean-up. Volunteers were asked to meet at the community hall at 8 a.m. Gloves and collection bags would be provided. The activity was expected to finish before noon.\n\nWhere should volunteers meet?",
        "options": [
          "At the railway station",
          "At the community hall",
          "At the town hospital",
          "At the shopping centre"
        ],
        "category": "Reading"
      },
      {
        "prompt": "What does responsible mean?",
        "options": [
          "Being trusted to take care of duties",
          "Avoiding every task",
          "Refusing to help others",
          "Forgetting important instructions"
        ],
        "category": "Vocabulary"
      },
      {
        "prompt": "Choose the correct option.\n\nShe has lived here _____ five years.",
        "options": [
          "since",
          "from",
          "for",
          "during"
        ],
        "category": "Grammar"
      },
      {
        "prompt": "When will the first lesson begin?",
        "options": [
          "Tomorrow at 9 a.m.",
          "Next Monday at 9 a.m.",
          "Next Friday at 9 a.m.",
          "Today at 9 a.m."
        ],
        "category": "Listening",
        "kind": "listening",
        "script": "Thank you for attending today's orientation. Before leaving, please collect your course handbook from the registration desk. The first lesson will begin next Monday at 9 a.m."
      }
    ]
  }
};
