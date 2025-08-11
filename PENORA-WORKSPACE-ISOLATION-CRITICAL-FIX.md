# CRITICAL: PENORA WORKSPACE ISOLATION FIX

## ISSUE IDENTIFIED

**Problem**: Users accessing Penora through SSO are getting shared/default workspace instead of user-specific isolated workspaces. This causes:
- Projects not saving properly
- Storage showing 0MB/5.0MB (shared space)
- No user isolation
- Data loss/corruption risk

## ROOT CAUSE

The Penora app's SSO handler is not creating proper user-specific workspaces when processing JWT tokens from sukusuku.ai.

## REQUIRED PENORA APP FIXES

### 1. User-Specific Workspace Creation

The Penora app needs to implement workspace isolation in the SSO handler:

```javascript
// Penora SSO handler - CRITICAL FIX
app.get('/', async (req, res) => {
  const jwtToken = req.query.jwt_token;
  const userId = req.query.user_id;
  
  if (jwtToken && userId) {
    try {
      // Validate JWT token
      const decoded = jwt.verify(jwtToken, process.env.JWT_SECRET_KEY);
      
      if (decoded.iss !== 'sukusuku.ai' || decoded.aud !== 'penora') {
        throw new Error('Invalid token');
      }
      
      // CRITICAL: Create user-specific workspace
      const userWorkspace = await createUserWorkspace(userId, {
        email: decoded.email,
        name: decoded.name,
        picture: decoded.picture
      });
      
      // Set user session with workspace isolation
      req.session.user = {
        id: userId,
        email: decoded.email,
        name: decoded.name,
        picture: decoded.picture,
        workspaceId: userWorkspace.id,
        storagePath: userWorkspace.storagePath
      };
      
      // Redirect to user's isolated workspace
      res.redirect(`/workspace/${userWorkspace.id}`);
      
    } catch (error) {
      console.error('SSO Error:', error);
      res.status(401).send('Authentication failed');
    }
  } else {
    // Normal app loading for direct access
    res.render('index');
  }
});

// User workspace creation function
async function createUserWorkspace(userId, userInfo) {
  const workspaceId = `user_${userId}`;
  const storagePath = `./workspaces/${workspaceId}`;
  
  // Ensure workspace directory exists
  await fs.ensureDir(storagePath);
  
  // Create/update user workspace metadata
  const workspace = {
    id: workspaceId,
    userId: userId,
    email: userInfo.email,
    name: userInfo.name,
    storagePath: storagePath,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  
  // Save workspace metadata
  await saveWorkspaceMetadata(workspace);
  
  return workspace;
}
```

### 2. Storage Isolation

All file operations must be workspace-specific:

```javascript
// File saving with workspace isolation
async function saveProject(userId, projectData) {
  const userWorkspace = await getUserWorkspace(userId);
  const projectPath = path.join(userWorkspace.storagePath, 'projects', `${projectData.id}.json`);
  
  await fs.ensureDir(path.dirname(projectPath));
  await fs.writeJson(projectPath, projectData);
  
  // Update workspace usage
  await updateWorkspaceUsage(userId);
}

// Load user projects with isolation
async function loadUserProjects(userId) {
  const userWorkspace = await getUserWorkspace(userId);
  const projectsPath = path.join(userWorkspace.storagePath, 'projects');
  
  if (!await fs.pathExists(projectsPath)) {
    return [];
  }
  
  const projectFiles = await fs.readdir(projectsPath);
  const projects = [];
  
  for (const file of projectFiles) {
    if (file.endsWith('.json')) {
      const projectData = await fs.readJson(path.join(projectsPath, file));
      projects.push(projectData);
    }
  }
  
  return projects;
}
```

### 3. Workspace Middleware

Add middleware to enforce workspace isolation:

```javascript
// Workspace isolation middleware
function requireWorkspace(req, res, next) {
  if (!req.session.user || !req.session.user.workspaceId) {
    return res.status(401).json({ error: 'No workspace session' });
  }
  
  req.userWorkspace = {
    id: req.session.user.workspaceId,
    userId: req.session.user.id,
    storagePath: req.session.user.storagePath
  };
  
  next();
}

// Apply to all API routes
app.use('/api/*', requireWorkspace);
```

