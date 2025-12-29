import { createUserWithEmailAndPassword } from 'firebase/auth'
import React from 'react'

function SignupWithEmail() {
    // createEmailPassword

    function handleSignup(){
        createUserWithEmailAndPassword()
    }
  return (
    <div>
      <h2>SignupWithEmail</h2>

      <form action="">

      <input type="text" name='username' placeholder='enter your E mail' />

      <input type="text" name='password' placeholder='enter your password' /> <br /> <br />

      <button>Submit</button>

      </form>

      
    </div>
  )
}

export default SignupWithEmail