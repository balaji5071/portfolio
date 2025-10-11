Add your profile image

Place the profile photo file (the one you attached) into the frontend public folder so the app can load it as `/profile.jpg`.

1. Save the image attachment as `profile.jpg` on your machine.
2. Copy it into the project public folder:

```bash
cp /path/to/your/profile.jpg frontend/public/profile.jpg
```

3. Start the dev server:

```bash
cd frontend
npm run dev
```

The Hero component will automatically load `/profile.jpg` as the avatar when `data.profileImage` isn't provided.
