# EU Motorcycle Repair Shop Directory

A fully functional web-based directory for motorcycle repair shops across the European Union.

## Features

- **Search Functionality**: Search by shop name, city, or service type
- **Advanced Filters**: Filter by country, service type, and brand specialization
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Detailed Shop Information**:
  - Contact details (address, phone, email, website)
  - Services offered
  - Brand specializations
  - Business hours
  - Price range
  - Ratings and reviews
  - Certifications
  - GPS coordinates

## Files

- `motorcycle-directory.html` - The main web application (open this in a browser)
- `shops-data.json` - Template for your shop data structure
- `DIRECTORY-README.md` - This file

## How to Use

### Option 1: Using the Built-in Sample Data

1. Simply open `motorcycle-directory.html` in any web browser
2. The directory comes with 5 sample shops to demonstrate functionality
3. Try the search and filter features

### Option 2: Adding Your Own Data

1. Open `motorcycle-directory.html` in a text editor
2. Find the `shopsData` array (around line 307)
3. Replace the sample data with your own shop information
4. Follow the structure shown in `shops-data.json`

### Data Structure

Each shop should have the following fields:

```javascript
{
  "name": "Shop Name",
  "country": "Country",
  "city": "City",
  "address": "Full Address",
  "phone": "+XX XX XXXXXXXX",
  "email": "email@domain.com",
  "website": "https://website.com",
  "coordinates": { "lat": 00.0000, "lng": 00.0000 },
  "services": ["Service 1", "Service 2", ...],
  "brands": ["Brand 1", "Brand 2", ...],
  "certifications": ["Cert 1", "Cert 2", ...],
  "hours": "Opening hours text",
  "priceRange": "€ to €€€€",
  "rating": 4.5,
  "reviews": 100
}
```

### Common Services

- General Repair
- Engine Overhaul
- Tire Service
- Electrical
- Brake Service
- Oil Change
- Suspension
- Custom Work
- Performance Tuning
- Restoration
- Racing Prep
- Welding
- Chain Service
- Inspection
- Parts Sales
- Custom Paint

### Common Brands

- BMW, Ducati, Honda, Yamaha, Kawasaki, Suzuki
- Triumph, Harley-Davidson, KTM, Aprilia
- MV Agusta, Royal Enfield, and more

## Customization

### Changing Colors

The color scheme uses a purple gradient. To change it, edit the CSS:

- Primary gradient: lines 13-14 (background)
- Accent color: search for `#667eea` and `#764ba2`

### Adding Map Integration

To add interactive maps:

1. Get a Google Maps API key or use OpenStreetMap
2. Add the map library in the `<head>` section
3. Use the `coordinates` data to display shop locations

### Adding More Filters

You can add additional filters by:

1. Adding a new select element in the filters section
2. Creating the filtering logic in the `applyFilters()` function

## Browser Compatibility

Works in all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Future Enhancements

Potential features you could add:

- Map view with markers for all shops
- Sorting options (by rating, distance, etc.)
- Shop detail modal/popup
- Print/export functionality
- User reviews system
- Favorite/bookmark shops
- Advanced search (by coordinates/radius)
- Multi-language support

## Technical Details

- Pure HTML/CSS/JavaScript (no frameworks required)
- No server needed - runs entirely in the browser
- Fully responsive design
- Clean, modern UI
- Fast search and filter performance

## Support

This is a standalone application that requires no installation or server setup. Simply open the HTML file in a browser to use it.
