# URGENT FIX: ImageGene User Authentication

## EXACT PROBLEM TO FIX
ImageGene shows "data-component-name" and "user@sukusuku.ai" instead of real user data from sukusuku.ai main website.

## STEP-BY-STEP IMPLEMENTATION
Copy and paste the following code EXACTLY into your ImageGene app:

## STEP 1: Find the file that handles user display (probably App.jsx, UserProfile.jsx, or Header.jsx)

In the file that shows the user dropdown menu, REPLACE ALL existing user handling code with this:

```javascript
import React, { useState, useEffect } from 'react';

// PASTE THIS COMPLETE FUNCTION AT THE TOP OF YOUR COMPONENT FILE
function decodeJWT(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error('JWT decode error:', error);
    return null;
  }
}

// PASTE THIS INSIDE YOUR MAIN COMPONENT FUNCTION (replace existing user state)
const [user, setUser] = useState({
  email: 'user@sukusuku.ai',
  firstName: 'User',
  lastName: '',
  imagegeneCredits: 50,
  profileImageUrl: null
});

// PASTE THIS useEffect HOOK (replace any existing auth logic)
useEffect(() => {
  console.log('ImageGene: Checking for authentication token...');
  
  // Get token from URL
  const urlParams = new URLSearchParams(window.location.search);
  const token = urlParams.get('token');
  
  if (token) {
    console.log('ImageGene: Token found in URL:', token.substring(0, 50) + '...');
    
    // Decode the JWT token
    const decoded = decodeJWT(token);
    console.log('ImageGene: Decoded token data:', decoded);
    
    if (decoded && decoded.email) {
      const newUserData = {
        email: decoded.email,
        firstName: decoded.firstName || 'User',
        lastName: decoded.lastName || '',
        imagegeneCredits: decoded.imagegeneCredits || 50,
        profileImageUrl: decoded.profileImageUrl || null
      };
      
      console.log('ImageGene: Setting user data:', newUserData);
      setUser(newUserData);
      
      // Store in sessionStorage
      sessionStorage.setItem('imagegene_user_data', JSON.stringify(newUserData));
      sessionStorage.setItem('imagegene_auth_token', token);
    }
  } else {
    // Check sessionStorage
    const storedUserData = sessionStorage.getItem('imagegene_user_data');
    if (storedUserData) {
      try {
        const userData = JSON.parse(storedUserData);
        console.log('ImageGene: Loaded from storage:', userData);
        setUser(userData);
      } catch (error) {
        console.error('ImageGene: Storage parse error:', error);
      }
    }
  }
}, []);
```

## STEP 2: Replace ALL user display text with these EXACT variables:

Find these specific text elements in your ImageGene app and replace them:

```javascript
// REPLACE "data-component-name" WITH:
{user.firstName} {user.lastName}

// REPLACE "user@sukusuku.ai" WITH:
{user.email}

// REPLACE any hardcoded credit numbers WITH:
{user.imagegeneCredits} credits

// FOR USER AVATAR/PROFILE PICTURE, USE:
{user.profileImageUrl ? (
  <img src={user.profileImageUrl} alt="Profile" className="w-8 h-8 rounded-full" />
) : (
  <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white text-sm font-medium">
    {user.firstName?.[0] || 'U'}{user.lastName?.[0] || ''}
  </div>
)}
```

## STEP 3: Find the dropdown menu component and replace the content:

```javascript
// REPLACE the dropdown menu content with:
<div className="dropdown-menu">
  <div className="px-4 py-3 border-b border-gray-200">
    <p className="font-medium text-gray-900">{user.firstName} {user.lastName}</p>
    <p className="text-sm text-gray-500">{user.email}</p>
    <div className="flex items-center mt-1">
      <span className="text-sm text-purple-600 font-medium">{user.imagegeneCredits}</span>
      <span className="text-sm text-gray-500 ml-1">credits</span>
    </div>
  </div>
  <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
    Profile
  </button>
  <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
    Buy Credits
  </button>
  <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
    All Apps
  </button>
  <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100">
    Sign Out
  </button>
</div>
```

