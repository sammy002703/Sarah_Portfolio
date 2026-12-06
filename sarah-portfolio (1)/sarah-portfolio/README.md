# Sarah's Portfolio Website: Beginner Guide

## What is in this folder
- index.html: the page design. You do not need to open this.
- content.js: ALL your text and settings. This is the file you edit.
- assets/: your pictures and files
  - photos/ headshot and background photos
  - services/ one image per service
  - projects/ portfolio screenshots
  - certificates/ certificate images
  - logos/ official tool logos (SVG or PNG)
  - resume.pdf  (you add this; the exact name matters)
- vercel.json: hosting settings. Leave it alone.

## Three words to know
- EDIT: change files on your computer.
- SAVE: keep the changes (Ctrl+S in Notepad).
- PUBLISH: upload the folder again so the live link shows the changes. Saving alone does NOT update the live site.

## How to edit (use Notepad, or VS Code if you have it)
1. Right-click content.js, Open with Notepad.
2. Change only the words between "quotes". Keep the quotes, commas and brackets.
3. Save with Ctrl+S.

Examples:
- Change a heading: find heading: "About me" and type a new title.
- Hide a section: find the show: { ... } line and change true to false (for example certifications:false).
- Show testimonials later: add a real one inside testimonials items, like { quote:"...", name:"...", company:"" }, then set testimonials:true. Only add real feedback you have permission to use.
- Add a project: copy one whole { title: ... } block in portfolio items, paste it after a comma, and edit it. Delete a block to remove it. Move blocks to reorder. Services work the same way.
- Colors and fonts: edit the theme lines at the top. Fonts can be any Google Fonts name.
- Email and WhatsApp: fill in email: "you@example.com" and whatsapp: "639171234567" (digits only, with country code, no + or spaces). Buttons stay greyed out until filled.

## How to replace pictures
1. Copy the image into the matching assets folder (for example assets/photos/headshot.jpg).
2. In content.js, type its path, for example portrait: "assets/photos/headshot.jpg".
3. File names are case-sensitive: Headshot.jpg and headshot.jpg are different. Avoid spaces.
4. If the name is wrong, the page shows "Image not found" with the path so you can fix it.
5. Tip: resize photos to about 1600 px wide as JPG to keep the site fast.

Which setting uses which folder:
- Headshot: hero portrait. About photos: photo1 and photo2. Backgrounds: background settings.
- Services: image in each service. Projects: images list in each project.
- Certificates: image and date in each certification. Logos: logo: "word.svg" for a file in assets/logos/.

## Resume
Name your PDF exactly resume.pdf and put it in the assets folder. The Download button turns on by itself. Until then it is greyed out, so there is no broken link.

## Preview before publishing
Best: use a local server so it behaves like the real site.
1. Install Python from python.org (one time), or skip to the easy way below.
2. Open the folder, type cmd in the address bar, press Enter, then run: python -m http.server 8000
3. Open http://localhost:8000 in your browser. Press Ctrl+C to stop.
Easy way: double-click index.html. It mostly works, but the resume button stays grey when opened this way.

## Publish free on Vercel (needs your approval first)
1. Make a free Hobby account at vercel.com.
2. Add New, then Project. If upload is not offered, use GitHub (ask Claude to walk you through).
3. Upload this whole folder. No build settings are needed. Click Deploy.
4. You get a free link like yourname.vercel.app.
5. Open the link on your phone and computer and click every button.

## Update the live site later
Edit, save, then upload the folder again (or push to GitHub if you set that up, which then updates automatically). Wait a minute and refresh.

## If something looks wrong
Most problems are a missing quote or comma in content.js. Undo your last change and try again. Keep a backup copy of the folder before big edits.
