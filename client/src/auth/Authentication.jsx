import React from 'react'
import { SignIn, SignUp, SignedIn, SignedOut } from "@clerk/clerk-react"

const Authentication = () => {
  return (
    <div>
      <SignedOut>
        <div className="auth-forms">
          <SignIn routing="path" path="/sign-in" />
          <SignUp routing="path" path="/sign-up" />
        </div>
      </SignedOut>

      <SignedIn>
        <div className="redirect-message">
          <p>You are already signed in.</p>
        </div>
      </SignedIn>
    </div>
  )
}

export default Authentication
