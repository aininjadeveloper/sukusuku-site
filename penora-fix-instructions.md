# PENORA AUTHENTICATION FIX

## PROBLEM DESCRIPTION
Penora app needs to properly receive and display user authentication data from sukusuku.ai main website.

## COMPLETE FIX FOR PENORA APP

Copy and paste this code into your Penora app:

## STEP 1: Add this authentication handler to your main Penora component (App.jsx or similar):

```javascript
import React, { useState, useEffect } from 'react';

// JWT Token Decoder Function
function decodeJWT(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error('Penora JWT decode error:', error);
    return null;
  }
}

// ADD THIS TO YOUR MAIN PENORA COMPONENT
const [userInfo, setUserInfo] = useState({
  userId: null,
  email: 'user@sukusuku.ai',
  firstName: 'sukusuku',
  lastName: 'user',
  penoraCredits: 192,
  profileImageUrl: null
});

// ADD THIS useEffect HOOK
useEffect(() => {
  console.log('Penora: Initializing authentication...');
  
  // Method 1: Check URL parameters for token and user data
  const urlParams = new URLSearchParams(window.location.search);
  const token = urlParams.get('token');
  const userId = urlParams.get('user_id');
  const email = urlParams.get('email');
  const firstName = urlParams.get('first_name');
  const lastName = urlParams.get('last_name');
  
  // If we have direct URL parameters, use them
  if (userId || email || firstName) {
    console.log('Penora: Using URL parameters for user data');
    const newUserData = {
      userId: userId || null,
      email: email || 'user@sukusuku.ai',
      firstName: firstName || 'sukusuku',
      lastName: lastName || 'user',
      penoraCredits: 192,
      profileImageUrl: null
    };
    
    console.log('Penora: Setting user data from URL:', newUserData);
    setUserInfo(newUserData);
    
    // Store in sessionStorage
    sessionStorage.setItem('penora_user_data', JSON.stringify(newUserData));
    if (token) {
      sessionStorage.setItem('penora_auth_token', token);
    }
    return;
  }
  
  // Method 2: If we have a JWT token, decode it
  if (token) {
    console.log('Penora: Found JWT token, decoding...');
    const decoded = decodeJWT(token);
    console.log('Penora: Decoded token data:', decoded);
    
    if (decoded && decoded.email) {
      const newUserData = {
        userId: decoded.userId || decoded.sub || null,
        email: decoded.email,
        firstName: decoded.firstName || 'sukusuku',
        lastName: decoded.lastName || 'user',
        penoraCredits: decoded.penoraCredits || 192,
        profileImageUrl: decoded.profileImageUrl || null
      };
      
      console.log('Penora: Setting user data from JWT:', newUserData);
      setUserInfo(newUserData);
      
      // Store in sessionStorage
      sessionStorage.setItem('penora_user_data', JSON.stringify(newUserData));
      sessionStorage.setItem('penora_auth_token', token);
      return;
    }
  }
  
  // Method 3: Check sessionStorage for existing data
  const storedUserData = sessionStorage.getItem('penora_user_data');
  if (storedUserData) {
    try {
      const userData = JSON.parse(storedUserData);
      console.log('Penora: Loaded user data from storage:', userData);
      setUserInfo(userData);
    } catch (error) {
      console.error('Penora: Error parsing stored user data:', error);
    }
  }
  
  // Method 4: Check sukusuku sessionStorage (cross-app data)
  const sukusukuUserData = sessionStorage.getItem('sukusuku_user_data');
  if (sukusukuUserData) {
    try {
      const userData = JSON.parse(sukusukuUserData);
      console.log('Penora: Using sukusuku user data:', userData);
      const newUserData = {
        userId: userData.userId || userData.id || null,
        email: userData.email || 'user@sukusuku.ai',
        firstName: userData.firstName || 'sukusuku',
        lastName: userData.lastName || 'user',
        penoraCredits: userData.penoraCredits || 192,
        profileImageUrl: userData.profileImageUrl || null
      };
      setUserInfo(newUserData);
    } catch (error) {
      console.error('Penora: Error parsing sukusuku user data:', error);
    }
  }
}, []);
```

## STEP 2: Replace ALL user display elements with these variables:

```javascript
// REPLACE any hardcoded "sukusuku_user" with:
{userInfo.firstName}_{userInfo.lastName}

// REPLACE any hardcoded "user@sukusuku.ai" with:
{userInfo.email}

// REPLACE any hardcoded credit numbers with:
{userInfo.penoraCredits}

// FOR USER AVATAR/PROFILE DISPLAY:
{userInfo.profileImageUrl ? (
  <img src={userInfo.profileImageUrl} alt="Profile" className="w-8 h-8 rounded-full" />
) : (
  <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-medium">
    {userInfo.firstName?.[0] || 'S'}{userInfo.lastName?.[0] || 'U'}
  </div>
)}

// FOR FULL USER NAME DISPLAY:
{userInfo.firstName} {userInfo.lastName}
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