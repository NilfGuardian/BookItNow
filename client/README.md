# BookItNow Frontend

React + Tailwind CSS single-page application for the BookItNow yoga studio booking platform.

## Features

- User authentication (register/login)
- Browse yoga and wellness services
- Interactive calendar with date selection
- Real-time time slot availability
- Complete booking flow with confirmation
- User dashboard to manage bookings
- Admin panel for service and booking management
- Fully responsive design (mobile-first)

## Tech Stack

- **Framework:** React 18
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **HTTP Client:** Axios
- **Routing:** React Router v6
- **Date Handling:** date-fns
- **Icons:** React Icons
- **State Management:** Context API

## Setup

### Installation

```bash
cd client
npm install
```

### Environment Variables

Create a `.env` file in the client directory:

```
VITE_API_URL=http://localhost:5000/api
VITE_ANALYTICS_PROVIDER=none
VITE_PLAUSIBLE_DOMAIN=
VITE_GA_MEASUREMENT_ID=
```

### Running the App

**Development mode:**
```bash
npm run dev
```

The app will open at `http://localhost:5173`

**Build for production:**
```bash
npm run build
```

**Preview production build:**
```bash
npm run preview
```

## Analytics

Route-level page view tracking is available through `/src/services/analytics.js`.

- `VITE_ANALYTICS_PROVIDER=none` disables tracking (default)
- `VITE_ANALYTICS_PROVIDER=plausible` sends page views to `window.plausible`
- `VITE_ANALYTICS_PROVIDER=ga4` sends page views to `window.gtag`

Set these variables for production analytics providers:

- `VITE_PLAUSIBLE_DOMAIN` for Plausible
- `VITE_GA_MEASUREMENT_ID` for GA4

## User Flows

### For Customers

1. **Browse Services**
   - Visit home page
   - View available yoga/wellness classes
   - Filter by category (Yoga, Meditation, Stretching, Wellness)

2. **Book a Class**
   - Click "Book Now" on any service
   - Select date from interactive calendar
   - Choose preferred time slot
   - Fill in booking form (name, email, phone, special requests)
   - Confirm booking

3. **Manage Bookings**
   - View upcoming classes on dashboard
   - Cancel upcoming bookings
   - View booking history

### For Admins

1. **Service Management**
   - Add new services
   - Edit existing services
   - Deactivate services

2. **Booking Management**
   - View all bookings
   - Filter by status or date
   - Cancel any booking manually
   - View booking statistics

## Components

### Layout Components
- **Header** - Navigation with logo, menu, user links
- **Footer** - Site footer with copyright

### Common Components
- **Button** - Reusable button with variants (primary, secondary, danger)
- **Input** - Text input with labels and error handling
- **Card** - Container component for content
- **Modal** - Dialog for confirmations
- **Spinner** - Loading indicator
- **Alert** - Success/error message display

### Booking Components
- **Calendar** - Interactive date picker (7-day week view)
- **TimeSlotPicker** - Clickable time slot buttons
- **BookingForm** - Form capturing customer details

### Page Components

#### Authentication
- **Login** - User login page
- **Register** - User registration page

#### Public Pages
- **Home** - Landing page with features
- **ServicesList** - Browse available services
- **BookService** - Complete booking flow with calendar
- **Confirmation** - Booking confirmation page

#### User Pages
- **Dashboard** - View and manage personal bookings

#### Admin Pages
- **AdminDashboard** - Admin control panel
  - Booking Viewer - Manage all bookings
  - Service Manager - CRUD for services

## State Management

Uses React Context API for:
- **AuthContext** - User authentication state, login/logout functions
- Local state (useState) for page-level data and UI state

## API Integration

All API calls go through `/src/services/api.js`:

```javascript
// Example API calls
authAPI.login(email, password)
serviceAPI.getAllServices(params)
bookingAPI.createBooking(bookingData)
bookingAPI.getUserBookings()
adminAPI.getAllBookings(filters)
```

## Styling

Uses Tailwind CSS utility classes:
- **Colors:** Blue (primary), Green (success), Red (danger), Gray (neutral)
- **Spacing:** Consistent padding/margin using Tailwind scale
- **Border Radius:** Rounded corners for modern look (rounded-lg, rounded-xl)
- **Shadows:** Subtle shadows for depth (shadow-md)
- **Responsive:** Mobile-first approach with md:, lg: breakpoints

## Responsive Design

- **Mobile (< 768px):** Single column, hamburger menu
- **Tablet (768px - 1024px):** Two columns
- **Desktop (> 1024px):** Full layout with sidebars

## Directory Structure

```
client/
├── src/
│   ├── components/
│   │   ├── common/       # Reusable UI components
│   │   ├── layouts/      # Header, Footer
│   │   └── booking/      # Calendar, TimeSlots, Form
│   ├── pages/
│   │   ├── Auth/         # Login, Register
│   │   ├── Public/       # Home, Services, Confirmation
│   │   ├── User/         # Dashboard
│   │   └── Admin/        # Admin panel
│   ├── services/         # API layer
│   ├── context/          # AuthContext
│   ├── styles/           # Tailwind CSS
│   ├── App.jsx           # Router setup
│   └── index.jsx         # Entry point
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## Key Features

### Authentication
- Secure JWT-based authentication
- Token stored in localStorage
- Protected routes that redirect to login if not authenticated
- Auto-logout on token expiration

### Booking Workflow
1. User selects service
2. Calendar shows available dates (no Sundays)
3. Time slots load dynamically based on service duration
4. Form validates user input
5. Atomic booking update prevents double-booking
6. Confirmation page with booking details

### Admin Features
- Real-time statistics dashboard
- Service catalog management (add/edit/delete)
- Comprehensive booking viewer with filters
- Ability to cancel/manage any booking

## Deployment

Build and deploy to:
- **Vercel** - `vercel deploy`
- **Netlify** - `netlify deploy --prod --dir=dist`
- **GitHub Pages** - Configure repository settings

Make sure to update environment variables on the hosting platform.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Tips

- Code splitting via React Router for faster initial loads
- Image optimization (use WebP or optimized JPG)
- Lazy loading for non-critical components
- API response caching where applicable

## Testing

Use browser DevTools:
1. Open DevTools (F12)
2. Check Console for errors
3. Check Network tab for API requests
4. Check Application tab for localStorage/tokens

## License

ISC
