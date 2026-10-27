# Eloquence Fox And Owl

Create a brand-new, polished English-learning web application called ELOQUENCE.

IMPORTANT: This is the foundation of a complete, functional web application, not just a landing page or a static visual mockup. Build a real, interactive website with reusable components and a clear structure that we can expand in subsequent steps.

PURPOSE

ELOQUENCE helps learners improve their English fluency, grammar, vocabulary, idioms, comprehension, and everyday communication through 15 interactive learning levels.

DESIGN AND BRAND IDENTITY

Create a beautiful, modern, premium-looking educational website.

Colour palette:

Warm white and soft cream as the main background.

Sage green as the primary accent.

Muted coral and lavender as complementary colours.

Dark, readable text with excellent contrast.

The design should be creative, colourful, elegant, friendly, and mature—not childish, cluttered, or overly corporate.

Use refined typography, generous but balanced spacing, tasteful rounded corners, subtle shadows, delicate gradients, small illustrations, and smooth animations.

Keep the layout responsive for laptops, tablets, and phones.

Do not use a generic template that looks like every other AI-generated website. Create a distinctive visual identity for ELOQUENCE.

BRANDING AND ANIMAL COMPANIONS

Use the name ELOQUENCE consistently throughout the website.

Introduce a friendly mascot and a collection of selectable animal companions:

Fox

Owl

Panda

Cat

Rabbit

Penguin

Lion

Butterfly

Display them as attractive illustrated characters, not plain emoji-only placeholders. Let the learner select a companion during onboarding and display the selected companion on the dashboard.

Keep the illustrations tasteful and visually consistent with the design.

WELCOME PAGE

Create a beautiful welcome page containing:

ELOQUENCE branding.

The headline “Your journey to confident English starts here.”

A short description explaining that learners improve through interactive challenges in grammar, vocabulary, idioms, and everyday English.

An attractive illustration featuring the mascot and animal companions.

A prominent “Start Learning” button.

A short explanation of the 15-level learning journey.

The message: “Complete all 15 levels of ELOQUENCE to unlock your personalised e-certificate of completion.”

Do not add fake testimonials, invented user statistics, or unsupported claims.

Do not create a section titled “What our students say.”

ONBOARDING

When the learner clicks “Start Learning” for the first time, display an attractive onboarding experience.

Include:

Learner name field.

Optional email field.

Animal companion selection.

Warm Light and Night Shade theme options.

A “Begin My Journey” button.

Validate required fields appropriately. Email must remain optional.

Save the learner profile and preferences locally so the learner does not have to repeat onboarding after refreshing the website.

Returning learners should see their dashboard.

Provide an option to edit the profile and change the selected companion later.

DASHBOARD FOUNDATION

Create the dashboard layout with:

A personalised greeting.

The selected animal companion.

Overall learning progress.

Total XP.

Earned badges.

A Continue Learning button.

A section for the 15 learning levels.

Certificate progress.

Profile and settings access.

A theme switcher.

Use meaningful sample data only for clearly identified previews. Actual learner statistics must eventually reflect real interactions and saved progress.

THEME SYSTEM

Implement a shared theme system with two themes:

Warm Light — default.

Night Shade — accessible dark mode.

Use reusable CSS variables or an equivalent approach.

Both themes must maintain readable text, clear buttons, appropriate card backgrounds, visible form fields, and accessible contrast.

The theme must apply consistently to the entire application, including future quiz screens, result pages, dialogs, and certificate previews.

Persist the theme preference locally.

TECHNICAL REQUIREMENTS

Build a functional React-based web application using Lovable's supported stack.

Use reusable components and maintainable project structure.

Implement proper navigation and interactive buttons.

Use local persistence for the learner profile and preferences.

Avoid unnecessary backend integrations at this stage.

Do not request paid APIs or paid external services.

Do not leave buttons that look functional but do nothing.

Do not build the entire learning system yet; this first step establishes the design, onboarding, navigation, and dashboard foundation.

Keep the implementation easy to extend with quizzes, XP, badges, locked levels, retries, and certificate generation in later steps.

Begin implementing this foundation now. At the end, briefly explain what you implemented and identify any functionality that still needs to be built.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/649b81a3-5576-5a84-9c12-114a4c626f48).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
