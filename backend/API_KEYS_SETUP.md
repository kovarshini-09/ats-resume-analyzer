# API Keys Setup Guide

## JWT_SECRET

### What is JWT_SECRET?
JWT_SECRET is used to sign and verify JSON Web Tokens for user authentication. It should be a long, random, and secure string.

### How to Generate JWT_SECRET

**Option 1: Using Node.js**
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

**Option 2: Using Online Generator**
- Visit: https://randomkeygen.com/
- Use a "CodeIgniter Encryption Keys" (256-bit)
- Or use any long random string

**Option 3: Manual (Simple)**
Just use any long random string, for example:
```
my_super_secret_jwt_key_2024_ats_resume_analyzer_secure_token
```

### Add to .env
```env
JWT_SECRET=your_generated_secret_key_here
JWT_EXPIRE=7d
```

**Important:** 
- Never commit this to version control
- Use different secrets for development and production
- Make it at least 32 characters long

---

## OPENAI_API_KEY

### What is OPENAI_API_KEY?
This is your API key from OpenAI to use GPT models for resume parsing and analysis.

### How to Get OpenAI API Key

1. **Create Account**
   - Go to https://platform.openai.com/
   - Sign up or log in

2. **Navigate to API Keys**
   - Click on your profile (top right)
   - Go to "API keys" or visit: https://platform.openai.com/api-keys

3. **Create New Secret Key**
   - Click "Create new secret key"
   - Give it a name (e.g., "ATS Resume Analyzer")
   - Copy the key immediately (you won't see it again!)

4. **Add Credits** (if needed)
   - Go to Billing: https://platform.openai.com/account/billing
   - Add payment method
   - Add credits (minimum $5 recommended)

### Add to .env
```env
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

**Important:**
- Never share your API key publicly
- Never commit it to version control
- The key starts with `sk-` or `sk-proj-`
- You'll be charged based on API usage (very affordable for this project)

### Cost Estimate
- Resume parsing: ~$0.001-0.002 per resume
- Job analysis: ~$0.001-0.002 per analysis
- Very cost-effective for testing and small-scale use

### Alternative: Use Environment Variable Directly

If you don't want to store in .env file, you can set it as system environment variable:

**Windows (PowerShell):**
```powershell
$env:OPENAI_API_KEY="sk-proj-your-key-here"
```

**Mac/Linux:**
```bash
export OPENAI_API_KEY="sk-proj-your-key-here"
```

---

## Complete .env Example

Create `backend/.env` file:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/ats_resume_analyzer

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_2024
JWT_EXPIRE=7d

# OpenAI API
OPENAI_API_KEY=sk-proj-your-openai-api-key-here
```

---

## Testing API Keys

### Test JWT_SECRET
Start the server and try to register/login. If JWT_SECRET is wrong, you'll get authentication errors.

### Test OPENAI_API_KEY
Try uploading a resume. If the API key is invalid, you'll see errors in the console or when analyzing resumes.

---

## Security Best Practices

1. ✅ Never commit `.env` file to Git
2. ✅ Use different keys for development and production
3. ✅ Rotate keys periodically
4. ✅ Use environment variables in production (not .env files)
5. ✅ Monitor API usage to prevent unexpected charges

---

## Troubleshooting

### "Invalid API Key" Error
- Check if key is copied correctly (no extra spaces)
- Verify key is active in OpenAI dashboard
- Ensure you have credits in your OpenAI account

### "JWT malformed" Error
- Check if JWT_SECRET is set correctly
- Ensure JWT_SECRET is not empty
- Try generating a new JWT_SECRET

### API Rate Limits
- OpenAI has rate limits based on your plan
- Free tier: Limited requests per minute
- Paid tier: Higher limits
- If you hit limits, wait a few minutes and try again

