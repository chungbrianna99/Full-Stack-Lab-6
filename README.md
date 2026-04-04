# Web Development Lab 6 - Crypto Hustle Pro

Submitted by: **Brianna Chung Z23744895**

This web app: **The online application you are developing monitors cryptocurrency information, presenting a list of a minimum of thirty cryptocurrencies along with their names, pictures, and USD prices that are obtained using the CryptoCompare API. By symbol, users can look for particular coins. A list of cryptocurrency scams from the CryptoScamDB API is also displayed via the app's side navigation bar. The application provides a smooth experience for reading and browsing crypto information by utilizing React's useEffect() hook for API calls, useState() for state management, and conditional rendering to retrieve real-time data and enable user interaction.**

Time spent: **2** hours spent in total

## Required Features
- [X] User can view a list of at least 30 cryptocurrencies, including the image, name, and price of the coin in US dollars
- [X] User can search for a specific coin in the list of cryptocurrencies by symbol
- [X] Create routes for our web app
- [X] Create a DetailView for each coin
- [X] Link to our DetailView for each coin by clicking on it in the list
- [X] Create a "Not Found" page

## Stretch Features (Optional)
- [X] Create chart for coin price over time using Recharts

## Goals
- [X] Create an API key
- [X] Read API documentation to understand how to make requests, either in GitHub docs or using the examples on the organization’s website
- [X] Use the useEffect() hook as a replacement for previous mount/unmount functions
- [X] Fetch API data with async/await syntax
- [X] Use props to send variable data to a component for use in a variety of use cases
- [X] Use conditional rendering, either with if statements or ternary operators, to display information on the page only when necessary and return to a default state if not
- [X] Additionally practice using CSS to format pages

## Video Walkthrough
![Lab 6 Demo](Lab6.gif)

## Notes

**There might have been a number of difficulties when developing the app. Ensuring correct API integration, especially when managing asynchronous calls using fetch or Axios and efficiently handling errors or empty answers, may provide a problem. State management is another difficulty, particularly when handling dynamic updates such as search functionality and making sure the application refreshes the data that is displayed without needless re-rendering. Managing loading statuses, showing fallback user interface elements (such as loading spinners or error warnings), and guaranteeing a seamless user experience when the data is being fetched or fails to load are all challenging tasks for conditional rendering. Furthermore, it might have been difficult to make the user interface (UI) intuitive and responsively style the program, especially when it came to making sure the layout worked effectively across a variety of screen sizes.**


## License

    Copyright [2026] [Brianna Chung]

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.