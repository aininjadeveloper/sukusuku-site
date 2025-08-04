# URGENT: PENORA USER DATA FIX

## EXACT ISSUE
Penora shows "sukusuku_user" and "user@sukusuku.ai" instead of real user data from sukusuku.ai

## COMPLETE SOLUTION - COPY THIS CODE EXACTLY

## STEP 1: FIND YOUR USER COMPONENT FILE

Look for the file that contains:
- "sukusuku_user" 
- "user@sukusuku.ai"
- "192 Credits"
- Account Info section

This is likely App.js, UserProfile.js, or Header.js

## STEP 2: REPLACE THE ENTIRE USER HANDLING CODE WITH THIS:

```javascript
import React, { useState, useEffect } from 'react';

// COPY THIS EXACT FUNCTION
function decodeJWT(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error('Penora JWT error:', error);
    return null;
  }
}

// REPLACE YOUR USER STATE WITH THIS
const [userInfo, setUserInfo] = useState({
  email: 'user@sukusuku.ai',
  firstName: 'sukusuku',
  lastName: 'user',
  penoraCredits: 192
});

// REPLACE YOUR useEffect WITH THIS EXACT CODE
useEffect(() => {
  console.log('🔍 Penora: Starting user authentication...');
  console.log('🔗 Current URL:', window.location.href);
  
  // Get all URL parameters
  const urlParams = new URLSearchParams(window.location.search);
  const token = urlParams.get('token');
  const userId = urlParams.get('user_id');
  const email = urlParams.get('email');
  const firstName = urlParams.get('first_name');
  const lastName = urlParams.get('last_name');
  
  console.log('📋 URL Parameters:', {
    token: token ? 'Found' : 'None',
    userId,
    email,
    firstName,
    lastName
  });
  
  // PRIORITY 1: Use URL parameters if available
  if (email || firstName || lastName) {
    const userData = {
      email: email || 'user@sukusuku.ai',
      firstName: firstName || 'sukusuku',
      lastName: lastName || 'user',
      penoraCredits: 192
    };
    console.log('✅ Using URL parameters:', userData);
    setUserInfo(userData);
    sessionStorage.setItem('penora_user', JSON.stringify(userData));
    return;
  }
  
  // PRIORITY 2: Decode JWT token
  if (token) {
    console.log('🔐 Decoding JWT token...');
    const decoded = decodeJWT(token);
    console.log('📊 Decoded data:', decoded);
    
    if (decoded && decoded.email) {
      const userData = {
        email: decoded.email,
        firstName: decoded.firstName || 'sukusuku',
        lastName: decoded.lastName || 'user',
        penoraCredits: decoded.penoraCredits || 192
      };
      console.log('✅ Using JWT data:', userData);
      setUserInfo(userData);
      sessionStorage.setItem('penora_user', JSON.stringify(userData));
      return;
    }
  }
  
  // PRIORITY 3: Check stored data
  const stored = sessionStorage.getItem('penora_user');
  if (stored) {
    try {
      const userData = JSON.parse(stored);
      console.log('💾 Using stored data:', userData);
      setUserInfo(userData);
    } catch (e) {
      console.error('❌ Storage error:', e);
    }
  }
}, []);
```

## STEP 3: FIND AND REPLACE THESE EXACT TEXT STRINGS:

Search for these in your Penora code and replace them:

```javascript
// FIND "sukusuku_user" and REPLACE with:
{userInfo.firstName}_{userInfo.lastName}

// FIND "user@sukusuku.ai" and REPLACE with:
{userInfo.email}

// FIND "Sukusuku.ai user" and REPLACE with:
{userInfo.firstName} {userInfo.lastName}

// FIND "192" (credits) and REPLACE with:
{userInfo.penoraCredits}
```

## STEP 4: SPECIFIC COMPONENT FIXES

For the Account Info section, replace the content with:

