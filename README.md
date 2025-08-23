# Urban Pixels - Photo Portfolio

A modern, responsive photography portfolio built with Next.js, TypeScript, and Tailwind CSS. Features a beautiful masonry grid layout, smooth animations, and comprehensive photo management.

## ✨ Features

- **Minimalistic Design** - Clean, modern interface with smooth transitions
- **Masonry Grid Layout** - Dynamic photo arrangement that adapts to content
- **Photo Modal** - Detailed view with EXIF data, location, and tags
- **Category Filtering** - Street, City, Nature, and Portrait categories
- **EXIF Data Display** - Camera settings, location, date, and technical details
- **Performance Optimized** - Next.js Image optimization and lazy loading
- **Mobile Responsive** - Works perfectly on all devices
- **Smooth Animations** - Framer Motion transitions and micro-interactions
- **SEO Optimized** - Meta tags and structured data
- **Admin Panel** - Photo management and upload interface

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone git@github.com:mijust/photo-portfolio.git
cd photo-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
photo-portfolio/
├── public/
│   ├── photos/           # Photo storage
│   │   ├── street/       # Street photography
│   │   ├── nature/       # Nature & landscape
│   │   └── city/         # City & architecture
│   └── favicon.ico
├── src/
│   ├── app/              # Next.js 13+ app directory
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Home page
│   │   ├── admin/        # Admin interface
│   │   └── globals.css   # Global styles
│   ├── components/       # React components
│   │   ├── PhotoGrid.tsx # Photo grid with masonry layout
│   │   ├── PhotoModal.tsx # Photo detail modal
│   │   ├── Navigation.tsx # Navigation with filtering
│   │   ├── AdminPanel.tsx # Admin dashboard
│   │   └── PhotoUpload.tsx # Photo upload form
│   ├── data/             # Static data
│   │   └── photos.ts     # Photo metadata
│   ├── types/            # TypeScript types
│   │   └── photo.ts      # Photo interfaces
│   └── utils/            # Utility functions
├── next.config.js        # Next.js configuration
├── tailwind.config.js    # Tailwind CSS configuration
└── package.json          # Dependencies and scripts
```

## 🎨 Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Image Optimization**: Next.js Image component

## 📸 Photo Management

### Adding Photos

1. Navigate to `/admin` to access the admin panel
2. Use the photo upload form to add new photos
3. Fill in metadata: title, description, category, location, date, tags
4. Photos are automatically organized by category

### Photo Metadata

Each photo includes:
- Title and description
- Category (street, city, nature, portrait)
- Location information
- Date taken
- EXIF data (camera, lens, settings)
- Tags for easy discovery
- Featured status

## 🎯 Customization

### Styling
- Modify `tailwind.config.js` for theme customization
- Update `src/app/globals.css` for custom CSS
- Adjust component styles in individual component files

### Categories
- Add new categories in `src/data/photos.ts`
- Update the Navigation component to include new categories
- Modify the PhotoUpload component for new category options

### Layout
- Adjust grid columns in `PhotoGrid.tsx`
- Modify masonry layout in `globals.css`
- Customize modal layout in `PhotoModal.tsx`

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on push

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 📱 Responsive Design

The portfolio is fully responsive with:
- Mobile-first approach
- Adaptive grid layouts
- Touch-friendly interactions
- Optimized images for all screen sizes

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Quality

- TypeScript for type safety
- ESLint for code linting
- Prettier for code formatting
- Component-based architecture

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Framer Motion for smooth animations
- Lucide for beautiful icons

## 📞 Support

If you have any questions or need help:
- Open an issue on GitHub
- Check the documentation
- Review the code examples

---

Built with ❤️ using modern web technologies
