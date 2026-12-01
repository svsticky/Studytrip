# Studytrip

The website for the STICKY study trip to Madrid and València (17–26 April 2027):
timeline, travel, accommodation and day trips, plus a recap of the 2026 trip to Tokyo.

It's a fully static site: plain HTML, CSS and JavaScript, with no build step
and no dependencies.

## Structure

```
index.html          Page layout, sections and recap
css/style.css       Styling (Madrid & València house style)
js/main.js          Departure board, countdown, confetti, programme rendering
js/timeline-path.js Geometry of the winding timeline line (pure functions)
js/sections.js      Which wave dividers show when empty sections are hidden
test/               Tests for timeline-path.js and sections.js: run `node --test`
data/trip.json      Trip dates, stops and programme content
assets/             Logos and images
assets/brand/       Studytrip 2027 logos and city illustrations
assets/recap/       Photos of the 2026 trip
Dockerfile          nginx container for deployment
nginx.conf          nginx config (port 3000, no caching for trip.json)
```

## Running locally

The page loads `data/trip.json` with `fetch`, so opening `index.html`
directly from disk won't work. Serve the folder instead:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Editing content

Everything below lives in `data/trip.json` and appears on the site without
changing any HTML. Use `null` for anything that isn't known yet: the site then
shows "TBA" or "To be announced" instead. Sections without any real content
yet stay hidden (with their menu link): **Where we stay** until a stay has a
`name`, **Day trips** until a trip has a `title`, and **Partners** until there
is a partner.

- **Timeline** (`timeline`): add one object per event. They are sorted by date
  automatically, and the first upcoming event is marked "Next up". `type` is
  `borrel`, `lunch`, `inhouse` or `trip`; any other text is shown as written.

  ```json
  {
    "date": "2027-02-11",
    "type": "lunch",
    "title": "Company name",
    "time": "12:00–13:00",
    "description": null
  }
  ```

  Each event gets a round medallion. Add `"image"` with a photo path to show a
  photo (shown in black and white); add `"imageStyle": "illustration"` as well
  for line art such as `assets/brand/madrid.png`, which is shown smaller on the
  maroon circle. Without an image, the medallion shows an icon for the `type`.

- **Travel** (`journey`): the flights and the train between Madrid and València.
  Fill in `date`, `departure`, `arrival` and `number` per leg.
- **Accommodation** (`stays`): fill in `name`, `address`, `dates`, `description`
  and `url`. An address automatically adds a Google Maps link. Add photos like
  this, and put the files in `assets/stay/`:

  ```json
  "photos": [{ "src": "assets/stay/room.jpg", "alt": "A room at the hostel" }]
  ```

- **Day trips** (`dayTrips`): fill in `title`, `description`, `date` and `photo`
  (a path such as `assets/daytrips/toledo.jpg`) for each of the three options.
- **Partners** (`partners`): add one object per partner and put logos in
  `assets/partners/`. `logo` and `url` are optional; without a logo the name is
  shown instead.

  ```json
  { "name": "Company", "logo": "assets/partners/company.svg", "url": "https://example.com" }
  ```

- **Good to know** (`goodToKnow`): this section stays hidden until you add
  items, such as `{ "title": "Passport", "text": "Check that it's still valid." }`.
- **Recap photos**: the `polaroids` block in `index.html`. Put new photos in
  `assets/recap/`.

> **Strip photo metadata before adding photos.** Photos straight from a
> phone usually contain GPS coordinates. For example, with Pillow:
>
> ```bash
> python3 -c "from PIL import Image, ImageOps; import sys; ImageOps.exif_transpose(Image.open(sys.argv[1])).convert('RGB').save(sys.argv[2], quality=85)" in.jpeg assets/recap/out.jpg
> ```

## Deployment

### Deploy pre-build image
The `Dockerfile` located at the root of this repository will be build upon push to the main branch.

the build will result in 3 tags:
```
- :latest
- :year-month-day
- :year-month-day-hash
```

The image can be run with the following basic compose file:
```docker-compose
services:
  studytrip:
      container_name:studytrip
      image: ghcr.io/svsticky/studytrip:latest
      ports:
        - 3000:3000 #The container exposes on 3000
```

### Build on-premise

After cloning the the repository. The container can be build by running

```bash
docker build -t studytrip .
```

To run the container you can use:
```bash
docker run -p 3000:3000 studytrip
```

Since the site is just static files, it can also be hosted anywhere that 
serves static files, such as GitHub Pages or any web server.
