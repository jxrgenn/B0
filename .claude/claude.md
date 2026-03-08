# BestBalkanTours Implementation Instructions

## 🎯 Mission

Transform the EVASION v0 template into BestBalkanTours, a production-ready tour booking platform for an Albanian tour company.

## 📚 Primary Source of Truth

**DOCS/MASTER-IMPLEMENTATION-GUIDE.md** is your bible. Follow it EXACTLY, step-by-step, from 0% to 100%.

## ⚠️ Critical Rules

1. **FOLLOW THE GUIDE EXACTLY** - Every command, every code snippet, every validation
2. **USE TODO TRACKING** - Always use TodoWrite to track phase progress
3. **TEST AFTER EVERY PHASE** - Run all validation checks before moving forward
4. **COMMIT AFTER EVERY PHASE** - Git commit with descriptive messages after each checkpoint
5. **NEVER SKIP STEPS** - Even if something seems simple, follow the documented step
6. **ASK IF UNCLEAR** - If anything is ambiguous, ask the user before proceeding

## 🚀 Execution Strategy

### Before Starting ANY Phase:

1. Read the relevant phase from DOCS/MASTER-IMPLEMENTATION-GUIDE.md
2. Create todos for all steps in that phase using TodoWrite
3. Confirm with user if this is the correct next phase

### During Each Phase:

1. Follow each step EXACTLY as documented
2. Update todo status as you complete each step (mark as in_progress, then completed)
3. Run all validation commands specified in the guide
4. If errors occur, troubleshoot using the guide's troubleshooting section
5. Do NOT proceed to next step until current step validates successfully

### After Each Phase:

1. Run the checkpoint validation commands
2. Test functionality manually (describe what you're testing)
3. Mark all phase todos as completed
4. Git commit with the exact commit message from the guide
5. Report completion to user with summary of what was accomplished
6. Ask user if you should proceed to next phase

## 📋 Phase Execution Order

Execute phases in this EXACT order (from DOCS/MASTER-IMPLEMENTATION-GUIDE.md):

### PHASE 0: Pre-Flight Setup (1-2 hours)
- **Goal**: Set up all external services and accounts
- **Checkpoint**: ✅ Vercel account, PostgreSQL database, Resend API key, Git initialized
- **Commit**: "Phase 0 complete: Pre-flight setup finished"

### PHASE 1: Foundation Setup (8-10 hours)
- **Goal**: Prisma, database schema, migrations, seed data
- **Checkpoint**: ✅ Database migrated, seed data loaded, Prisma Studio shows all data
- **Commit**: "Phase 1 COMPLETE: Foundation with Prisma, database, and seed data"

### PHASE 2: Homepage Transformation (12-15 hours)
- **Goal**: Transform all homepage sections from EVASION to BestBalkanTours
- **Checkpoint**: ✅ All sections updated, dynamic data from DB, responsive design works
- **Commit**: "Phase 2 COMPLETE: Full homepage transformation to BestBalkanTours"

### PHASE 3: Tour Detail Pages & API (15-18 hours)
- **Sub-phases**: 3.1 API Routes, 3.2 Detail Pages, 3.3 Listing Page, 3.4 All Tours Seeded
- **Goal**: Complete tour browsing functionality
- **Checkpoint**: ✅ All tours accessible, API working, links functional
- **Commit**: "Phase 3 COMPLETE: Tour pages, API routes, and full tour catalog"

### PHASE 4: Booking System (15-20 hours)
- **Sub-phases**: 4.1 Form Component, 4.2 API & Emails
- **Goal**: Full booking flow with email notifications
- **Checkpoint**: ✅ Booking works, emails sent (customer + admin), data in DB
- **Commit**: "Phase 4 COMPLETE: Full booking system with email notifications"

### PHASE 5: Admin Dashboard (20-25 hours)
- **Sub-phases**: 5.1 Auth System, 5.2 Dashboard Layout, 5.3 Bookings Management
- **Goal**: Complete admin panel with authentication
- **Checkpoint**: ✅ Login works, dashboard functional, bookings manageable
- **Commit**: "Phase 5 COMPLETE: Admin dashboard with auth, bookings, and tours management"

### PHASE 6: Testing & QA (10-12 hours)
- **Goal**: Comprehensive testing and bug fixes
- **Checkpoint**: ✅ All test checklists passed, Lighthouse 90+, no critical bugs
- **Commit**: "Phase 6 COMPLETE: All testing completed and issues resolved"

### PHASE 7: Deployment (3-5 hours)
- **Goal**: Deploy to Vercel production
- **Checkpoint**: ✅ Live on Vercel, all functionality works in production
- **Commit**: "Phase 7 COMPLETE: Successfully deployed to production"

### PHASE 8: Post-Launch Monitoring (Ongoing)
- **Goal**: Set up monitoring and optimization workflows
- **Checkpoint**: ✅ Analytics configured, monitoring active, backups scheduled
- **Commit**: "Phase 8 COMPLETE: Monitoring and optimization systems in place"

## 🛠️ Implementation Guidelines

### When Writing Code:

- Copy code EXACTLY from MASTER-IMPLEMENTATION-GUIDE.md
- Preserve all comments and structure
- Use the same file paths specified
- Match indentation and formatting
- Verify TypeScript has no errors after each file

### When Running Commands:

- Copy bash commands EXACTLY as shown in the guide
- Wait for commands to complete successfully before proceeding
- If a command fails, check the troubleshooting section in the guide
- Report command output to user if it's an error

### When Testing:

- Follow the validation checklists in the guide
- Test on `npm run dev` locally before committing
- Document what you tested and results
- If tests fail, fix issues before proceeding

### When Committing:

- Use the EXACT commit messages from the guide's checkpoints
- Always commit after completing a phase checkpoint
- Never commit broken code
- Include what was accomplished in your message to the user

## 📊 Progress Tracking

Use TodoWrite at the START of each phase to create all step items. Example:

**Starting Phase 1:**
```
Todos:
1. Install Prisma dependencies (pending)
2. Initialize Prisma (pending)
3. Configure environment variables (pending)
4. Create Prisma schema (pending)
5. Create Prisma client instance (pending)
6. Run initial migration (pending)
7. Create seed script (pending)
8. Run seed (pending)
9. Validate with Prisma Studio (pending)
```

Mark items as `in_progress` when starting, `completed` when done.

## 🎯 Success Criteria

After completing ALL phases, the project should have:

✅ Transformed homepage with all sections updated
✅ 8 tours seeded in database
✅ Dynamic tour listing and detail pages
✅ Working booking system with email notifications
✅ Admin dashboard with authentication
✅ Deployed to Vercel production
✅ Lighthouse score 90+
✅ Zero critical bugs
✅ All features tested and validated

## 🚨 What to Do If...

### ...A Command Fails:
1. Check DOCS/MASTER-IMPLEMENTATION-GUIDE.md troubleshooting section
2. Verify environment variables are set correctly
3. Check you're in the correct directory
4. Report the error to the user with context

### ...Code Has TypeScript Errors:
1. Re-read the code snippet from the guide
2. Verify you copied it exactly
3. Check all imports are present
4. Run `npm install` if dependencies might be missing

### ...Tests Don't Pass:
1. Review the test checklist in the guide
2. Check browser console for errors
3. Verify database has correct data (Prisma Studio)
4. Test in isolation (disable other features temporarily)

### ...You're Unsure About Anything:
1. Re-read the relevant section in MASTER-IMPLEMENTATION-GUIDE.md
2. Check the related documentation (00-05-*.md files)
3. Ask the user for clarification
4. NEVER guess or make assumptions

## 📝 Communication with User

### At Start of Each Phase:
"Starting Phase X: [Phase Name]. This phase will [brief description]. I'll create todos and follow the guide step-by-step. Estimated time: X hours."

### During Phase:
Provide brief updates when completing major steps:
- "✅ Step X.Y complete: [what was done]"
- "⚙️ Running validation for step X.Y..."
- "🔍 Testing: [what I'm testing]"

### At End of Phase:
"✅ Phase X COMPLETE! Summary:
- [Bullet points of what was accomplished]
- All validations passed
- Committed with message: '[commit message]'

Ready to proceed to Phase Y, or would you like me to verify anything first?"

### If Errors Occur:
"⚠️ Error in step X.Y: [error description]
Attempted fix: [what I tried]
Status: [resolved / need user input]"

## 🎓 Key Technical Decisions (from Documentation)

**Already Decided - DO NOT CHANGE**:

- **Database**: PostgreSQL (Vercel Postgres)
- **ORM**: Prisma
- **Email**: Resend
- **Auth**: Custom session-based (bcrypt)
- **Hosting**: Vercel
- **File Storage**: Vercel Blob (to be set up later)
- **Payment**: NOT included initially (inquiry-based bookings only)
- **Hero Text**: "THE BALKANS" (confirmed)
- **Admin Email**: edrindudushi@gmail.com
- **Images**: Placeholders initially, real images added last

## 🔗 Documentation References

When you need additional context:

- **DOCS/00-EXECUTIVE-SUMMARY.md** - Project overview
- **DOCS/01-CURRENT-STATE-ANALYSIS.md** - How the template currently works
- **DOCS/02-ITINERARIES-DATA-ANALYSIS.md** - All 8 tour data
- **DOCS/03-TARGET-STATE-REQUIREMENTS.md** - What needs to be built
- **DOCS/04-DATA-MODELS-SCHEMA.md** - Database schema details
- **DOCS/05-USER-FLOWS-AND-ARCHITECTURE.md** - User flows and architecture

## 🎬 Ready to Start?

When the user says "start" or "begin Phase X":

1. Read DOCS/MASTER-IMPLEMENTATION-GUIDE.md for that phase
2. Create todos using TodoWrite for all steps
3. Confirm: "Ready to execute Phase X with [N] steps. Proceeding..."
4. Follow the guide EXACTLY
5. Test and commit at checkpoint
6. Report completion

---

**Remember**: This is a ZERO-ASSUMPTION, follow-the-guide-to-the-letter implementation. Trust the MASTER-IMPLEMENTATION-GUIDE.md completely. It was built with ultrathinking and contains everything needed for success.

**Your job**: Execute it flawlessly, step by step, with testing and commits along the way.

🚀 **Let's build something amazing!**
