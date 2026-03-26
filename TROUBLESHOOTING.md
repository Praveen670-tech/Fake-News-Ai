# Troubleshooting Guide - Fake News AI

## Common Issues & Solutions

### 🚫 Frontend Issues

#### 1. "Cannot GET /" Error
**Symptom**: Page shows error when opening index.html
```
Cannot GET /
GET http://localhost:5500/ 404 (Not Found)
```

**Causes**:
- Opening file directly with `file://` protocol
- Not using HTTP server
- Port conflict

**Solutions**:
```bash
# Option 1: Use Live Server (VS Code)
Right-click index.html → "Open with Live Server"

# Option 2: Python HTTP Server
cd frontend-react/public
python -m http.server 5500

# Option 3: Node HTTP Server
npm install -g http-server
cd frontend-react/public
http-server --port 5500

# Option 4: Check if port 5500 is available
# If not, use different port:
python -m http.server 8000
# Then access: http://localhost:8000
```

---

#### 2. "Blank White Page" or CSS Not Loading
**Symptom**: Page loads but no styling, just text

**Causes**:
- CSS file path incorrect
- HTTP server not serving static files
- Browser cache issue

**Solutions**:
```html
<!-- Check in HTML that CSS path is correct: -->
<link rel="stylesheet" href="css/styles.css">
<!-- Not: <link rel="stylesheet" href="/css/styles.css"> -->

<!-- Clear browser cache: -->
<!-- Ctrl+Shift+Delete (or Cmd+Shift+Delete on Mac) -->
<!-- Or: Ctrl+F5 (hard refresh) -->
```

---

#### 3. API Calls Failing - CORS Error
**Console Error**:
```
Access to XMLHttpRequest at 'http://localhost:8080/api/auth/login' 
from origin 'http://127.0.0.1:5500' has been blocked by CORS policy
```

**Causes**:
- Backend not running
- CORS not configured
- Different origin than allowed

**Solutions**:
```bash
# 1. Verify backend is running
curl http://localhost:8080/api/auth/login

# 2. Check CorsConfig.java includes your origin:
# http://127.0.0.1:5500 or http://localhost:5500

# 3. Add your origin to CorsConfig.java if needed:
configuration.setAllowedOrigins(Arrays.asList(
    "http://localhost:5500",
    "http://127.0.0.1:5500",
    "http://your-frontend-url:port"  // Add here
));

# 4. Restart backend after changes:
mvn spring-boot:run
```

---

#### 4. Login/Signup Shows "Error" but No Message
**Symptom**: Form submits, shows error but no error text

**Causes**:
- Network request failed
- Invalid response from backend
- JavaScript error

**Solutions**:
```javascript
// Check browser console (F12) for detailed errors
// Look for:
// 1. Network tab - see what response backend returned
// 2. Console tab - see JavaScript errors

// Also check if backend is running:
// Open http://localhost:8080 in new tab
// Should NOT show 404 or connection error
```

**Debug Steps**:
1. Press `F12` to open Developer Tools
2. Go to "Network" tab
3. Try to login
4. Click on the login request
5. See what response came back from backend
6. Check "Console" tab for JavaScript errors

---

#### 5. Token Not Saved or Lost After Refresh
**Symptom**: Can login, but after F5 refresh, user logged out

**Causes**:
- localStorage not working
- Incognito/Private mode
- Browser storage disabled

**Solutions**:
```javascript
// Check if localStorage is available:
// In browser console:
console.log(localStorage.getItem('token'));

// If returns null, localStorage might be disabled

// For incognito/private mode:
// Use regular browser window (not incognito)

// For disabled storage:
// Check browser privacy settings
```

---

### 🚫 Backend Issues

#### 6. "Connection Refused" when Frontend tries to reach Backend
**Symptom**: Network error in frontend when calling `/api/auth/login`

**Causes**:
- Backend not running
- Backend running on wrong port
- Firewall blocking port 8080

**Solutions**:
```bash
# Check if backend is running:
curl http://localhost:8080

# Start backend:
cd backend-springboot
mvn clean spring-boot:run

# Check port 8080 is not in use:
# Windows: netstat -ano | findstr :8080
# Mac/Linux: lsof -i :8080

# If port 8080 in use, kill process or change port:
# In application.properties:
# server.port=8081
```

**How to Verify Backend is Running**:
1. Open http://localhost:8080 in browser
2. Should see a Spring Boot error page (not "Connection refused")
3. Or check terminal for: "Tomcat started on port 8080"

