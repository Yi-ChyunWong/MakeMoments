# MakeMoments

MakeMoments is a mobile application designed to help users turn their free time into meaningful experiences. By integrating with calendar, the app identifies open time slots in your schedule and suggests nearby events or activities using services like Duke API, Eventbrite, TicketMaster, and other local event APIs. Users can easily browse, filter, and save events with an intuitive card or map view, then add chosen activities back to their calendar with a single tap. MakeMoments aims to reduce the stress of planning and transform spontaneous free moments into lasting memories.

View Figma file [here](docs/MakeMoments.fig).

## Get Started
1. Get an API key from TicketMaster: https://developer.ticketmaster.com/explore/
2. Copy contents of `.env.example` to a new file `.env.local`, and paste your API key in the first line `EXPO_PUBLIC_TICKETMASTER_API_KEY=`
3. Get an API key from https://www.geoapify.com/get-started-with-maps-api/ and paste your API key in the first line `EXPO_PUBLIC_GEOAPIFY_API_KEY=`
4. Install React Native dependencies:  `npm install`
5. (For Android Simulator Only): To test the calendar feature without signing in google calendar in the simulator, go to https://f-droid.org/packages/ws.xsoh.etar/ to download the latest apk to your computer, and then open up both android simulator  and terminal, do `adb install etar.apk` to install it.
6. Start the React Native app: `npm start` and follow the instruction to open the app (press "i" for iOS, press "a" for Android)