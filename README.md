# Wedding Vendor Contract Builder

A professional contract tool for wedding vendors that generates legally appropriate contract language with AI assistance and allows for digital signatures.

## Features

### ✅ Core Requirements Implemented

- **Authentication**: Simple login system with predefined test accounts
- **Contract Management**: Create, edit, view, and delete contracts
- **AI-Powered Content**: Smart contract generation based on vendor type
- **Digital Signatures**: Draw or type signatures with final contract marking
- **Data Persistence**: In-memory storage with seed data for demo purposes

### 🎯 Key Functionality

1. **Vendor-Specific Templates**: Different contract templates for photographers, caterers, and florists
2. **Rich Text Editor**: TipTap-powered editor with formatting tools
3. **AI Assistance**: Context-aware contract generation and improvement suggestions
4. **Digital Signature Options**: 
   - Draw signatures with mouse/touch
   - Type signatures in signature font
5. **Contract Status Tracking**: Draft vs. Signed status with appropriate restrictions

## Setup Instructions

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone or extract the project**
   ```bash
   cd wedyassementweddingcontractbuilder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Test Credentials

The application includes three pre-configured vendor accounts:

| Email | Password | Vendor Type |
|-------|----------|-------------|
| `photographer@test.com` | `password123` | Photographer |
| `caterer@test.com` | `password123` | Caterer |
| `florist@test.com` | `password123` | Florist |

## Technology Stack

- **Framework**: Next.js 15 with TypeScript
- **Styling**: Tailwind CSS 4
- **Rich Text Editor**: TipTap (React)
- **Digital Signatures**: React Signature Canvas
- **State Management**: React hooks
- **Data Storage**: In-memory with TypeScript interfaces

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   ├── contracts/     # Contract CRUD operations
│   │   └── ai-assist/     # AI content generation
│   ├── contracts/         # Contract management pages
│   ├── dashboard/         # Main dashboard
│   └── login/            # Authentication page
├── components/            # Reusable React components
│   ├── RichTextEditor.tsx # TipTap editor wrapper
│   └── Signature.tsx     # Digital signature component
├── lib/                  # Utility libraries
│   ├── datastore.ts     # In-memory data management
│   └── contractTemplates.ts # AI content templates
└── types/               # TypeScript type definitions
    └── index.ts         # Core interfaces
```

## My Development Approach

### Architecture Decisions

1. **Full-Stack Next.js**: Chose Next.js for its excellent developer experience and built-in API routes
2. **In-Memory Storage**: Used simple in-memory storage for demo purposes rather than setting up a database
3. **Component-Based UI**: Created reusable components for the editor and signature functionality
4. **Mock AI**: Implemented template-based AI assistance rather than integrating with external APIs

### Key Implementation Choices

- **TipTap Editor**: Selected for its extensibility and React integration
- **Session-Based Auth**: Simple cookie-based sessions for demo purposes
- **Template System**: Pre-built contract templates for different vendor types
- **Progressive Enhancement**: Built mobile-responsive design with Tailwind CSS

### Trade-offs Made

1. **Security vs. Simplicity**: Used basic authentication for demo purposes
2. **Persistence vs. Setup**: In-memory storage to avoid database setup complexity
3. **AI Integration vs. Time**: Mock AI responses instead of OpenAI API integration
4. **Features vs. Polish**: Focused on core functionality over advanced features

## Key Assumptions

1. **Demo Environment**: This is a prototype/demo, not production-ready
2. **Vendor Types**: Limited to three types (photographer, caterer, florist)
3. **Single User Sessions**: No concurrent user management needed
4. **Browser Compatibility**: Modern browsers with Canvas API support
5. **Network Stability**: Basic error handling for demo purposes

## What I'd Add With More Time

### Immediate Improvements (Next 2-4 hours)
- **Database Integration**: PostgreSQL or SQLite for real persistence
- **Real Authentication**: JWT tokens with proper session management
- **File Exports**: PDF generation for signed contracts
- **Email Integration**: Send contracts to clients
- **Contract Templates**: More customizable template system

### Medium-term Features (1-2 days)
- **OpenAI Integration**: Real AI-powered contract generation
- **Multi-tenant Support**: Separate vendor organizations
- **Advanced Editor**: More formatting options, templates, variables
- **Audit Trail**: Track all contract changes and signatures
- **Mobile App**: React Native companion app

### Long-term Vision (1-2 weeks)
- **Client Portal**: Allow clients to review and sign contracts
- **Payment Integration**: Stripe/PayPal for contract payments
- **Document Management**: File uploads, attachments, galleries
- **Analytics Dashboard**: Contract performance metrics
- **Integration APIs**: Connect with existing wedding planning tools

## Testing the Application

### Basic Workflow Test
1. Login with any test account
2. Create a new contract with basic details
3. Use "AI Assist" to generate content
4. Save the contract as draft
5. Edit the contract to make changes
6. Sign the contract digitally
7. Verify the contract is marked as final

### Features to Test
- ✅ Login/logout functionality
- ✅ Contract CRUD operations
- ✅ Rich text editing
- ✅ AI content generation
- ✅ Digital signature (both draw and type)
- ✅ Contract status management
- ✅ Responsive design

## Performance Considerations

- **Lazy Loading**: Components load only when needed
- **Optimistic Updates**: UI updates immediately for better UX
- **Image Optimization**: Signature images stored as base64 (production would use cloud storage)
- **Minimal Bundle**: Only necessary dependencies included

## Security Notes

⚠️ **For Demo Purposes Only** ⚠️

This implementation uses simplified security for demonstration:
- Plain text passwords (production would use bcrypt)
- Basic session tokens (production would use JWT)
- No CSRF protection (production would implement)
- No rate limiting (production would add)

## Contact & Support

This project was built as a technical assessment demonstrating:
- Full-stack Next.js development
- Modern React patterns and hooks
- TypeScript interface design
- UI/UX design with Tailwind CSS
- API design and data modeling
- Time management and feature prioritization

For questions about implementation details or architectural decisions, please refer to the code comments and commit history.

---

**Built with ❤️ for wedding vendors everywhere**
