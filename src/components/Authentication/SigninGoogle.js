import React from 'react'
import { auth,provider } from './firebase_config'
import { signInWithPopup } from 'firebase/auth'

function SigninGoogle() {

    function handleSigninGoogle(){
        signInWithPopup(auth,provider)
        .then(res => {
            console.log(res);
            
        })
        
    }



  return (
    <div>SigninGoogle
        <button onClick={handleSigninGoogle}> signin with google</button>
    </div>
  )
}

export default SigninGoogle