### 4. Storage Usage Calculation

Implement proper storage usage tracking:

```javascript
async function calculateWorkspaceUsage(userId) {
  const userWorkspace = await getUserWorkspace(userId);
  const storagePath = userWorkspace.storagePath;
  
  if (!await fs.pathExists(storagePath)) {
    return { used: 0, total: 5 * 1024 * 1024 }; // 5MB limit
  }
  
  const calculateSize = async (dirPath) => {
    let totalSize = 0;
    const items = await fs.readdir(dirPath);
    
    for (const item of items) {
      const itemPath = path.join(dirPath, item);
      const stats = await fs.stat(itemPath);
      
      if (stats.isDirectory()) {
        totalSize += await calculateSize(itemPath);
      } else {
        totalSize += stats.size;
      }
    }
    
    return totalSize;
  };
  
  const used = await calculateSize(storagePath);
  return { 
    used: used, 
    total: 5 * 1024 * 1024, // 5MB limit per user
    percentage: (used / (5 * 1024 * 1024)) * 100
  };
}
```

### 5. Project Saving API Update

Update project saving to use workspace isolation:

```javascript
app.post('/api/projects/save', requireWorkspace, async (req, res) => {
  try {
    const { title, content, type } = req.body;
    const userId = req.session.user.id;
    
    // Check storage limits
    const usage = await calculateWorkspaceUsage(userId);
    if (usage.used >= usage.total) {
      return res.status(413).json({ error: 'Storage limit exceeded' });
    }
    
    const project = {
      id: generateProjectId(),
      title: title,
      content: content,
      type: type,
      userId: userId,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    await saveProject(userId, project);
    
    // Return updated usage
    const newUsage = await calculateWorkspaceUsage(userId);
    
    res.json({
      success: true,
      project: project,
      usage: newUsage
    });
    
  } catch (error) {
    console.error('Save error:', error);
    res.status(500).json({ error: 'Failed to save project' });
  }
});
```

## IMPLEMENTATION CHECKLIST

### Critical Changes Needed in Penora App:

- [ ] **SSO Handler**: Update root route to handle JWT and create user workspaces
- [ ] **Workspace Creation**: Implement `createUserWorkspace()` function
- [ ] **Storage Isolation**: Create user-specific storage directories
- [ ] **Middleware**: Add workspace isolation middleware to all API routes
- [ ] **File Operations**: Update all save/load operations to use workspace paths
- [ ] **Storage Calculation**: Implement proper per-user storage usage tracking
- [ ] **Session Management**: Store workspace info in user sessions
- [ ] **API Updates**: Update all project APIs to enforce workspace isolation

### Environment Variables Needed:

```bash
JWT_SECRET_KEY=sukusuku-ai-secret-key-2025
```

### Directory Structure After Fix:

```
penora-app/
├── workspaces/
│   ├── user_101902121794505144784/
│   │   ├── projects/
│   │   │   ├── project1.json
│   │   │   └── project2.json
│   │   └── metadata.json
│   └── user_103603059097313725207/
│       ├── projects/
│       └── metadata.json
```

## TESTING VERIFICATION

After implementing these fixes:

1. **SSO Login Test**: User logs in through sukusuku.ai → Gets redirected to Penora → Should show personal workspace
2. **Project Save Test**: Create project → Save → Should appear in "My Workspace" with proper storage usage
3. **Storage Isolation Test**: Different users should see different storage usage and projects
4. **Session Persistence Test**: Refresh page → Should maintain workspace session

## SECURITY BENEFITS

- **Data Isolation**: Each user has completely separate storage
- **Storage Limits**: Per-user 5MB limits enforced
- **Session Security**: Workspace tied to authenticated sessions
- **File Protection**: No cross-user data access possible

This fix will resolve the workspace isolation issue and ensure proper project saving functionality.