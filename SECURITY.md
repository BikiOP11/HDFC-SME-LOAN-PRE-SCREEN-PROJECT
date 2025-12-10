# Security Policy

## Reporting Security Issues

**Do not open public issues for security vulnerabilities.**

Instead, email: **security@example.com**

Include:
- Description of vulnerability
- Location in code (file/line)
- Steps to reproduce
- Potential impact
- Suggested fix (optional)

Response time: 48 hours

---

## Security Practices

### Authentication & Authorization

- **JWT Tokens**: 7-day expiration
- **Password Hashing**: bcryptjs with salt
- **Session Management**: Token stored in localStorage
- **Authorization Middleware**: All API routes protected

### Data Protection

- **Environment Variables**: Sensitive data in .env (not in git)
- **HTTPS Only**: All production traffic encrypted
- **CORS**: Configured for specific frontend domain
- **Input Validation**: All inputs validated with Zod

### Database Security

- **Connection Pooling**: Secure MongoDB connections
- **IP Whitelist**: MongoDB Atlas IP restrictions
- **Backups**: Daily automatic backups (MongoDB Atlas)
- **Encryption**: At-rest and in-transit encryption

### Code Security

- **Dependency Scanning**: Regular npm audits
  \`\`\`bash
  npm audit
  npm audit fix
  \`\`\`
- **No Hardcoded Secrets**: All secrets in environment
- **SQL Injection Prevention**: Using Mongoose ORM
- **XSS Protection**: React sanitizes output

---

## Dependency Management

### Update Dependencies
\`\`\`bash
# Check outdated packages
npm outdated

# Update to latest safe version
npm update

# Major updates (manual review)
npm upgrade
\`\`\`

### Security Advisories
\`\`\`bash
# Find vulnerabilities
npm audit

# Fix automatically
npm audit fix

# Manual fix (select version)
npm install package@latest
\`\`\`

---

## Deployment Security

### Production Checklist

- [ ] JWT_SECRET: Strong random string (>32 chars)
- [ ] NODE_ENV=production set
- [ ] HTTPS/SSL enabled
- [ ] MongoDB IP whitelist configured
- [ ] Unnecessary routes removed
- [ ] Error messages don't expose internals
- [ ] Rate limiting enabled
- [ ] Logging configured
- [ ] Backups enabled and tested
- [ ] Dependencies updated

### Environment Variables

**Never commit these:**
- `.env` or `.env.local`
- API keys or secrets
- Database credentials
- Private tokens

**Only commit:**
- `.env.example` (with placeholder values)
- Documentation
- Public configuration

---

## Common Vulnerabilities & Mitigations

### SQL Injection
- Using MongoDB (not vulnerable)
- Mongoose prevents injection

### Cross-Site Scripting (XSS)
- React sanitizes by default
- Avoid `dangerouslySetInnerHTML`

### CSRF
- JWT doesn't use cookies (CSRF immune)
- SameSite cookie flags set

### Brute Force
- Implement rate limiting
- Lock account after failed attempts

### Man-in-the-Middle
- HTTPS enforced
- SSL certificates required

---

## Incident Response

### If Breach Discovered

1. **Stop**: Immediately stop affected service
2. **Assess**: Determine scope and impact
3. **Notify**: Email security@example.com
4. **Patch**: Apply fix and deploy
5. **Monitor**: Watch for unusual activity
6. **Communicate**: Inform affected users

---

## Security Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Node.js Security Best Practices](https://nodejs.org/en/docs/guides/security/)
- [Express.js Security](https://expressjs.com/en/advanced/best-practice-security.html)
- [MongoDB Security Checklist](https://docs.mongodb.com/manual/security-checklist/)

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | Dec 2025 | Initial release |

---

**Last Updated:** December 2025
