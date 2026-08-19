# 💰 ExpenseSplitter - Split Expenses with Friends

A modern, full-stack expense splitting application built with Next.js, Prisma, PostgreSQL, and Tailwind CSS. Perfect for roommates, friends, and groups who want to track and split shared expenses.

## ✨ Features

- **👥 Group Management**: Create groups and add members
- **💰 Expense Tracking**: Add expenses with flexible splitting options
- **⚖️ Smart Splitting**: Equal splits or custom amounts/percentages
- **💸 Settlement Management**: Track debts and mark payments
- **📊 Real-time Stats**: Live updates on balances and totals
- **🔐 User Authentication**: Secure login and registration
- **📱 Responsive Design**: Works on all devices

## 🚀 Quick Start

### Prerequisites
- Node.js 18.18+
- A PostgreSQL database
- npm or yarn

### 1. Clone and Install
```bash
git clone <your-repo-url>
cd expensesplitter
npm install
```

### 2. Environment Setup
Copy `.env.example` to `.env` and fill in both values:
```bash
cp .env.example .env
```
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/expensesplitter?schema=public"
JWT_SECRET="a-long-random-string"   # openssl rand -base64 32
```

Both are required. The app throws `Missing JWT_SECRET` on every authenticated
request if `JWT_SECRET` is unset.

### 3. Database Setup
```bash
# Generate Prisma client
npx prisma generate

# Apply migrations to the database
npx prisma migrate dev
```

### 4. Run the App
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
expensesplitter/
├── app/
│   ├── api/                    # API endpoints
│   │   ├── auth/              # Authentication APIs
│   │   ├── groups/            # Group management
│   │   ├── expenses/          # Expense tracking
│   │   ├── settlements/       # Settlement management
│   │   └── users/             # User management
│   ├── dashboard/             # Main dashboard page
│   ├── login/                 # Login page
│   └── register/              # Registration page
├── components/                # React components
│   ├── auth/                  # Login/Register forms
│   ├── groups/                # Group components
│   ├── expenses/              # Expense components
│   ├── settlements/           # Settlement components
│   └── layout/                # Navigation and layout
├── prisma/                    # Schema and migrations
├── lib/                       # Contexts and utility functions
├── middleware.ts              # Auth guard for /dashboard and /api
└── public/                    # Static assets
```

## 📊 Database Schema

### Core Models
- **User**: Authentication and profile data
- **Group**: Expense groups with members
- **GroupMember**: Junction table for user-group relationships
- **Expense**: Individual expenses with splits
- **ExpenseSplit**: How expenses are divided among users
- **Settlement**: Debt tracking between users

### Key Relationships
- Users can belong to multiple groups
- Groups can have multiple members
- Expenses belong to groups and have multiple splits
- Settlements track debts between group members

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Groups
- `GET /api/groups` - Fetch user's groups
- `POST /api/groups` - Create new group

### Expenses
- `GET /api/expenses` - Fetch user's expenses
- `POST /api/expenses` - Create new expense

### Settlements
- `GET /api/settlements` - Fetch user's settlements
- `POST /api/settlements` - Create new settlement
- `PATCH /api/settlements` - Update settlement status

### Users
- `GET /api/users` - Fetch all users for group creation

## 🎨 UI Components

### Forms
- **CreateGroupForm**: Modal for creating groups with member selection
- **CreateExpenseForm**: Modal for adding expenses with split management
- **LoginForm/RegisterForm**: Authentication forms

### Lists
- **GroupsList**: Display groups with member counts and details
- **ExpensesList**: Show expenses with filtering and split details
- **SettlementsList**: Manage settlements with status updates

### Layout
- **Navigation**: Header with user menu and navigation
- **UserProfile**: Sidebar with user information and stats

## 💡 Usage Examples

### Creating a Group
1. Click "Create Group" button
2. Enter group name and description
3. Select members from the user list
4. Submit to create the group

### Adding an Expense
1. Click "Add Expense" button
2. Fill in title, amount, and select group
3. Choose split type (equal or custom)
4. Adjust individual amounts if needed
5. Submit to create the expense

### Managing Settlements
1. View pending settlements in the Settlements section
2. Mark settlements as completed when paid
3. Cancel settlements if needed
4. Filter by group to see group-specific settlements

## 🛠️ Development

### Adding New Features
1. Update Prisma schema if needed
2. Create API endpoints in `app/api/`
3. Build React components in `app/components/`
4. Update dashboard page to include new features

### Database Changes
```bash
# After editing prisma/schema.prisma
npx prisma migrate dev --name describe_your_change
```
This writes a new migration under `prisma/migrations/` and regenerates the
client. Commit the migration directory — `npm run db:deploy` replays it in
production.

### Styling
The app uses Tailwind CSS. Add custom styles in `app/globals.css`.

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Protected API routes
- User authorization checks
- Input validation and sanitization

## 📱 Responsive Design

- Mobile-first approach
- Responsive grid layouts
- Touch-friendly interfaces
- Optimized for all screen sizes

## 🚀 Deployment

### Vercel

**1. Provision a PostgreSQL database.** Any managed Postgres works (Vercel
Postgres, Neon, Supabase, Railway). Serverless functions open a connection per
instance, so use the provider's *pooled* connection string and cap the pool:

```
postgresql://USER:PASSWORD@HOST:5432/DB?pgbouncer=true&connection_limit=1
```

**2. Set environment variables** in Vercel under
*Settings → Environment Variables*, for Production, Preview and Development:

| Variable | Notes |
| --- | --- |
| `DATABASE_URL` | Pooled Postgres connection string |
| `JWT_SECRET` | Long random string — `openssl rand -base64 32` |

`JWT_SECRET` must be identical across every environment that shares a database,
otherwise sessions issued by one will be rejected by the other. Changing it
invalidates all existing login cookies.

**3. Apply migrations to the production database.** The build does *not* run
migrations, so do this once before the first deploy (and after any future schema
change). Run it against the **direct**, non-pooled connection string:

```bash
DATABASE_URL="<direct-postgres-url>" npm run db:deploy
```

To run migrations automatically on every deploy instead, change the `build`
script to `prisma generate && prisma migrate deploy && next build --turbopack`.
Only do this if `DATABASE_URL` is a direct connection — `prisma migrate deploy`
cannot run through a PgBouncer pooler and will fail the build.

**4. Deploy.** Import the repo in Vercel and it builds with `npm run build`.
No `vercel.json` is required; the framework preset is detected automatically.

### Other Platforms
- Set `DATABASE_URL` and `JWT_SECRET`
- Ensure the PostgreSQL instance is reachable from the host
- Run `npm run db:deploy`, then `npm run build` and `npm start`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:
1. Check the console for error messages
2. Verify your environment variables
3. Ensure PostgreSQL is reachable and migrations are applied (`npm run db:deploy`)
4. Check that Prisma client is generated (`npx prisma generate`)

## 🎯 Roadmap

- [ ] Push notifications for settlements
- [ ] Expense categories and tags
- [ ] Recurring expenses
- [ ] Export to CSV/PDF
- [ ] Mobile app
- [ ] Multi-currency support
- [ ] Expense photos and receipts
- [ ] Group invitations via email

---

**Happy expense splitting! 🎉** 
