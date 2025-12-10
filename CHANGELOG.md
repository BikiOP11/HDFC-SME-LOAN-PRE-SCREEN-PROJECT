# Changelog

All notable changes to this project will be documented in this file.

## [1.0.0] - 2025-12-10

### Added
- Initial release of SME Loan Pre-Screen Application
- User authentication with JWT (7-day expiration)
- Application dashboard with advanced filtering
- Real-time document tracking system (KYC, Income, Business Proof)
- Automatic eligibility assessment workflow
- 250 mock SME applications for testing
- Professional UI with Tailwind CSS and Shadcn components
- MongoDB integration with Mongoose ORM
- Express REST API with full CRUD operations
- Sample data seeding script
- Comprehensive documentation and guides

### Features
- Secure Login/Sign Up functionality
- Application search and filtering
- Status-based workflow (Rejected → On Hold → Conditional Approval → Ready for Appraisal)
- Document requirement tracking
- Intelligent eligibility determination
- Dashboard statistics and overview
- JWT-based authentication
- Password hashing with bcryptjs
- CORS protection

### Technical
- Next.js 16 with React 19.2
- TypeScript for type safety
- MongoDB Atlas support
- Express.js backend
- Mongoose schema validation

---

## Planned Versions

### v1.1.0 (Q1 2025)
- [ ] Document file upload feature
- [ ] Application status email notifications
- [ ] Advanced search with date ranges
- [ ] Export applications to CSV/PDF
- [ ] User role management (Officer, Manager, Admin)

### v1.2.0 (Q2 2025)
- [ ] OAuth integration (Google, GitHub)
- [ ] Application analytics dashboard
- [ ] Performance metrics and KPIs
- [ ] Batch application processing
- [ ] API rate limiting

### v1.3.0 (Q3 2025)
- [ ] Mobile app (React Native)
- [ ] SMS notifications
- [ ] Advanced document recognition (OCR)
- [ ] Applicant portal (self-service)
- [ ] Audit logging

### v2.0.0 (Q4 2025)
- [ ] Multi-tenant architecture
- [ ] Custom workflow builder
- [ ] Integration with banking systems
- [ ] Machine learning scoring
- [ ] Blockchain for document verification

---

## Version Format

\`[Major.Minor.Patch] - YYYY-MM-DD\`

- **Major**: Breaking changes
- **Minor**: New features (backward compatible)
- **Patch**: Bug fixes and security updates

---

## Installation Updates

To update to latest version:

\`\`\`bash
git pull origin main
npm install
npm --prefix server install
\`\`\`

---

**Last Updated:** December 10, 2025