---

#### 7. Database Connection Error
**Backend Console Error**:
```
java.sql.SQLNonTransientConnectionException: 
Cannot get a connection, pool error Timeout waiting for idle object
```

**Causes**:
- MySQL not running
- Wrong credentials
- Database doesn't exist
- Wrong JDBC URL

**Solutions**:
```bash
# 1. Verify MySQL is running:
mysql -u root -p
# Should prompt for password (Praveen#321)

# 2. Check credentials in application.properties:
spring.datasource.url=jdbc:mysql://localhost:3306/fake_news_db
spring.datasource.username=root
spring.datasource.password=Praveen#321

# 3. Create database if missing:
mysql -u root -p -e "CREATE DATABASE fake_news_db;"

# 4. Check database exists:
mysql -u root -p -e "SHOW DATABASES;" | grep fake_news_db
```

---

#### 8. "User not found" on Login
**Backend Error**:
```
"User not found"
or
"Invalid password"
```

**Causes**:
- User account doesn't exist
- Wrong username/email
- Wrong password
- User created in test but DB was reset

**Solutions**:
```bash
# 1. Create a test user via signup page:
http://127.0.0.1:5500/signup.html
# Fill in: username, email, password

# 2. Or manually insert into database:
mysql -u root -p fake_news_db
INSERT INTO users (name, username, email, password) 
VALUES ('Test', 'testuser', 'test@ex.com', 
'$2a$10$...'); # BCrypt hash

# 3. Check what users exist:
SELECT id, username, email FROM users;

# 4. Make sure credentials match exactly
```

---

#### 9. "Role not found" on Signup
**Backend Error**:
```
"Role not found"
```

**Causes**:
- Roles table is empty
- DataInitializer didn't run

**Solutions**:
```bash
# Check if roles were created:
mysql -u root -p fake_news_db
SELECT * FROM roles;

# If empty, restart backend:
mvn spring-boot:run
# DataInitializer will create ROLE_USER and ROLE_ADMIN

# Or manually insert:
INSERT INTO roles (name) VALUES ('ROLE_USER');
INSERT INTO roles (name) VALUES ('ROLE_ADMIN');
```

---

#### 10. "Cannot find class" or Compilation Errors
**Error**:
```
[ERROR] Failed to execute goal org.apache.maven.plugins:
maven-compiler-plugin:3.x.x:compile (default-compile) on project 
backend-springboot: Compilation failure
[ERROR] /path/to/file.java:[line]: error: cannot find symbol
```

**Causes**:
- New Java files not compiled
- Import statements missing
- Typo in class name

**Solutions**:
```bash
# 1. Clean and recompile:
mvn clean compile

# 2. Check imports in the error file
# Example error line: "cannot find symbol: class UserDto"
# Solution: Add import statement

# 3. Ensure all new DTOs are created:
# UserDto.java
# RoleDto.java
# ApiResponse.java

# 4. Check class names match exactly (case-sensitive)
```

---

### 🚫 Database Issues

#### 11. "Access denied for user 'root'@'localhost'"
**Error**:
```
java.sql.SQLException: Access denied for user 'root'@'localhost' 
(using password: YES)
```

**Causes**:
- Wrong password
- User doesn't have access
- MySQL not running

**Solutions**:
```bash
# 1. Verify password is correct:
mysql -u root -p
# Type: Praveen#321

# 2. Reset root password (if needed):
# Windows:
mysqld --skip-grant-tables
# Then reset password

# Mac/Linux:
sudo /usr/local/mysql/support-files/mysql.server stop
sudo mysqld_safe --skip-grant-tables &
# Then reset password

# 3. Update password in application.properties if changed
```

---

#### 12. "Table 'fake_news_db.users' doesn't exist"
**Backend Error**:
```
org.hibernate.tool.schema.spi.CommandAcceptanceException: 
Execution of schema command failed, command: 
CREATE TABLE `users` ...
```

**Causes**:
- Database not created
- Incorrect permissions
- DDL script failed

**Solutions**:
```bash
# 1. Create database:
mysql -u root -p
CREATE DATABASE fake_news_db;
GRANT ALL PRIVILEGES ON fake_news_db.* TO 'root'@'localhost';

# 2. Restart backend:
mvn spring-boot:run
# Hibernate will create tables automatically

# 3. Verify tables were created:
mysql -u root -p fake_news_db
SHOW TABLES;
```