## 3. Update your dropdown/profile menu component:

```javascript
// Replace the dropdown content with:
<div className="dropdown-menu">
  <div className="px-4 py-2 border-b">
    <p className="font-medium text-gray-900">{userInfo.firstName} {userInfo.lastName}</p>
    <p className="text-sm text-gray-500">{userInfo.email}</p>
    <p className="text-sm text-purple-600">{userInfo.imagegeneCredits} credits</p>
  </div>
  <button className="w-full text-left px-4 py-2 hover:bg-gray-100">
    Profile
  </button>
  <button className="w-full text-left px-4 py-2 hover:bg-gray-100">
    Buy Credits
  </button>
  <button className="w-full text-left px-4 py-2 hover:bg-gray-100">
    All Apps
  </button>
  <button className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600">
    Sign Out
  </button>
</div>
```

## 4. Complete component example:

```javascript
import React, { useState, useEffect } from 'react';

function UserProfile() {
  const [userInfo, setUserInfo] = useState({
    email: 'user@sukusuku.ai',
    firstName: 'User',
    lastName: '',
    penoraCredits: 0,
    imagegeneCredits: 50,
    profileImageUrl: null
  });

  // JWT decoder function
  function decodeJWT(token) {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error('Error decoding JWT:', error);
      return null;
    }
  }

  useEffect(() => {
    // Check URL parameters first
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    
    if (token) {
      console.log('Token received:', token);
      // Decode JWT token from sukusuku.ai
      const decoded = decodeJWT(token);
      console.log('Decoded user data:', decoded);
      
      if (decoded) {
        setUserInfo({
          email: decoded.email || 'user@sukusuku.ai',
          firstName: decoded.firstName || 'User',
          lastName: decoded.lastName || '',
          penoraCredits: decoded.penoraCredits || 100,
          imagegeneCredits: decoded.imagegeneCredits || 50,
          profileImageUrl: decoded.profileImageUrl || null
        });
        
        // Store for future use
        sessionStorage.setItem('sukusuku_auth_token', token);
        sessionStorage.setItem('sukusuku_user_data', JSON.stringify(decoded));
      }
    } else {
      // Check sessionStorage for existing data
      const storedUserData = sessionStorage.getItem('sukusuku_user_data');
      if (storedUserData) {
        try {
          const userData = JSON.parse(storedUserData);
          setUserInfo({
            email: userData.email || 'user@sukusuku.ai',
            firstName: userData.firstName || 'User',
            lastName: userData.lastName || '',
            penoraCredits: userData.penoraCredits || 100,
            imagegeneCredits: userData.imagegeneCredits || 50,
            profileImageUrl: userData.profileImageUrl || null
          });
        } catch (error) {
          console.error('Error parsing stored user data:', error);
        }
      }
    }
  }, []);

  return (
    <div className="user-profile">
      {/* User display */}
      <div className="flex items-center space-x-2">
        {userInfo.profileImageUrl ? (
          <img src={userInfo.profileImageUrl} alt="Profile" className="w-8 h-8 rounded-full" />
        ) : (
          <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white text-sm">
            {userInfo.firstName?.[0]}{userInfo.lastName?.[0]}
          </div>
        )}
        <span className="text-white font-medium">{userInfo.firstName}</span>
        <span className="text-purple-400">{userInfo.imagegeneCredits} credits</span>
      </div>
    </div>
  );
}

export default UserProfile;
```

## 5. Debug logs (add these temporarily to verify data is being received):

```javascript
// Add these console.log statements to debug:
console.log('URL params:', window.location.search);
console.log('Token from URL:', new URLSearchParams(window.location.search).get('token'));
console.log('Decoded user info:', userInfo);
```

## Instructions:
1. Find your main user profile/authentication component in ImageGene
2. Replace the current user handling code with the code above
3. Update all references to user data to use the `userInfo` state
4. Test by accessing ImageGene through sukusuku.ai
5. Check browser console for any error messages

This will properly decode the JWT token sent from sukusuku.ai and display the correct user information including name, email, and credit balance.