```javascript
<div className="account-info">
  <div className="user-avatar">
    <div className="w-16 h-16 rounded-full bg-blue-500 flex items-center justify-center text-white text-xl font-bold">
      {userInfo.firstName?.[0] || 'S'}{userInfo.lastName?.[0] || 'U'}
    </div>
  </div>
  
  <h3 className="user-name">{userInfo.firstName}_{userInfo.lastName}</h3>
  <p className="user-email">{userInfo.email}</p>
  <p className="user-type">{userInfo.firstName} {userInfo.lastName}</p>
  
  <div className="credits-display">
    <span className="credits-number">{userInfo.penoraCredits}</span>
    <span className="credits-label">Credits Remaining</span>
  </div>
</div>
```

## STEP 5: HEADER/NAVIGATION FIX

For the top navigation, replace with:

```javascript
<div className="user-section">
  <span className="user-credits">{userInfo.penoraCredits} Credits</span>
  <span className="user-name">{userInfo.firstName}_{userInfo.lastName}</span>
</div>
```

## STEP 3: Update your header/navigation component:

```javascript
// REPLACE your user display section with:
<div className="flex items-center space-x-3">
  <div className="flex items-center space-x-2">
    {userInfo.profileImageUrl ? (
      <img src={userInfo.profileImageUrl} alt="Profile" className="w-8 h-8 rounded-full" />
    ) : (
      <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm">
        {userInfo.firstName?.[0] || 'S'}{userInfo.lastName?.[0] || 'U'}
      </div>
    )}
    <span className="text-white font-medium">{userInfo.firstName}_{userInfo.lastName}</span>
  </div>
  
  <div className="flex items-center space-x-1 text-blue-400">
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
      <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4zM18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z"/>
    </svg>
    <span className="text-sm font-medium">{userInfo.penoraCredits}</span>
    <span className="text-sm">Credits</span>
  </div>
</div>
```

## STEP 4: Update your account info/dropdown section:

```javascript
// REPLACE your account dropdown with:
<div className="account-section">
  <div className="px-4 py-3 border-b">
    <div className="flex items-center space-x-3 mb-2">
      {userInfo.profileImageUrl ? (
        <img src={userInfo.profileImageUrl} alt="Profile" className="w-12 h-12 rounded-full" />
      ) : (
        <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white text-lg font-medium">
          {userInfo.firstName?.[0] || 'S'}{userInfo.lastName?.[0] || 'U'}
        </div>
      )}
      <div>
        <p className="font-semibold text-gray-900">{userInfo.firstName}_{userInfo.lastName}</p>
        <p className="text-sm text-gray-500">{userInfo.email}</p>
      </div>
    </div>
    
    <div className="text-center bg-blue-50 rounded-lg p-3">
      <div className="text-2xl font-bold text-blue-600">{userInfo.penoraCredits}</div>
      <div className="text-sm text-gray-600">Credits Remaining</div>
    </div>
  </div>
  
  <div className="py-2">
    <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100">Top Up Credits</button>
    <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100">Start Writing</button>
  </div>
</div>
```

## STEP 5: Add debug logging (temporary - remove after testing):

```javascript
// ADD THESE console.log statements to verify data is working:
console.log('Penora Current User Info:', userInfo);
console.log('URL Parameters:', window.location.search);
console.log('SessionStorage Data:', {
  penora: sessionStorage.getItem('penora_user_data'),
  sukusuku: sessionStorage.getItem('sukusuku_user_data'),
  token: sessionStorage.getItem('penora_auth_token')
});
```

## IMPLEMENTATION STEPS:
1. Find your main App.jsx or header component file in Penora
2. Add the authentication logic from STEP 1
3. Replace all user display elements using STEP 2 variables
4. Update header/navigation using STEP 3
5. Update account section using STEP 4
6. Test by accessing Penora through sukusuku.ai
7. Check browser console for debug logs

This will ensure Penora properly receives and displays all user authentication data from sukusuku.ai.