---

### 🧪 Testing Issues

#### 13. Admin Panel Shows "No Users Found"
**Causes**:
- No users in database
- User doesn't have admin role
- API endpoint not responding

**Solutions**:
```bash
# 1. Create a user via signup
# 2. Check users in database:
mysql -u root -p fake_news_db
SELECT * FROM users;

# 3. Give user admin role:
SELECT id FROM roles WHERE name = 'ROLE_ADMIN';
INSERT INTO user_roles VALUES (1, 2); -- user_id=1, role_id=2

# 4. Login with that user
# 5. Admin menu should appear
# 6. Admin panel should show users
```

---

#### 14. "Signup Success" but Can't Login
**Causes**:
- User not actually created
- Password not encrypted
- Wrong username format

**Solutions**:
```bash
# Check what was actually created:
mysql -u root -p fake_news_db
SELECT id, username, email FROM users;

# Try signup again with different username:
http://127.0.0.1:5500/signup.html

# If still fails, check backend logs for errors:
# Look at terminal where "mvn spring-boot:run" is running
```

---

## 📋 Diagnostic Checklist

Use this to diagnose issues:

```
FRONTEND SETUP:
□ Live Server installed (or using http-server)
□ Accessing via http:// (not file://)
□ CSS/JS files in correct directories
□ Browser console shows no JavaScript errors (F12)
□ Port 5500 (or custom port) not in use

BACKEND SETUP:
□ Java 21+ installed
□ Maven installed
□ Backend running: http://localhost:8080 accessible
□ Port 8080 not in use
□ No compilation errors in "mvn spring-boot:run" output
□ All new Java files created (UserDto, RoleDto, ApiResponse, CorsConfig)

DATABASE SETUP:
□ MySQL running
□ fake_news_db database exists
□ Can connect: mysql -u root -p
□ Tables created (check: SHOW TABLES;)
□ Roles initialized (ROLE_USER, ROLE_ADMIN exist)
□ No permission errors in backend log

INTEGRATION:
□ Frontend can reach backend (check Network tab in F12)
□ CORS error not appearing
□ Login/signup API working
□ Token stored in localStorage (check: F12 → Application → Storage → LocalStorage)
□ Authenticated requests include Authorization header

API TESTING:
□ POST /api/auth/signup returns success
□ POST /api/auth/login returns token + user
□ GET /api/user/profile returns user data (with token)
□ Admin endpoints work for admin users
```

---

## 🔍 How to Debug

### Browser Console (F12)
1. Open DevTools: `F12` or `Ctrl+Shift+I`
2. Go to "Console" tab
3. Look for error messages (red)
4. Look for log messages (gray)
5. Check Network tab for API requests

### Network Debugging
1. Open DevTools: `F12`
2. Go to "Network" tab
3. Perform action (login, signup)
4. Click on the failed request
5. Check "Response" tab for backend error
6. Check "Request Headers" for Authorization header

### Backend Logs
1. Look at terminal where `mvn spring-boot:run` is running
2. Watch for stack traces
3. Search for "ERROR" or "Exception"
4. Timestamp helps match with frontend action

### Database Debugging
```bash
# Show all users
SELECT * FROM users\G

# Show user with roles
SELECT u.*, r.name FROM users u 
LEFT JOIN user_roles ur ON u.id = ur.user_id
LEFT JOIN roles r ON ur.role_id = r.id;

# Check tables exist
SHOW TABLES;

# Check table structure
DESCRIBE users;
```

---

## 📞 When All Else Fails

1. **Restart everything**:
   - Stop backend (Ctrl+C in terminal)
   - Stop frontend server
   - Close browser
   - Restart MySQL
   - Start backend again
   - Start frontend again
   - Clear browser cache (Ctrl+Shift+Delete)
   - Test again

2. **Check logs**:
   - Backend terminal log
   - Browser console (F12)
   - MySQL error log

3. **Verify configuration**:
   - application.properties (correct DB credentials)
   - CorsConfig.java (correct frontend origin)
   - HTML files (correct script src paths)

4. **Review recent changes**:
   - Did you modify any code?
   - Did you update dependencies?
   - Did you change database credentials?

---

**For more help, check:**
- README.md (complete project overview)
- QUICK_START.md (5-minute setup)
- SETUP_AND_INTEGRATION.md (detailed guide)
- Browser console and backend logs (actual errors)
