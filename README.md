# Saad's Project - React Bio Page

Saad's personal React project that displays personal information including name, biography, skills, and profile image.

## Task Requirements Completed

✅ **Component Creation:** Created a React component named `BioPage`
✅ **Content Display:** 
- Name as a heading
- 2-sentence biography as a paragraph
- List of 3 skills as bullet points
✅ **Image Usage:** Import and use local image file named `profile.jpg` from the `src` folder
✅ **Styling:** Applied basic CSS styling with:
- Centered content on the page
- Readable text (font size, color, spacing)

## Technologies Used
- React
- JSX
- CSS

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Add your profile image:
   - Place your actual `profile.jpg` image file in the `src` folder
   - Replace the placeholder file

3. Customize the content:
   - Edit `src/BioPage.js` to change the name, biography, and skills
   - Modify `src/BioPage.css` to adjust styling

4. Run the development server:
```bash
npm start
```

5. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
saad-project/
├── src/
│   ├── BioPage.js          # Main bio page component
│   ├── BioPage.css         # Styles for bio page
│   ├── App.js             # Main app component
│   ├── App.css            # App-level styles
│   ├── index.js           # Entry point
│   ├── index.css          # Global styles
│   └── profile.jpg        # Profile image (add your own)
├── public/                 # Public assets
├── build/                  # Production build files
└── package.json            # Project configuration
```

## Customization

- **Name:** Change the name in the `BioPage.js` file
- **Biography:** Update the biography text in the `BioPage.js` file
- **Skills:** Modify the skills list in the `BioPage.js` file
- **Styling:** Adjust colors, fonts, and layout in the CSS files
- **Image:** Replace `profile.jpg` with your own profile picture 