# placeholder

## ideas

Example D: a fitness app with fitness tips and a step counter using Accelerometer API with Notification API
to give positive feedback.

Add a leaderboard with a tracking (find specific peoples scores) system to find your friends and compete with them or with the world

Measurables: Step counter, distance, time (spent exercising)

SQL values
ID, Username, Email, Steps (Total, Month, Week, Today), Distance, Time (Total, Month, Week, Day), Avatar

| ID  |  Username  |        Email         | Steps (Total) | Steps (Month) | Steps (Week) | Steps (Day) | Distance (Meters) | Time (Total) (Minutes) |  Avatar   |
| :-- | :--------: | :------------------: | :-----------: | :-----------: | :----------: | :---------: | :---------------: | :--------------------: | :-------: |
| 1   | godzilla42 | godzilla42@gmail.com |      10       |       4       |      1       |      0      |         3         |           10           | image.png |
| 2   | godzilla43 | godzilla43@gmail.com |      10       |       4       |      3       |      2      |         4         |           20           |  tim.png  |

![Database Structure](/public/images/databas.png)

## Lighthouse reports

### Expected outcome:

#### Home page:

- High performance
- Good accessibility
- Good best practices
- not great SEO

#### Leaderboard page:

- High performance
- Good accessibility
- Good best practices
- not great SEO

#### MyStats page

- High performance
- Mediocre accessibility
- Good best practices
- not great SEO

### Actual outcome:

#### Home page:

![Home](</public/images/Lighthouse - Home.png>)

- No Alt text on images
- Meta description missing

#### Leaderboard page:

![Leaderboard](</public/images/Lighthouse - Leaderboard.png>)

- No Alt text on images
- Meta description missing

#### MyStats page:

![Mystats](</public/images/Lighthouse - Mystats.png>)

- No Alt text on images

## Dir Structure

![dir structure](/public/images/nuhuh.png)

## SQL queries

| Query                                                                                                                                    | Explanation                                                                                                    | What it was used for |
| ---------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------- |
| SELECT \* FROM Personal_data INNER JOIN Fitness_data ON Personal_data.ID=Fitness_data.ID ORDER BY Fitness_Data.Time_total DESC LIMIT 10  | Combines the tables Personal_data and Fitness_data into 1 table, orders it by Time_total and shows the top 10  |
| SELECT \* FROM Personal_data INNER JOIN Fitness_data ON Personal_data.ID=Fitness_data.ID ORDER BY Fitness_Data.Steps_total DESC LIMIT 10 | Combines the tables Personal_data and Fitness_data into 1 table, orders it by Steps_total and shows the top 10 |

## Storyboard

- 3 to 4 pages

### 1. Home page

- leaderboard (button to take you to the leaderboard page for more customisation)
- friend activity (button to take you to friends page for more customisation and further stats)
- todays stats (button to take you to Your page for more customisation and further stats)

![Home Page example](</public/images/Homepage().png>)

### 2. Log in page

- self explanatory

![Login Page example](</public/images/Loginpage().png>)

### 3. Friends page

- friends leaderboard
- friends list
- search function to find friends

![Friends Page example](</public/images/Friendspage().png>)

### 4. Leaderboard

- All time leaderboard
- search function

![Leaderboard Page example](</public/images/Leaderboardpage().png>)

### 5. Your page

- Shows your stats
- ability to disable what stats are shown to other people and to who (private, friends only, public)

![Your Page example](</public/images/Statspage().png>)

## Journal

### 9/11/2026

- Failed to get Node.js to work

### 11/11/2026

- Got Node.js to work (can open website)
- Planned out website UX

### 12/11/2026

- Found Colour Palette
- Planned story board

### 13/11/2026

- built storyboard

### 16/11/2026

- Recoloured storyboard
- Started to mess with css and added the html files for each page

### 18/11/2026

- looked into components to steal/borrow from bootstrap
- got tortured by bootstrap
- built naviagation

### 20/11/2026

- Created mock data and a database

### 23/11/2026

- Created SQL quries for the mock data (forgot how to connect to front end will do that later)
- Built the leaderboard page

### 25/11/2026

- Worked on connecting front end and back end
- Failed to connect front end to back end

### 26/11/2026

- Connected front end to backend :D
- Need to format the data

### 3/12/2026

- Original Laptop I was coding on broke.
- Attempted to fix it
-

### 8/12/2026

- Attempted to get Vscode and Github installed on school laptop
- On the one successful attempt I was unable to clone the repository

### 9/12/2026

- Managed to download website files through a zip file and was able to extract and open that in vscode
- This enabled me to continue coding but there is still an issue
- As of this period I am unable to run the website because I have not downloaded the required extensions for vscode.

### 11/12/2026

- Rebuilt frontend to backend support
- added the other JSON files
- Finished Leaderboard page
- got 2/3 cards working on Home page
- developed a greater hate for javascript

### 14/12/2026

- Cut 2 pages to finish in time
- Completed documentation (Lighthouse report, Dir Structure, Database diagram)
- AHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
- Attempted to integrate the code Kai donated
- Was not able to complete the final page
- Current state:
  - Home page complete: can search for other people and look at the top people
  - Leaderboard page complete: Can see the top 10 for all 3 categories
  - Mystats page incomplete: Sign in/Sign up not working, ability to update your stats not working
  - Friends page: intergrated into Home page
  - Login page: integrated into Mystats page
