# AI Usage – Orbitra

## AI tools used

I used OpenAI Codex and ChatGPT while developing Orbitra for the IN3210 Cross-Platform Mobile Development assignment.

## How I used AI

I used ChatGPT to understand the assignment requirements, break the work into smaller development steps, and explore UI ideas. I used Codex to generate and update application code feature by feature instead of requesting the entire application at once.

Codex assisted with the Expo project structure, reusable components, authentication, navigation, Redux Toolkit, API integration, favourites, Smart Search, theme switching, animations, and tests. I also used AI to review the repository and improve its documentation and configuration.

## Changes I made to AI-assisted output

### Improving the Smart Search functionality

While testing the application using Expo Go, I noticed that the search results, news-source filters and empty state were not working as expected. I identified these issues during manual testing and used Codex to investigate and correct the implementation. I requested changes to the search behaviour while preserving the existing debounce mechanism, API integration and UI design. This was important because Smart Search is my assigned application twist.

### Application images and appearance

The initial AI-assisted implementation provided a starting point for the UI. I selected the final space images and asked Codex to integrate them into the screen backgrounds and artwork. I also adjusted generated code to fit the final Orbitra design and give the app a consistent space and science identity.

### Application branding

The project was initially planned under the name Orbit. I chose Orbitra as the final application name and updated the branding direction during development. The login and registration screens use the Orbitra name.

### Removing unnecessary development files

During a repository review, I found `.expo-start.log` and `.expo-start.err.log` tracked in Git. These temporary development logs are not required in the submitted source code. I removed them from Git tracking with:

```sh
git rm --cached .expo-start.log .expo-start.err.log
```

This removes the files from the Git index while leaving local copies available if they still exist in the working directory.

## What I decided or changed myself

I selected the application name and visual direction, chose the supplied images, organized the work into individual development steps, and reviewed changes to the generated code. I also managed the Git repository and removed unnecessary tracked development files. I used AI assistance to understand the implementation and review the project against the assignment requirements.

## What I learned

This project helped me understand the difference between API state and local application state, how typed navigation passes an article ID to a details screen, and why authentication tokens should be stored separately from ordinary preferences. I also learned how debouncing can reduce unnecessary API requests while a user is typing.

AI was a significant part of my development workflow. I am responsible for reviewing the final implementation, checking its behaviour, and being able to explain the submitted code.

### Final testing and improvements

During the final stage of development, I used Codex to review the complete application and identify issues that were not covered by the initial implementation.

One important issue was that temporary network failures during session restoration could cause the saved authentication token to be deleted. The implementation was updated to distinguish invalid tokens from temporary connection problems and provide a retry option.

Other improvements included correcting the search behaviour, handling missing article information, improving registration navigation and resolving an Expo dependency issue.

I also used AI assistance to extend the automated tests. The final automated verification reported 39 passing tests across 13 test suites, successful TypeScript and ESLint checks, and 20 passing Expo Doctor checks.

This process helped me understand the importance of reviewing generated code, handling unexpected situations and testing application behaviour rather than only focusing on the user interface.